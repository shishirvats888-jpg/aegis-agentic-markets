#!/usr/bin/env node
const args = process.argv.slice(2);
const accountIdx = args.indexOf("--account");
const account =
  accountIdx !== -1 && args[accountIdx + 1]
    ? args[accountIdx + 1].trim().toLowerCase()
    : "0xYOUR_DEPLOYED_AEGIS_SMART_ACCOUNT";

console.log(`
// ============================================================================
// @aegis-zk/agent-guard — Base Sepolia (Chain ID: 84532) Quickstart Snippet
// Core Protocol: https://github.com
// ============================================================================
import { createWalletClient, custom } from "viem";
import { baseSepolia } from "viem/chains";
import { wrapAgentToolWithAegis } from "./sdk/aegis-guard";

const walletClient = createWalletClient({
  chain: baseSepolia,
  transport: custom(window.ethereum),
});

const safeAgentTransfer = wrapAgentToolWithAegis({
  smartAccount: "${account}",
  owner: "0xYOUR_OWNER_EOA",
  walletClient,
  apiEndpoint: "/api/agent",
});

// Routes intent through AWS Nitro Enclave + SP1 Registry + ERC-7579 Hook:
await safeAgentTransfer({ prompt: "Transfer 10 USDC to 0xRecipientAddress" });
`);
