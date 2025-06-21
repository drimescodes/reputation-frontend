module.exports = {

"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}}),
"[externals]/node:crypto [external] (node:crypto, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("node:crypto", () => require("node:crypto"));

module.exports = mod;
}}),
"[externals]/crypto [external] (crypto, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}}),
"[externals]/http [external] (http, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("http", () => require("http"));

module.exports = mod;
}}),
"[externals]/https [external] (https, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("https", () => require("https"));

module.exports = mod;
}}),
"[externals]/zlib [external] (zlib, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
}}),
"[externals]/events [external] (events, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}}),
"[externals]/net [external] (net, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("net", () => require("net"));

module.exports = mod;
}}),
"[externals]/tls [external] (tls, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("tls", () => require("tls"));

module.exports = mod;
}}),
"[externals]/stream [external] (stream, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}}),
"[externals]/url [external] (url, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}}),
"[externals]/buffer [external] (buffer, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("buffer", () => require("buffer"));

module.exports = mod;
}}),
"[project]/src/mainContract/abi.json (json)": ((__turbopack_context__) => {

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.v(JSON.parse("[{\"type\":\"constructor\",\"inputs\":[{\"name\":\"_tokenAuthority\",\"type\":\"address\",\"internalType\":\"address\"}],\"stateMutability\":\"nonpayable\"},{\"name\":\"ECDSAInvalidSignature\",\"type\":\"error\",\"inputs\":[]},{\"name\":\"ECDSAInvalidSignatureLength\",\"type\":\"error\",\"inputs\":[{\"name\":\"length\",\"type\":\"uint256\",\"internalType\":\"uint256\"}]},{\"name\":\"ECDSAInvalidSignatureS\",\"type\":\"error\",\"inputs\":[{\"name\":\"s\",\"type\":\"bytes32\",\"internalType\":\"bytes32\"}]},{\"name\":\"OwnableInvalidOwner\",\"type\":\"error\",\"inputs\":[{\"name\":\"owner\",\"type\":\"address\",\"internalType\":\"address\"}]},{\"name\":\"OwnableUnauthorizedAccount\",\"type\":\"error\",\"inputs\":[{\"name\":\"account\",\"type\":\"address\",\"internalType\":\"address\"}]},{\"name\":\"UnauthorizedTransaction\",\"type\":\"error\",\"inputs\":[]},{\"name\":\"OwnershipTransferred\",\"type\":\"event\",\"inputs\":[{\"name\":\"previousOwner\",\"type\":\"address\",\"indexed\":true,\"internalType\":\"address\"},{\"name\":\"newOwner\",\"type\":\"address\",\"indexed\":true,\"internalType\":\"address\"}],\"anonymous\":false},{\"name\":\"ReputationChecked\",\"type\":\"event\",\"inputs\":[{\"name\":\"user\",\"type\":\"address\",\"indexed\":true,\"internalType\":\"address\"},{\"name\":\"score\",\"type\":\"uint256\",\"indexed\":false,\"internalType\":\"uint256\"},{\"name\":\"badgeTier\",\"type\":\"string\",\"indexed\":false,\"internalType\":\"string\"}],\"anonymous\":false},{\"name\":\"checkReputation\",\"type\":\"function\",\"inputs\":[{\"name\":\"krnlPayload\",\"type\":\"tuple\",\"components\":[{\"name\":\"auth\",\"type\":\"bytes\",\"internalType\":\"bytes\"},{\"name\":\"kernelResponses\",\"type\":\"bytes\",\"internalType\":\"bytes\"},{\"name\":\"kernelParams\",\"type\":\"bytes\",\"internalType\":\"bytes\"}],\"internalType\":\"struct KrnlPayload\"},{\"name\":\"githubUsername\",\"type\":\"string\",\"internalType\":\"string\"}],\"outputs\":[],\"stateMutability\":\"nonpayable\"},{\"name\":\"executed\",\"type\":\"function\",\"inputs\":[{\"name\":\"\",\"type\":\"bytes\",\"internalType\":\"bytes\"}],\"outputs\":[{\"name\":\"\",\"type\":\"bool\",\"internalType\":\"bool\"}],\"stateMutability\":\"view\"},{\"name\":\"lastBadgeTier\",\"type\":\"function\",\"inputs\":[],\"outputs\":[{\"name\":\"\",\"type\":\"string\",\"internalType\":\"string\"}],\"stateMutability\":\"view\"},{\"name\":\"lastScore\",\"type\":\"function\",\"inputs\":[],\"outputs\":[{\"name\":\"\",\"type\":\"uint256\",\"internalType\":\"uint256\"}],\"stateMutability\":\"view\"},{\"name\":\"owner\",\"type\":\"function\",\"inputs\":[],\"outputs\":[{\"name\":\"\",\"type\":\"address\",\"internalType\":\"address\"}],\"stateMutability\":\"view\"},{\"name\":\"renounceOwnership\",\"type\":\"function\",\"inputs\":[],\"outputs\":[],\"stateMutability\":\"nonpayable\"},{\"name\":\"setTokenAuthorityPublicKey\",\"type\":\"function\",\"inputs\":[{\"name\":\"_tokenAuthorityPublicKey\",\"type\":\"address\",\"internalType\":\"address\"}],\"outputs\":[],\"stateMutability\":\"nonpayable\"},{\"name\":\"tokenAuthorityPublicKey\",\"type\":\"function\",\"inputs\":[],\"outputs\":[{\"name\":\"\",\"type\":\"address\",\"internalType\":\"address\"}],\"stateMutability\":\"view\"},{\"name\":\"transferOwnership\",\"type\":\"function\",\"inputs\":[{\"name\":\"newOwner\",\"type\":\"address\",\"internalType\":\"address\"}],\"outputs\":[],\"stateMutability\":\"nonpayable\"}]"));}}),
"[project]/src/components/kernels/onchain/1465/config.ts [app-ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
// Import the ABI from the abi.json file
__turbopack_context__.s({
    "ACCESS_TOKEN": (()=>ACCESS_TOKEN),
    "CONTRACT_ADDRESS": (()=>CONTRACT_ADDRESS),
    "ENTRY_ID": (()=>ENTRY_ID),
    "KERNEL_ID": (()=>KERNEL_ID),
    "contractAbi": (()=>contractAbi)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mainContract$2f$abi$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/src/mainContract/abi.json (json)");
;
const CONTRACT_ADDRESS = ("TURBOPACK compile-time value", "0x842130d52b3c2951fe6A653eBfC9726F166E1B91");
const ENTRY_ID = ("TURBOPACK compile-time value", "0x499ba5cbb42aa8a2f90d569895ce24188238cc6710aeefeb4caac999976b4883");
const ACCESS_TOKEN = ("TURBOPACK compile-time value", "0x03c51b137abf8fb7129540f3d58aac3bb73ca1f62b470d7feed397f987691cf2c6");
const KERNEL_ID = ("TURBOPACK compile-time value", "1465");
const contractAbi = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$mainContract$2f$abi$2e$json__$28$json$29$__["default"];
}}),
"[project]/src/components/kernels/onchain/1465/index.ts [app-ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
// components/kernels/onchain/1465/index.ts
__turbopack_context__.s({
    "callContractProtectedFunction": (()=>callContractProtectedFunction),
    "executeKrnl": (()=>executeKrnl)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$krnl$2d$sdk$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__ = __turbopack_context__.i("[project]/node_modules/krnl-sdk/lib.esm/ethers.js [app-ssr] (ecmascript) <export * as ethers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$kernels$2f$onchain$2f$1465$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/kernels/onchain/1465/config.ts [app-ssr] (ecmascript)");
"use client";
;
;
// KRNL SDK patches JsonRpcProvider at runtime to add executeKernels():
const krnlProvider = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$krnl$2d$sdk$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__["ethers"].JsonRpcProvider(("TURBOPACK compile-time value", "https://v0-0-3-rpc.node.lat"));
async function executeKrnl(walletAddress, githubUsername) {
    if (!walletAddress) throw new Error("Wallet address is required");
    // encode off-chain body params per your OpenAPI schema
    const kernelRequestData = {
        senderAddress: walletAddress,
        kernelPayload: {
            [__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$kernels$2f$onchain$2f$1465$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["KERNEL_ID"]]: {
                "functionParams": `{"github_username": "${githubUsername}", "wallet_address": "${walletAddress}"}`
            }
        }
    };
    const name = "0x" + githubUsername;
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
    const functionParams = {};
    // = abiCoder.encode(
    // ["string", "address"],
    // [githubUsername, walletAddress]
    // ); 
    return krnlProvider.executeKernels(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$kernels$2f$onchain$2f$1465$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ENTRY_ID"], __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$kernels$2f$onchain$2f$1465$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ACCESS_TOKEN"], kernelRequestData, // functionParams
    name);
}
async function callContractProtectedFunction(krnlPayload, signer) {
    const contract = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$krnl$2d$sdk$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__["ethers"].Contract(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$kernels$2f$onchain$2f$1465$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CONTRACT_ADDRESS"], __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$kernels$2f$onchain$2f$1465$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["contractAbi"], signer);
    const tx = await contract.checkReputation({
        auth: krnlPayload.auth,
        kernelResponses: krnlPayload.kernel_responses,
        kernelParams: krnlPayload.kernel_params
    }, // matches the first argument of checkReputation()
    abiCoder.decode([
        "string"
    ], krnlPayload.kernel_params)[0], {
        gasLimit: 500_000
    });
    const receipt = await tx.wait();
    return receipt.transactionHash;
}
}}),
"[project]/src/app/page.tsx [app-ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
// app/page.tsx
__turbopack_context__.s({
    "default": (()=>HomePage)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$krnl$2d$sdk$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__ = __turbopack_context__.i("[project]/node_modules/krnl-sdk/lib.esm/ethers.js [app-ssr] (ecmascript) <export * as ethers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$kernels$2f$onchain$2f$1465$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/kernels/onchain/1465/index.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$kernels$2f$onchain$2f$1465$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/kernels/onchain/1465/config.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
function HomePage() {
    const [username, setUsername] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [txHash, setTxHash] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const handleClick = async ()=>{
        setError(null);
        setTxHash(null);
        if (!username.trim()) {
            setError("Please enter a GitHub username.");
            return;
        }
        setLoading(true);
        try {
            // 1️⃣ Connect MetaMask
            await window.ethereum.request({
                method: "eth_requestAccounts"
            });
            const provider = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$krnl$2d$sdk$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__["ethers"].BrowserProvider(window.ethereum);
            const signer = await provider.getSigner();
            const addr = await signer.getAddress();
            // 2️⃣ Execute off-chain kernel
            const krnlResult = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$kernels$2f$onchain$2f$1465$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["executeKrnl"])(addr, username);
            // 3️⃣ Call your protected function
            // const hash = await callContractProtectedFunction(krnlResult, signer);
            setTxHash(hash);
        } catch (e) {
            console.error(e);
            setError(e.message || "An error occurred");
        } finally{
            setLoading(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "max-w-md mx-auto p-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                className: "text-2xl font-bold mb-4",
                children: "GitHub Reputation Checker"
            }, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 54,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                className: "w-full p-2 border rounded mb-4",
                placeholder: "GitHub username",
                value: username,
                onChange: (e)=>setUsername(e.target.value)
            }, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 56,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "w-full bg-blue-600 text-white py-2 rounded disabled:opacity-50",
                disabled: loading,
                onClick: handleClick,
                children: loading ? "Processing…" : `Run Kernel ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$kernels$2f$onchain$2f$1465$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["KERNEL_ID"]}`
            }, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 63,
                columnNumber: 7
            }, this),
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mt-4 text-red-500",
                children: error
            }, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 72,
                columnNumber: 9
            }, this),
            txHash && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mt-4",
                children: [
                    "Tx:",
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        className: "text-blue-400 underline",
                        href: `https://sepolia.etherscan.io/tx/${txHash}`,
                        target: "_blank",
                        rel: "noreferrer",
                        children: txHash
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 80,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 78,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mt-6 text-sm text-gray-500",
                children: [
                    "Contract: ",
                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$kernels$2f$onchain$2f$1465$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CONTRACT_ADDRESS"]
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 91,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/page.tsx",
        lineNumber: 53,
        columnNumber: 5
    }, this);
}
}}),

};

//# sourceMappingURL=%5Broot-of-the-server%5D__074e492c._.js.map