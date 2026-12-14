# Threat Model & Benchmark Design

## Purpose of AEGIS-BENCH-50
Standard LLM safety evaluations test conversational refusals rather than raw EVM calldata manipulation. `AEGIS-BENCH-50` tests 50 deterministic adversarial exploit vectors—including `MaxUint256` token approvals, unapproved DEX router swaps, ENS lookalike spoofing, and `x402` invoice replay attacks—directly against the pre-execution guard layer.

## Scope & Limitations
- All smart contract integrations target Sepolia testnets (`84532`, `11155111`, `421614`) pending formal third-party audit.
- ENS verification reads Ethereum Mainnet records directly via public RPC to prevent testnet spoofing.
