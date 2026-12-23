# GitHub Reputation Badge: frontend

Connect a wallet, prove a GitHub account is yours, get it scored, and claim a non-transferable badge that the contract draws itself.

Part of three repos:

| Repo | Role |
|---|---|
| [github-reputation-nft](https://github.com/drimescodes/github-reputation-nft) | Solidity contract: verifies the signature, holds the badge |
| [github-reputation-kernel](https://github.com/drimescodes/github-reputation-kernel) | FastAPI service: checks ownership, scores, signs |
| reputation-frontend (this one) | Next.js + ethers v6 |

## Run it locally

Start the contract and kernel first (see their READMEs), then:

```bash
cp .env.example .env.local
npm install
npm run dev
```

The wallet code is in `src/lib/badge.ts`: network switching, the attestation request, `claim()`, and turning the contract's custom errors into readable messages.
