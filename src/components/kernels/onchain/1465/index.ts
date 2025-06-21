// components/kernels/onchain/1465/index.ts
"use client";

import { ethers } from "krnl-sdk";
import {
  CONTRACT_ADDRESS,
  ENTRY_ID,
  ACCESS_TOKEN,
  KERNEL_ID,
  contractAbi,
} from "./config";

// KRNL SDK patches JsonRpcProvider at runtime to add executeKernels():
const krnlProvider = new ethers.JsonRpcProvider(
  process.env.NEXT_PUBLIC_RPC_KRNL
) as any;

// const abiCoder = new ethers.AbiCoder();

/**
 * 1️⃣ Execute your off-chain GitHub Reputation kernel
 */
export async function executeKrnl(
  walletAddress: string,
  githubUsername: string
) {
  if (!walletAddress) throw new Error("Wallet address is required");

  // encode off-chain body params per your OpenAPI schema
  const kernelRequestData = {
    senderAddress: walletAddress,
    kernelPayload: {
      [KERNEL_ID]: {
         "functionParams": `{"github_username": "${githubUsername}", "wallet_address": "${walletAddress}"}`,
        // parameters: {
        //   body: { github_username: githubUsername, wallet_address: walletAddress },
        // },
      },
    },
  } as any;
  const name = "0x" + githubUsername 

  // {
  //   "senderAddress": "{{senderAddress}}",
  //   "kernelPayload": {
  //     "1465": {
  //       "parameters": {                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             
  //         "header": {},
  //         "body": {
  //           "github_username": "string",
  //           "wallet_address": "string"
  //         }
  //       }
  //     }
  //   }
  // }

  // encode functionParams for your on-chain call: (string, address)
  const functionParams={} 
  // = abiCoder.encode(
    // ["string", "address"],
    // [githubUsername, walletAddress]
  // ); 

  return krnlProvider.executeKernels(
    ENTRY_ID,
    ACCESS_TOKEN,
    kernelRequestData,
    // functionParams
    name
  );
}

/**
 * 2️⃣ Call your DApp’s protected function with the KRNL payload
 */
export async function callContractProtectedFunction(
  krnlPayload: any,
  signer: ethers.Signer
): Promise<string> {
  const contract = new ethers.Contract(
    CONTRACT_ADDRESS,
    contractAbi,
    signer
  );
  const tx = await contract.checkReputation(
    {
      auth: krnlPayload.auth,
      kernelResponses: krnlPayload.kernel_responses,
      kernelParams: krnlPayload.kernel_params,
    },
    // matches the first argument of checkReputation()
    abiCoder.decode(["string"], krnlPayload.kernel_params)[0],
    { gasLimit: 500_000 }
  );
  const receipt = await tx.wait();
  return receipt.transactionHash;
}
