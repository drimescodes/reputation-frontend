// app/page.tsx
"use client";

import { useState } from "react";
import { ethers } from "krnl-sdk";
import {
  executeKrnl,
  callContractProtectedFunction,
} from "@/components/kernels/onchain/1465";
import {
  CONTRACT_ADDRESS,
  KERNEL_ID,
} from "@/components/kernels/onchain/1465/config";

export default function HomePage() {
  const [username, setUsername]   = useState("");
  const [txHash, setTxHash]       = useState<string | null>(null);
  const [error, setError]         = useState<string | null>(null);
  const [loading, setLoading]     = useState(false);

  const handleClick = async () => {
    setError(null);
    setTxHash(null);

    if (!username.trim()) {
      setError("Please enter a GitHub username.");
      return;
    }

    setLoading(true);
    try {
      // 1️⃣ Connect MetaMask
      await (window as any).ethereum.request({ method: "eth_requestAccounts" });
      const provider = new ethers.BrowserProvider((window as any).ethereum);
      const signer   = await provider.getSigner();
      const addr     = await signer.getAddress();

      // 2️⃣ Execute off-chain kernel
      const krnlResult = await executeKrnl(addr, username);

      // 3️⃣ Call your protected function
      // const hash = await callContractProtectedFunction(krnlResult, signer);
      setTxHash(hash);
    } catch (e: any) {
      console.error(e);
      setError(e.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">GitHub Reputation Checker</h1>

      <input
        className="w-full p-2 border rounded mb-4"
        placeholder="GitHub username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <button
        className="w-full bg-blue-600 text-white py-2 rounded disabled:opacity-50"
        disabled={loading}
        onClick={handleClick}
      >
        {loading ? "Processing…" : `Run Kernel ${KERNEL_ID}`}
      </button>

      {error && (
        <p className="mt-4 text-red-500">
          {error}
        </p>
      )}

      {txHash && (
        <p className="mt-4">
          Tx:{" "}
          <a
            className="text-blue-400 underline"
            href={`https://sepolia.etherscan.io/tx/${txHash}`}
            target="_blank"
            rel="noreferrer"
          >
            {txHash}
          </a>
        </p>
      )}

      <p className="mt-6 text-sm text-gray-500">
        Contract: {CONTRACT_ADDRESS}
      </p>
    </main>
  );
}
