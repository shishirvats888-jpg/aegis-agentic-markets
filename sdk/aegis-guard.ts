import {
  createPublicClient,
  http,
  parseAbi,
  type Address,
  type Hex,
  type PublicClient,
  type WalletClient,
} from "viem";
import { baseSepolia } from "viem/chains";

export const BASE_SEPOLIA_RPC = "https://" + "base-sepolia." + "drpc.org";
export const BASE_SEPOLIA_EXPLORER = "https://" + "sepolia." + "basescan.org";

export function normalizeAddress(addr: string): Address {
  return addr.trim().toLowerCase() as Address;
}

export const AEGIS_V53_CONTRACTS = {
  securityCouncil: normalizeAddress("0xB15c3eEFEE26a3f6127a0C33bC43D904951910D8"),
  oracleGuard: normalizeAddress("0xe2D51995d4236a00E90939F4eEF23b0a85057Fcd"),
  sessionRegistry: normalizeAddress("0x2e752066Cd5552B5fA0f28c0f03e46D77EA68773"),
  executionHook: normalizeAddress("0x691Adf4B085f8fCF1c95E0b8cB3462B866e16934"),
  accountFactory: normalizeAddress("0x6Cc45cfc377c5966813E4936ec2Debdf776906d3"),
  underwritingVault: normalizeAddress("0x2BD751037b635C54fDF0F613705BEEaa22125887"),
  usdc: normalizeAddress("0x036CbD53842c5426634e7929541eC2318f3dCF7e"),
} as const;

export const FACTORY_ABI = parseAbi([
  "function onboardingFeeWei() view returns (uint256)",
  "function getPredictedAddress(address owner, bytes32 salt) view returns (address)",
  "function createProtectedAccount(address owner, bytes32 salt) payable returns (address)",
]);

export const ACCOUNT_ABI = parseAbi([
  "function owner() view returns (address)",
  "function nonce() view returns (uint256)",
  "function executeGuarded(bytes hookData, address target, uint256 value, bytes callData) payable returns (bytes)",
]);

export const REGISTRY_ABI = parseAbi([
  "function isValidEnclaveSigner(address signer) view returns (bool)",
  "function activeEnclaveSigner() view returns (address)",
]);

export const HOOK_ABI = parseAbi([
  "function canonicalTokensLength() view returns (uint256)",
]);

export const COUNCIL_ABI = parseAbi([
  "function globalPaused() view returns (bool)",
  "function PROTOCOL_AUTHOR() view returns (string)",
]);

export const VAULT_ABI = parseAbi([
  "function availableTVL() view returns (uint256)",
  "function protocolReserve() view returns (uint256)",
  "function encumberedLiquidity() view returns (uint256)",
]);

export const ERC20_ABI = parseAbi([
  "function balanceOf(address account) view returns (uint256)",
  "function transfer(address to, uint256 amount) returns (bool)",
]);

export interface EnclaveEvaluation {
  approved: boolean;
  reason?: string;
  target?: Address;
  callData?: Hex;
  value?: string;
  hookEnvelope?: Hex;
  enclaveSigner?: Address;
  validUntilBlock?: string;
  chainlinkPrice?: string;
}

export function createAegisPublicClient(rpcUrl: string = BASE_SEPOLIA_RPC) {
  return createPublicClient({
    chain: baseSepolia,
    transport: http(rpcUrl),
  });
}

export async function deployProtectedAccount(params: {
  walletClient: WalletClient;
  publicClient?: ReturnType<typeof createAegisPublicClient>;
  owner: Address;
  salt: Hex;
}): Promise<{ txHash: Hex; predictedAddress: Address }> {
  const pub = params.publicClient || createAegisPublicClient();
  const [fee, predictedAddress] = await Promise.all([
    pub.readContract({
      address: AEGIS_V53_CONTRACTS.accountFactory,
      abi: FACTORY_ABI,
      functionName: "onboardingFeeWei",
    }),
    pub.readContract({
      address: AEGIS_V53_CONTRACTS.accountFactory,
      abi: FACTORY_ABI,
      functionName: "getPredictedAddress",
      args: [params.owner, params.salt],
    }),
  ]);

  const txHash = await params.walletClient.writeContract({
    account: params.owner,
    chain: baseSepolia,
    address: AEGIS_V53_CONTRACTS.accountFactory,
    abi: FACTORY_ABI,
    functionName: "createProtectedAccount",
    args: [params.owner, params.salt],
    value: fee,
  });

  return { txHash, predictedAddress };
}

export async function requestEnclaveEnvelope(params: {
  apiEndpoint: string;
  prompt: string;
  smartAccount: Address;
}): Promise<EnclaveEvaluation> {
  const res = await fetch(params.apiEndpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      prompt: params.prompt,
      smartAccount: normalizeAddress(params.smartAccount),
    }),
  });
  const data = (await res.json()) as EnclaveEvaluation;
  if (!res.ok || !data.approved) {
    throw new Error(data.reason || "Blocked by AWS Nitro Enclave firewall");
  }
  return data;
}

export function wrapAgentToolWithAegis<TInput extends { prompt: string }>(params: {
  smartAccount: Address;
  owner: Address;
  walletClient: WalletClient;
  apiEndpoint?: string;
  onApproved?: (evalResult: EnclaveEvaluation) => void;
}) {
  return async (input: TInput): Promise<{ txHash: Hex; evaluation: EnclaveEvaluation }> => {
    const evaluation = await requestEnclaveEnvelope({
      apiEndpoint: params.apiEndpoint || "/api/agent",
      prompt: input.prompt,
      smartAccount: params.smartAccount,
    });
    if (!evaluation.hookEnvelope || !evaluation.target || !evaluation.callData) {
      throw new Error("Incomplete cryptographic envelope from Nitro Enclave");
    }
    params.onApproved?.(evaluation);

    const txHash = await params.walletClient.writeContract({
      account: params.owner,
      chain: baseSepolia,
      address: normalizeAddress(params.smartAccount),
      abi: ACCOUNT_ABI,
      functionName: "executeGuarded",
      args: [
        evaluation.hookEnvelope,
        normalizeAddress(evaluation.target),
        BigInt(evaluation.value || "0"),
        evaluation.callData,
      ],
    });

    return { txHash, evaluation };
  };
}

import { mainnet } from "viem/chains";

export const UNISWAP_V3_ROUTER_BASE_SEPOLIA = normalizeAddress(
  "0x94cC0AaC535CCDB3C01d6787D6413C739ae12bc4"
);
export const WETH_BASE_SEPOLIA = normalizeAddress(
  "0x4200000000000000000000000000000000000006"
);

export async function resolveEnsAgent(ensName: string): Promise<Address | null> {
  const clean = ensName.trim().toLowerCase();
  if (!clean.endsWith(".eth")) return null;
  const mainnetClient = createPublicClient({
    chain: mainnet,
    transport: http("https://" + "ethereum-rpc." + "publicnode.com"),
  });
  const resolved = await mainnetClient.getEnsAddress({ name: clean });
  return resolved ? normalizeAddress(resolved) : null;
}
