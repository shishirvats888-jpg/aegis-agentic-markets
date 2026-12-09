# AEGIS-Agentic-Markets

**Zero-Trust Execution War Room, TypeScript SDK (`@aegis-zk/agent-guard`), and 50-Prompt Adversarial Benchmark Suite for Autonomous AI Agents on Base Sepolia.**

## Continuity & Architecture Disclosure
This application, SDK, CLI, and adversarial benchmark suite were built during **ETHGlobal Agentic Markets** on top of our pre-existing open-source protocol **[AEGIS-ZK v5.3](https://https://github.comshishirvats888-jpg/aegis-zk-v5)** (also architected and deployed on Base Sepolia by **Shishir Vats**).

- **Zero Mocks · Zero Fallbacks · Zero Simulations:** Every contract read, smart account deployment (`createProtectedAccount`), enclave attestation check, and transaction execution (`executeGuarded`) runs live against Base Sepolia (`Chain ID: 84532`) and our AWS Nitro Enclave.
- **Direct RPC Endpoint:** `https://sepolia.base.org`
- **Block Explorer:** `https://sepolia.basescan.org`

## Verified AEGIS-ZK v5.3 Contracts (Base Sepolia — Chain ID 84532)

| Layer / Component | Contract Address |
| :--- | :--- |
| **Layer 0 · AegisSecurityCouncil** | `0xb15c3eefee26a3f6127a0c33bc43d904951910d8` |
| **Layer 1 · AegisOracleGuard** | `0xe2d51995d4236a00e90939f4eef23b0a85057fcd` |
| **Layer 2 · AegisSessionRegistry (SP1)** | `0x2e752066cd5552b5fa0f28c0f03e46d77ea68773` |
| **Layer 3 · AegisExecutionHook (ERC-7579)** | `0x691adf4b085f8fcf1c95e0b8cb3462b866e16934` |
| **Layer 3 · AegisAccountFactory** | `0x6cc45cfc377c5966813e4936ec2debdf776906d3` |
| **Layer 4 · AegisUnderwritingVault** | `0x2bd751037b635c54fdf0f613705beeaa22125887` |
| **Base Sepolia USDC** | `0x036cbd53842c5426634e7929541ec2318f3dcf7e` |

## Quickstart
1. Install dependencies: `npm install`
2. Set `ENCLAVE_URL` in `.env.local` (or Vercel Environment Variables) pointing to your active AWS Nitro Enclave endpoint.
3. Run locally: `npm run dev`
4. Generate a pre-wired agent integration snippet via CLI:
   ```bash
   node bin/cli.js init --account 0xYOUR_PROTECTED_SMART_ACCOUNT
   ```

## Author
**Shishir Vats** — Ex-Accenture · Ex-Government of India Officer · Macroeconomy Analyst & Faculty
