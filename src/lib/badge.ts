import { BrowserProvider, Contract, Interface, type Eip1193Provider } from "ethers";

const CHAINS: Record<number, { name: string; explorer?: string; rpc: string }> = {
  31337: { name: "Local Anvil", rpc: "http://127.0.0.1:8545" },
  84532: { name: "Base Sepolia", rpc: "https://sepolia.base.org", explorer: "https://sepolia.basescan.org" },
  11155111: {
    name: "Sepolia",
    rpc: "https://ethereum-sepolia-rpc.publicnode.com",
    explorer: "https://sepolia.etherscan.io",
  },
};

export const KERNEL_URL = process.env.NEXT_PUBLIC_KERNEL_URL ?? "";
export const CONTRACT = process.env.NEXT_PUBLIC_BADGE_CONTRACT ?? "";
export const CHAIN_ID = Number(process.env.NEXT_PUBLIC_CHAIN_ID ?? 11155111);
export const CHAIN = CHAINS[CHAIN_ID] ?? { name: `Chain ${CHAIN_ID}`, rpc: "" };

const ABI = [
  "function claim((address wallet,uint256 githubId,string username,uint8 score,uint64 issuedAt,uint64 deadline) a, bytes signature) returns (uint256)",
  "function badgeOf(address) view returns (uint256)",
  "function tokenURI(uint256) view returns (string)",
  "error NotAttestedWallet()",
  "error AttestationExpired()",
  "error StaleAttestation()",
  "error InvalidScore()",
  "error InvalidUsername()",
  "error InvalidSignature()",
  "error GithubAlreadyLinked()",
  "error WalletAlreadyLinked()",
];

const REASONS: Record<string, string> = {
  AttestationExpired: "That score expired. Score your account again.",
  StaleAttestation: "That score was already used. Score your account again.",
  InvalidSignature: "The contract didn't accept the scorer's signature.",
  GithubAlreadyLinked: "This GitHub account already has a badge on another wallet.",
  WalletAlreadyLinked: "This wallet already holds a badge for another GitHub account.",
};

export type Signed = {
  attestation: {
    wallet: string;
    githubId: number;
    username: string;
    score: number;
    issuedAt: number;
    deadline: number;
  };
  signature: string;
  chainId: number;
  contract: string;
  report: {
    metrics: {
      total_commits: number;
      total_prs: number;
      contribution_streak: number;
      repositories_contributed: number;
    };
    reputation: { overall_score: number; badge_tier: string };
  };
};

export type Badge = { tokenId: string; name: string; image: string };

declare global {
  interface Window {
    ethereum?: Eip1193Provider & {
      on?: (event: string, handler: () => void) => void;
      removeListener?: (event: string, handler: () => void) => void;
    };
  }
}

function injected() {
  if (!window.ethereum) throw new Error("No wallet found. Install MetaMask, then reload this page.");
  return window.ethereum;
}

async function switchChain() {
  const eth = injected();
  const chainId = "0x" + CHAIN_ID.toString(16);
  if ((await eth.request({ method: "eth_chainId" })) === chainId) return;
  try {
    await eth.request({ method: "wallet_switchEthereumChain", params: [{ chainId }] });
  } catch (e) {
    if ((e as { code?: number }).code !== 4902) throw e; // 4902: wallet doesn't know this chain yet
    await eth.request({
      method: "wallet_addEthereumChain",
      params: [
        {
          chainId,
          chainName: CHAIN.name,
          rpcUrls: [CHAIN.rpc],
          nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
          blockExplorerUrls: CHAIN.explorer ? [CHAIN.explorer] : undefined,
        },
      ],
    });
  }
}

export async function connect() {
  await injected().request({ method: "eth_requestAccounts" });
  await switchChain();
  const signer = await new BrowserProvider(injected()).getSigner();
  return signer.getAddress();
}

export async function requestAttestation(username: string, wallet: string): Promise<Signed> {
  const res = await fetch(`${KERNEL_URL}/attest`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ github_username: username, wallet_address: wallet }),
  });
  const body = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(typeof body?.detail === "string" ? body.detail : "Check the GitHub username and try again.");
  }
  if (body.chainId !== CHAIN_ID || body.contract.toLowerCase() !== CONTRACT.toLowerCase()) {
    throw new Error("The scorer is set up for a different contract than this page.");
  }
  return body;
}

export async function readBadge(wallet: string): Promise<Badge | null> {
  const contract = new Contract(CONTRACT, ABI, new BrowserProvider(injected()));
  const id: bigint = await contract.badgeOf(wallet);
  if (id === BigInt(0)) return null;
  const uri: string = await contract.tokenURI(id);
  const meta = JSON.parse(atob(uri.split(",")[1]));
  return { tokenId: id.toString(), name: meta.name, image: meta.image };
}

export async function claim(signed: Signed, onSent: (hash: string) => void) {
  await switchChain();
  const signer = await new BrowserProvider(injected()).getSigner();
  const tx = await new Contract(CONTRACT, ABI, signer).claim(signed.attestation, signed.signature);
  onSent(tx.hash);
  await tx.wait();
}

export function explain(e: unknown): string {
  const err = e as { code?: string | number; data?: string; revert?: { name?: string }; message?: string };
  if (err.code === "ACTION_REJECTED" || err.code === 4001) return "You cancelled the request in your wallet.";
  let name = err.revert?.name;
  if (!name && typeof err.data === "string") name = new Interface(ABI).parseError(err.data)?.name;
  if (name) return REASONS[name] ?? `The contract rejected this: ${name}.`;
  return err.message ?? "Something went wrong. Try again.";
}
