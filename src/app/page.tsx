"use client";

import { useEffect, useState } from "react";
import {
  CHAIN,
  CONTRACT,
  claim,
  connect,
  explain,
  readBadge,
  requestAttestation,
  type Badge,
  type Signed,
} from "@/lib/badge";

type Busy = "connect" | "score" | "claim" | null;

const short = (a: string) => `${a.slice(0, 6)}…${a.slice(-4)}`;

export default function Home() {
  const [wallet, setWallet] = useState("");
  const [username, setUsername] = useState("");
  const [signed, setSigned] = useState<Signed | null>(null);
  const [badge, setBadge] = useState<Badge | null>(null);
  const [txHash, setTxHash] = useState("");
  const [busy, setBusy] = useState<Busy>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const reset = () => window.location.reload();
    window.ethereum?.on?.("accountsChanged", reset);
    return () => window.ethereum?.removeListener?.("accountsChanged", reset);
  }, []);

  async function run(kind: Busy, work: () => Promise<void>) {
    setBusy(kind);
    setError("");
    try {
      await work();
    } catch (e) {
      console.error(e);
      setError(explain(e));
    } finally {
      setBusy(null);
    }
  }

  const onConnect = () =>
    run("connect", async () => {
      const address = await connect();
      setWallet(address);
      setBadge(await readBadge(address));
    });

  const onScore = (e: React.FormEvent) => {
    e.preventDefault();
    run("score", async () => {
      setSigned(null);
      setSigned(await requestAttestation(username.trim(), wallet));
    });
  };

  const onClaim = () =>
    run("claim", async () => {
      await claim(signed!, setTxHash);
      setBadge(await readBadge(wallet));
      setSigned(null);
    });

  const proof = `reputation-badge:${wallet}`;
  const metrics = signed?.report.metrics;

  return (
    <main className="mx-auto max-w-5xl px-5 py-10 sm:py-16">
      <header className="flex flex-wrap items-baseline justify-between gap-3">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">GitHub Reputation Badge</h1>
        <p className="font-mono text-sm text-muted">{CHAIN.name}</p>
      </header>
      <p className="mt-3 max-w-xl text-muted">
        Turn your GitHub history into a badge your wallet holds. It can&apos;t be sold or transferred.
      </p>

      <div className="mt-10 grid gap-10 md:grid-cols-[1fr_20rem]">
        <ol className="space-y-9">
          <Step n={1} title="Connect your wallet">
            {wallet ? (
              <p className="font-mono text-sm" data-testid="wallet">{short(wallet)}</p>
            ) : (
              <button className="btn" onClick={onConnect} disabled={busy !== null}>
                {busy === "connect" ? "Connecting…" : "Connect wallet"}
              </button>
            )}
          </Step>

          <Step n={2} title="Prove the GitHub account is yours" off={!wallet}>
            <p className="text-sm text-muted">
              Create a{" "}
              <a className="link" href="https://gist.github.com" target="_blank" rel="noreferrer">
                public gist
              </a>{" "}
              with this as its description. You can delete it afterwards.
            </p>
            <div className="mt-3 flex items-stretch gap-2">
              <code className="min-w-0 flex-1 break-all border border-line px-3 py-2 text-sm">{proof}</code>
              <button
                className="btn-quiet"
                onClick={async () => {
                  await navigator.clipboard.writeText(proof);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1500);
                }}
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <form className="mt-4 flex flex-wrap gap-2" onSubmit={onScore}>
              <label className="sr-only" htmlFor="username">GitHub username</label>
              <input
                id="username"
                className="min-w-0 flex-1 border border-line bg-transparent px-3 py-2 outline-none focus:border-accent"
                placeholder="GitHub username"
                autoComplete="off"
                spellCheck={false}
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
              <button className="btn" disabled={busy !== null}>
                {busy === "score" ? "Checking GitHub…" : "Score my account"}
              </button>
            </form>
          </Step>

          <Step n={3} title={badge ? "Update your badge" : "Claim your badge"} off={!signed}>
            {signed && metrics && (
              <>
                <p>
                  <span className="text-5xl font-semibold text-accent" data-testid="score">
                    {signed.attestation.score}
                  </span>
                  <span className="ml-3 text-lg">{signed.report.reputation.badge_tier}</span>
                </p>
                <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm sm:grid-cols-4">
                  <Stat label="Commits" value={metrics.total_commits} />
                  <Stat label="Pull requests" value={metrics.total_prs} />
                  <Stat label="Own repos" value={metrics.repositories_contributed} />
                  <Stat label="Best streak" value={`${metrics.contribution_streak}d`} />
                </dl>
                <button className="btn mt-5" onClick={onClaim} disabled={busy !== null}>
                  {busy === "claim" ? "Waiting for the chain…" : badge ? "Update badge" : "Claim badge"}
                </button>
              </>
            )}
          </Step>
        </ol>

        <aside>
          {badge ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element -- data: URI read from the contract */}
              <img src={badge.image} alt={badge.name} className="w-full" data-testid="badge" />
              <p className="mt-3 text-sm text-muted">Token #{badge.tokenId}, drawn by the contract itself.</p>
            </>
          ) : (
            <div className="flex aspect-square items-center justify-center border border-dashed border-line p-8 text-center text-sm text-muted">
              Your badge appears here once it&apos;s on-chain.
            </div>
          )}
          {txHash && (
            <p className="mt-3 break-all font-mono text-xs text-muted">
              {CHAIN.explorer ? (
                <a className="link" href={`${CHAIN.explorer}/tx/${txHash}`} target="_blank" rel="noreferrer">
                  View transaction
                </a>
              ) : (
                <>Tx {txHash}</>
              )}
            </p>
          )}
        </aside>
      </div>

      <p role="alert" className="mt-8 min-h-6 text-danger">{error}</p>

      <footer className="mt-10 border-t border-line pt-5 text-sm text-muted">
        Contract{" "}
        {CHAIN.explorer ? (
          <a className="link font-mono" href={`${CHAIN.explorer}/address/${CONTRACT}`} target="_blank" rel="noreferrer">
            {short(CONTRACT)}
          </a>
        ) : (
          <span className="font-mono">{short(CONTRACT)}</span>
        )}
      </footer>
    </main>
  );
}

function Step({ n, title, off, children }: { n: number; title: string; off?: boolean; children: React.ReactNode }) {
  return (
    <li className={off ? "opacity-40" : ""} inert={off}>
      <h2 className="mb-3 text-lg font-medium">
        <span className="mr-3 font-mono text-accent">{n}</span>
        {title}
      </h2>
      <div className="pl-6">{children}</div>
    </li>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div>
      <dt className="text-muted">{label}</dt>
      <dd className="font-mono text-base">{value}</dd>
    </div>
  );
}
