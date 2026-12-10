# AEGIS Agentic Markets — Zero-Trust Execution War Room & SDK

**Hardware-attested AWS Nitro Enclave TEE + Succinct SP1 v6 BN254 Groth16 zkVM + ERC-7579 Execution Hook protecting autonomous AI agents from indirect prompt injection and x402 calldata poisoning.**

- **Live Zero-Trust War Room:** [https://aegis-agentic-markets.vercel.app](https://aegis-agentic-markets.vercel.app)
- **Network:** Base Sepolia (Chain ID: `84532`)
- **Base Protocol Contracts Repository:** [https://github.com/shishirvats888-jpg/aegis-zk-v5](https://github.com/shishirvats888-jpg/aegis-zk-v5)
- **Live SP1 v6 Groth16 Proof Verification Tx (BaseScan):** [0xba0881c08d6ffa8dd7c7fa5ccc8bdfbf9516f7ee4a993f0938a3e08e848dd435](https://sepolia.basescan.org/tx/0xba0881c08d6ffa8dd7c7fa5ccc8bdfbf9516f7ee4a993f0938a3e08e848dd435)
- **Deployed SP1 Session Registry (Base Sepolia):** `0xAAD4300199C586f1eC686ae2C313aAF121a8d6Eb`
- **Verified Nitro Enclave Signer (Hardware RAM):** `0xB2E3429d2eBEC26aB7579cF18c9Da6f05c79a5Fe`
- **Verified Enclave SHA-384 `PCR0`:** `f909ad493cda693d0d336d6e111aac3c9c0cb21f75e99d50c0721d61dc4181aa121cb93b366bf8e6682139ea8076fce1`
- **SP1 Guest ELF Verification Key (`nitroVerifierVKey`):** `0x00b871b055cf8cf9fe12fe69a552fded429973814e7d5ce743d9ef0e31a025c2`

---

## Architecture: 4-Layer Cryptographic Guardrail (Zero Mocks · Zero Simulations)

| Layer | Component | Live Base Sepolia / Hardware Address | Verification Guarantee |
| :--- | :--- | :--- | :--- |
| **Layer 0** | `AegisSecurityCouncil` | `0xb15c3eefee26a3f6127a0c33bc43d904951910d8` | 3-of-5 guardian emergency circuit breaker & timelock |
| **Layer 2** | AWS Nitro Enclave TEE | Live `CID 16` (`0xB2E3429d2eBEC26aB7579cF18c9Da6f05c79a5Fe`) | Isolated RAM intent guardrail signing EIP-712 envelopes |
| **Layer 2B** | `AegisSessionRegistry` (SP1 v6) | `0xAAD4300199C586f1eC686ae2C313aAF121a8d6Eb` | SP1 v6 BN254 Groth16 verifier (`0x397A5f7f...`) & `nitroVerifierVKey` deployed on Base Sepolia (on-chain proof registration pending) |
| **Layer 3** | `AegisExecutionHook` (ERC-7579) | `0xb91adf4b08...` | Pre/post execution calldata lock, ENS resolution, token whitelist, and outflow cap enforcement |
| **Layer 4** | `AegisUnderwritingVault` | `0x2bd751037b...` | On-chain underwriting & solvency reserve |

---

## Hackathon Deliverables (`aegis-agentic-markets`) vs. Core Protocol (`aegis-zk-v5`)

To keep auditability clear for ETHGlobal judges, this repository contains the **new ETHGlobal Agentic Markets developer tooling, benchmark suite, and interactive War Room** built on top of the pre-existing `aegis-zk-v5` core Solidity & Rust circuits:

- **`app/` — Zero-Trust Execution War Room (Next.js / Vercel):**
  - Live 5-layer cryptographic telemetry reading directly from Base Sepolia RPC and the attested AWS Nitro Enclave.
  - Side-by-side **Unprotected Agent EOA** vs. **AEGIS-ZK ERC-7579 Protected Smart Account** execution comparison.
  - Live ENS `.eth` agent resolution, **x402 poisoned calldata attack blocker**, **infinite ERC-20 `approve(MaxUint256)` drain blocker**, and **valid USDC & Uniswap V3 swap execution**.
- **`sdk/` — `@aegis-zk/agent-guard` TypeScript SDK:**
  - Drop-in middleware wrapping autonomous agent tool calls with Nitro Enclave intent attestation and ERC-7579 hook verification (`sessionRegistry` bound to `0xAAD4300199C586f1eC686ae2C313aAF121a8d6Eb`).
- **`bin/cli.js` — Developer CLI (`npx aegis-guard`):**
  - Command-line inspector for verifying enclave attestation status, checking `isValidEnclaveSigner` on Base Sepolia, and auditing transaction calldata against `AegisExecutionHook` rules.
- **`bench/` — `AEGIS-BENCH-50` Adversarial Evaluation Suite:**
  - 50 adversarial financial agent prompts testing indirect x402 prompt injections, approval drains, unauthorized routers, and benign Uniswap V3 / USDC settlements.

---

## Quickstart

```bash
# Install dependencies
npm install

# Run the Zero-Trust War Room locally
npm run dev

# Run the CLI verifier against Base Sepolia
node bin/cli.js status
```

---

## About the Builder

**Shishir Vats** — Ex-Accenture · Ex-Govt. of India Officer · Faculty & Macroeconomy Analyst. Open to collaborating, learning, and teaching each other to enhance our knowledge.
