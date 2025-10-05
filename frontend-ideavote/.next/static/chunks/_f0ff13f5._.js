(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/fhevm/internal/RelayerSDKLoader.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "RelayerSDKLoader",
    ()=>RelayerSDKLoader,
    "isFhevmRelayerSDKType",
    ()=>isFhevmRelayerSDKType,
    "isFhevmWindowType",
    ()=>isFhevmWindowType
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_define_property.js [app-client] (ecmascript)");
;
function isFhevmRelayerSDKType(v, trace) {
    const ok = v && typeof v === "object" && "initSDK" in v && "createInstance" in v && "SepoliaConfig" in v;
    if (!ok && trace) trace("[RelayerSDKLoader] invalid window.relayerSDK", v);
    return ok;
}
function isFhevmWindowType(w, trace) {
    const ok = "object" !== "undefined" && "relayerSDK" in window && isFhevmRelayerSDKType(window.relayerSDK, trace);
    if (!ok && trace) trace("[RelayerSDKLoader] isFhevmWindowType=false");
    return ok;
}
const SDK_CDN_URL = "https://cdn.zama.ai/relayer-sdk-js/0.2.0/relayer-sdk-js.umd.cjs";
class RelayerSDKLoader {
    isLoaded() {
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        return isFhevmWindowType(window, this._trace);
    }
    load() {
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        if (this.isLoaded()) return Promise.resolve();
        return new Promise((resolve, reject)=>{
            const existingScript = document.querySelector('script[src="'.concat(SDK_CDN_URL, '"]'));
            if (existingScript) {
                if (!isFhevmWindowType(window, this._trace)) {
                    reject(new Error("RelayerSDKLoader: SDK object invalid"));
                }
                resolve();
                return;
            }
            const script = document.createElement("script");
            script.src = SDK_CDN_URL;
            script.type = "text/javascript";
            script.async = true;
            script.onload = ()=>{
                if (!isFhevmWindowType(window, this._trace)) {
                    reject(new Error("RelayerSDKLoader: SDK loaded but object invalid"));
                    return;
                }
                resolve();
            };
            script.onerror = ()=>reject(new Error("RelayerSDKLoader: Failed to load SDK from ".concat(SDK_CDN_URL)));
            document.head.appendChild(script);
        });
    }
    constructor(options){
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "_trace", void 0);
        this._trace = options.trace;
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/fhevm/internal/fhevm.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FhevmAbortError",
    ()=>FhevmAbortError,
    "createFhevmInstance",
    ()=>createFhevmInstance
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$providers$2f$provider$2d$jsonrpc$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/ethers/lib.esm/providers/provider-jsonrpc.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$address$2f$checks$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/ethers/lib.esm/address/checks.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$fhevm$2f$internal$2f$RelayerSDKLoader$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/fhevm/internal/RelayerSDKLoader.ts [app-client] (ecmascript)");
;
;
class FhevmAbortError extends Error {
    constructor(message = "FHEVM operation was cancelled"){
        super(message);
        this.name = "FhevmAbortError";
    }
}
async function getChainId(providerOrUrl) {
    if (typeof providerOrUrl === "string") {
        const provider = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$providers$2f$provider$2d$jsonrpc$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["JsonRpcProvider"](providerOrUrl);
        const net = await provider.getNetwork();
        provider.destroy();
        return Number(net.chainId);
    }
    const hex = await providerOrUrl.request({
        method: "eth_chainId"
    });
    return Number.parseInt(hex, 16);
}
async function getWeb3Client(rpcUrl) {
    const rpc = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$providers$2f$provider$2d$jsonrpc$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["JsonRpcProvider"](rpcUrl);
    const version = await rpc.send("web3_clientVersion", []);
    rpc.destroy();
    return version;
}
async function getFHEVMRelayerMetadata(rpcUrl) {
    const rpc = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$providers$2f$provider$2d$jsonrpc$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["JsonRpcProvider"](rpcUrl);
    try {
        return await rpc.send("fhevm_relayer_metadata", []);
    } catch (_) {
        return undefined;
    } finally{
        rpc.destroy();
    }
}
async function resolve(providerOrUrl, mockChains) {
    const chainId = await getChainId(providerOrUrl);
    const map = {
        31337: "http://localhost:8545",
        ...mockChains !== null && mockChains !== void 0 ? mockChains : {}
    };
    if (map[chainId]) {
        return {
            isMock: true,
            chainId,
            rpcUrl: map[chainId]
        };
    }
    return {
        isMock: false,
        chainId
    };
}
async function createFhevmInstance(parameters) {
    const { provider: providerOrUrl, signal, mockChains, onStatusChange } = parameters;
    const notify = (s)=>onStatusChange && onStatusChange(s);
    const throwIfAborted = ()=>{
        if (signal.aborted) throw new FhevmAbortError();
    };
    const { isMock, rpcUrl, chainId } = await resolve(providerOrUrl, mockChains);
    if (isMock && rpcUrl) {
        const version = await getWeb3Client(rpcUrl);
        if (typeof version === "string" && version.toLowerCase().includes("hardhat")) {
            const metadata = await getFHEVMRelayerMetadata(rpcUrl);
            if (metadata && metadata.ACLAddress && metadata.InputVerifierAddress && metadata.KMSVerifierAddress) {
                notify("creating");
                const mod = await __turbopack_context__.A("[project]/fhevm/internal/mock/fhevmMock.ts [app-client] (ecmascript, async loader)");
                const inst = await mod.fhevmMockCreateInstance({
                    rpcUrl,
                    chainId,
                    metadata
                });
                throwIfAborted();
                return inst;
            }
        }
    }
    // Relayer SDK path
    notify("sdk-loading");
    const loader = new __TURBOPACK__imported__module__$5b$project$5d2f$fhevm$2f$internal$2f$RelayerSDKLoader$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RelayerSDKLoader"]({});
    await loader.load();
    throwIfAborted();
    notify("sdk-loaded");
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$fhevm$2f$internal$2f$RelayerSDKLoader$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isFhevmWindowType"])(window, console.log)) throw new Error("Relayer SDK not available");
    const rsdk = window.relayerSDK;
    notify("sdk-initializing");
    await rsdk.initSDK();
    throwIfAborted();
    notify("sdk-initialized");
    const acl = rsdk.SepoliaConfig.aclContractAddress;
    if (!(typeof acl === "string" && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$address$2f$checks$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isAddress"])(acl))) throw new Error("Invalid ACL address: ".concat(acl));
    notify("creating");
    const instance = await rsdk.createInstance({
        ...rsdk.SepoliaConfig,
        network: providerOrUrl
    });
    throwIfAborted();
    return instance;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/fhevm/useFhevm.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useFhevm",
    ()=>useFhevm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$fhevm$2f$internal$2f$fhevm$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/fhevm/internal/fhevm.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function useFhevm(parameters) {
    _s();
    const { provider, initialMockChains, enabled = true } = parameters;
    const abortRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [state, setState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("idle");
    const [instance, setInstance] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])();
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])();
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])();
    const go = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useFhevm.useCallback[go]": async ()=>{
            var _abortRef_current;
            if (!enabled || !provider) return;
            (_abortRef_current = abortRef.current) === null || _abortRef_current === void 0 ? void 0 : _abortRef_current.abort();
            const ac = new AbortController();
            abortRef.current = ac;
            setState("loading");
            setError(undefined);
            try {
                const inst = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$fhevm$2f$internal$2f$fhevm$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createFhevmInstance"])({
                    provider,
                    mockChains: initialMockChains,
                    signal: ac.signal,
                    onStatusChange: {
                        "useFhevm.useCallback[go]": (s)=>setStatus(s)
                    }["useFhevm.useCallback[go]"]
                });
                setInstance(inst);
                setState("ready");
            } catch (e) {
                setError(e);
                setState("error");
            }
        }
    }["useFhevm.useCallback[go]"], [
        enabled,
        provider,
        initialMockChains
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useFhevm.useEffect": ()=>{
            go();
            return ({
                "useFhevm.useEffect": ()=>{
                    var _abortRef_current;
                    return (_abortRef_current = abortRef.current) === null || _abortRef_current === void 0 ? void 0 : _abortRef_current.abort();
                }
            })["useFhevm.useEffect"];
        }
    }["useFhevm.useEffect"], [
        go
    ]);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useFhevm.useMemo": ()=>({
                instance,
                state,
                error,
                status
            })
    }["useFhevm.useMemo"], [
        instance,
        state,
        error,
        status
    ]);
}
_s(useFhevm, "Sdtiv6GR2wm+T0gsJCfFR8qaAoE=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/abi/IdeaVoteRegistryABI.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "IdeaVoteRegistryABI",
    ()=>IdeaVoteRegistryABI
]);
const IdeaVoteRegistryABI = {
    "abi": [
        {
            "inputs": [
                {
                    "internalType": "uint64",
                    "name": "initialEpochDuration",
                    "type": "uint64"
                },
                {
                    "internalType": "uint8",
                    "name": "initialTopN",
                    "type": "uint8"
                }
            ],
            "stateMutability": "nonpayable",
            "type": "constructor"
        },
        {
            "anonymous": false,
            "inputs": [
                {
                    "indexed": true,
                    "internalType": "uint64",
                    "name": "epochId",
                    "type": "uint64"
                },
                {
                    "indexed": false,
                    "internalType": "uint256[]",
                    "name": "topIdeaIds",
                    "type": "uint256[]"
                }
            ],
            "name": "EpochClosed",
            "type": "event"
        },
        {
            "anonymous": false,
            "inputs": [
                {
                    "indexed": true,
                    "internalType": "address",
                    "name": "author",
                    "type": "address"
                },
                {
                    "indexed": true,
                    "internalType": "uint256",
                    "name": "ideaId",
                    "type": "uint256"
                },
                {
                    "indexed": false,
                    "internalType": "string",
                    "name": "metadataURI",
                    "type": "string"
                }
            ],
            "name": "IdeaSubmitted",
            "type": "event"
        },
        {
            "anonymous": false,
            "inputs": [
                {
                    "indexed": true,
                    "internalType": "address",
                    "name": "voter",
                    "type": "address"
                },
                {
                    "indexed": true,
                    "internalType": "uint256",
                    "name": "ideaId",
                    "type": "uint256"
                },
                {
                    "indexed": false,
                    "internalType": "uint8",
                    "name": "choice",
                    "type": "uint8"
                },
                {
                    "indexed": false,
                    "internalType": "uint256",
                    "name": "weight",
                    "type": "uint256"
                }
            ],
            "name": "Voted",
            "type": "event"
        },
        {
            "inputs": [],
            "name": "currentEpochId",
            "outputs": [
                {
                    "internalType": "uint64",
                    "name": "",
                    "type": "uint64"
                }
            ],
            "stateMutability": "view",
            "type": "function"
        },
        {
            "inputs": [
                {
                    "internalType": "uint256[]",
                    "name": "candidates",
                    "type": "uint256[]"
                }
            ],
            "name": "endEpoch",
            "outputs": [],
            "stateMutability": "nonpayable",
            "type": "function"
        },
        {
            "inputs": [],
            "name": "epochDuration",
            "outputs": [
                {
                    "internalType": "uint64",
                    "name": "",
                    "type": "uint64"
                }
            ],
            "stateMutability": "view",
            "type": "function"
        },
        {
            "inputs": [],
            "name": "epochStart",
            "outputs": [
                {
                    "internalType": "uint64",
                    "name": "",
                    "type": "uint64"
                }
            ],
            "stateMutability": "view",
            "type": "function"
        },
        {
            "inputs": [
                {
                    "internalType": "uint256",
                    "name": "ideaId",
                    "type": "uint256"
                },
                {
                    "internalType": "uint8",
                    "name": "choice",
                    "type": "uint8"
                }
            ],
            "name": "getEncryptedVotes",
            "outputs": [
                {
                    "internalType": "euint32",
                    "name": "",
                    "type": "bytes32"
                }
            ],
            "stateMutability": "view",
            "type": "function"
        },
        {
            "inputs": [
                {
                    "internalType": "uint256",
                    "name": "ideaId",
                    "type": "uint256"
                }
            ],
            "name": "getIdea",
            "outputs": [
                {
                    "internalType": "address",
                    "name": "author",
                    "type": "address"
                },
                {
                    "internalType": "string",
                    "name": "metadataURI",
                    "type": "string"
                },
                {
                    "internalType": "uint64",
                    "name": "submitTime",
                    "type": "uint64"
                },
                {
                    "internalType": "uint64",
                    "name": "startTime",
                    "type": "uint64"
                },
                {
                    "internalType": "uint64",
                    "name": "endTime",
                    "type": "uint64"
                },
                {
                    "internalType": "string[]",
                    "name": "options",
                    "type": "string[]"
                },
                {
                    "internalType": "uint32[]",
                    "name": "publicVotesByChoice",
                    "type": "uint32[]"
                }
            ],
            "stateMutability": "view",
            "type": "function"
        },
        {
            "inputs": [
                {
                    "internalType": "uint64",
                    "name": "epochId",
                    "type": "uint64"
                }
            ],
            "name": "getTopIdeas",
            "outputs": [
                {
                    "internalType": "uint256[]",
                    "name": "",
                    "type": "uint256[]"
                }
            ],
            "stateMutability": "view",
            "type": "function"
        },
        {
            "inputs": [
                {
                    "internalType": "uint256",
                    "name": "ideaId",
                    "type": "uint256"
                },
                {
                    "internalType": "address",
                    "name": "user",
                    "type": "address"
                }
            ],
            "name": "grantDecrypt",
            "outputs": [],
            "stateMutability": "nonpayable",
            "type": "function"
        },
        {
            "inputs": [
                {
                    "internalType": "uint256",
                    "name": "",
                    "type": "uint256"
                },
                {
                    "internalType": "address",
                    "name": "",
                    "type": "address"
                }
            ],
            "name": "hasVoted",
            "outputs": [
                {
                    "internalType": "bool",
                    "name": "",
                    "type": "bool"
                }
            ],
            "stateMutability": "view",
            "type": "function"
        },
        {
            "inputs": [],
            "name": "nextIdeaId",
            "outputs": [
                {
                    "internalType": "uint256",
                    "name": "",
                    "type": "uint256"
                }
            ],
            "stateMutability": "view",
            "type": "function"
        },
        {
            "inputs": [],
            "name": "protocolId",
            "outputs": [
                {
                    "internalType": "uint256",
                    "name": "",
                    "type": "uint256"
                }
            ],
            "stateMutability": "pure",
            "type": "function"
        },
        {
            "inputs": [
                {
                    "internalType": "uint64",
                    "name": "newDuration",
                    "type": "uint64"
                },
                {
                    "internalType": "uint8",
                    "name": "newTopN",
                    "type": "uint8"
                }
            ],
            "name": "setEpochConfig",
            "outputs": [],
            "stateMutability": "nonpayable",
            "type": "function"
        },
        {
            "inputs": [
                {
                    "internalType": "string",
                    "name": "metadataURI",
                    "type": "string"
                },
                {
                    "internalType": "string[]",
                    "name": "choices",
                    "type": "string[]"
                },
                {
                    "internalType": "uint64",
                    "name": "startTs",
                    "type": "uint64"
                },
                {
                    "internalType": "uint64",
                    "name": "endTs",
                    "type": "uint64"
                }
            ],
            "name": "submitIdea",
            "outputs": [
                {
                    "internalType": "uint256",
                    "name": "ideaId",
                    "type": "uint256"
                }
            ],
            "stateMutability": "nonpayable",
            "type": "function"
        },
        {
            "inputs": [],
            "name": "timeToEpochEnd",
            "outputs": [
                {
                    "internalType": "uint64",
                    "name": "",
                    "type": "uint64"
                }
            ],
            "stateMutability": "view",
            "type": "function"
        },
        {
            "inputs": [],
            "name": "topN",
            "outputs": [
                {
                    "internalType": "uint8",
                    "name": "",
                    "type": "uint8"
                }
            ],
            "stateMutability": "view",
            "type": "function"
        },
        {
            "inputs": [
                {
                    "internalType": "uint256",
                    "name": "ideaId",
                    "type": "uint256"
                },
                {
                    "internalType": "uint8",
                    "name": "choice",
                    "type": "uint8"
                },
                {
                    "internalType": "externalEuint32",
                    "name": "input",
                    "type": "bytes32"
                },
                {
                    "internalType": "bytes",
                    "name": "proof",
                    "type": "bytes"
                }
            ],
            "name": "vote",
            "outputs": [],
            "stateMutability": "nonpayable",
            "type": "function"
        }
    ]
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/abi/IdeaVoteRegistryAddresses.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "IdeaVoteRegistryAddresses",
    ()=>IdeaVoteRegistryAddresses
]);
const IdeaVoteRegistryAddresses = {
    "31337": {
        "address": "0x0000000000000000000000000000000000000000",
        "chainId": 31337,
        "chainName": "hardhat"
    },
    "11155111": {
        "address": "0x526346aa147C3AdF9BB4cEaF3183e9e4079fbB35",
        "chainId": 11155111,
        "chainName": "sepolia"
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/Button.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Button",
    ()=>Button
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
const Button = (param)=>{
    let { children, onClick, disabled = false, variant = "primary", size = "md", fullWidth = false } = param;
    const baseStyle = {
        fontWeight: 600,
        borderRadius: "var(--radius)",
        transition: "all 0.2s",
        border: "none",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        width: fullWidth ? "100%" : "auto",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "0.5rem"
    };
    const sizeStyles = {
        sm: {
            padding: "0.5rem 1rem",
            fontSize: "0.875rem"
        },
        md: {
            padding: "0.75rem 1.5rem",
            fontSize: "1rem"
        },
        lg: {
            padding: "1rem 2rem",
            fontSize: "1.125rem"
        }
    };
    const variantStyles = {
        primary: {
            background: "linear-gradient(135deg, var(--color-primary), #8B5CF6)",
            color: "white"
        },
        secondary: {
            background: "var(--color-secondary)",
            color: "var(--color-bg)"
        },
        outline: {
            background: "transparent",
            color: "var(--color-text)",
            border: "2px solid var(--color-border)"
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        style: {
            ...baseStyle,
            ...sizeStyles[size],
            ...variantStyles[variant]
        },
        onClick: onClick,
        disabled: disabled,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/Button.tsx",
        lineNumber: 57,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_c = Button;
var _c;
__turbopack_context__.k.register(_c, "Button");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/Card.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Card",
    ()=>Card
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
const Card = (param)=>{
    let { children, hover = false, className = "" } = param;
    const style = {
        background: "var(--color-card)",
        border: "1px solid var(--color-border)",
        borderRadius: "var(--radius-lg)",
        padding: "var(--spacing-lg)",
        transition: "all 0.3s",
        cursor: hover ? "pointer" : "default"
    };
    const hoverStyle = hover ? {
        transform: "translateY(-4px)",
        boxShadow: "0 8px 24px rgba(107, 33, 168, 0.3)"
    } : {};
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: style,
        className: className,
        onMouseEnter: (e)=>hover && Object.assign(e.currentTarget.style, hoverStyle),
        onMouseLeave: (e)=>hover && Object.assign(e.currentTarget.style, {
                transform: "translateY(0)",
                boxShadow: "none"
            }),
        children: children
    }, void 0, false, {
        fileName: "[project]/components/Card.tsx",
        lineNumber: 27,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_c = Card;
var _c;
__turbopack_context__.k.register(_c, "Card");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/Charts.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "VotesBarChart",
    ()=>VotesBarChart,
    "VotesLineChart",
    ()=>VotesLineChart
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/chart.js/dist/chart.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$chartjs$2d$2$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-chartjs-2/dist/index.js [app-client] (ecmascript)");
"use client";
;
;
;
__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Chart"].register(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["CategoryScale"], __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["LinearScale"], __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["PointElement"], __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["LineElement"], __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["BarElement"], __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Tooltip"], __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Legend"], __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["TimeScale"]);
function VotesLineChart(param) {
    let { labels, values } = param;
    const data = {
        labels,
        datasets: [
            {
                label: "Cumulative Votes",
                data: values,
                borderColor: "#FFDD57",
                backgroundColor: "rgba(255,221,87,0.2)",
                tension: 0.35,
                fill: true
            }
        ]
    };
    const options = {
        responsive: true,
        plugins: {
            legend: {
                labels: {
                    color: "#fff"
                }
            },
            tooltip: {
                enabled: true
            }
        },
        scales: {
            x: {
                ticks: {
                    color: "#A0A0A0"
                },
                grid: {
                    color: "#2A2A2A"
                }
            },
            y: {
                ticks: {
                    color: "#A0A0A0"
                },
                grid: {
                    color: "#2A2A2A"
                }
            }
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$chartjs$2d$2$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Line"], {
        data: data,
        options: options
    }, void 0, false, {
        fileName: "[project]/components/Charts.tsx",
        lineNumber: 42,
        columnNumber: 10
    }, this);
}
_c = VotesLineChart;
function VotesBarChart(param) {
    let { labels, values } = param;
    const data = {
        labels,
        datasets: [
            {
                label: "Daily Votes",
                data: values,
                backgroundColor: "rgba(107,33,168,0.7)",
                borderRadius: 6
            }
        ]
    };
    const options = {
        responsive: true,
        plugins: {
            legend: {
                labels: {
                    color: "#fff"
                }
            }
        },
        scales: {
            x: {
                ticks: {
                    color: "#A0A0A0"
                },
                grid: {
                    color: "#2A2A2A"
                }
            },
            y: {
                ticks: {
                    color: "#A0A0A0"
                },
                grid: {
                    color: "#2A2A2A"
                }
            }
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$chartjs$2d$2$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Bar"], {
        data: data,
        options: options
    }, void 0, false, {
        fileName: "[project]/components/Charts.tsx",
        lineNumber: 67,
        columnNumber: 10
    }, this);
}
_c1 = VotesBarChart;
var _c, _c1;
__turbopack_context__.k.register(_c, "VotesLineChart");
__turbopack_context__.k.register(_c1, "VotesBarChart");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/events.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "fetchVoteSeries",
    ()=>fetchVoteSeries
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__ = __turbopack_context__.i("[project]/node_modules/ethers/lib.esm/ethers.js [app-client] (ecmascript) <export * as ethers>");
;
async function fetchVoteSeries(provider, contractAddress, abi, ideaId, fromBlock, toBlock) {
    var _filters;
    const rp = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__["ethers"].BrowserProvider(provider);
    const runner = await rp.getSigner();
    const contract = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__["ethers"].Contract(contractAddress, abi, runner);
    // Use ethers v6 queryFilter API instead of building topics manually
    const filter = ((_filters = contract.filters) === null || _filters === void 0 ? void 0 : _filters.Voted) ? contract.filters.Voted(null, BigInt(ideaId), null) : undefined;
    const logs = await contract.queryFilter(filter !== null && filter !== void 0 ? filter : "Voted", fromBlock !== null && fromBlock !== void 0 ? fromBlock : 0, toBlock !== null && toBlock !== void 0 ? toBlock : "latest");
    // Aggregate by date
    const daily = {};
    let cumulative = [];
    let labels = [];
    let total = 0;
    for (const l of logs){
        const bn = typeof l.blockNumber === "number" ? l.blockNumber : parseInt(l.blockNumber, 16);
        const tsMs = await rp.getBlock(bn).then((b)=>{
            var _b_timestamp;
            return Number((_b_timestamp = b === null || b === void 0 ? void 0 : b.timestamp) !== null && _b_timestamp !== void 0 ? _b_timestamp : 0) * 1000;
        });
        const day = new Date(tsMs).toISOString().slice(0, 10);
        var _daily_day;
        daily[day] = ((_daily_day = daily[day]) !== null && _daily_day !== void 0 ? _daily_day : 0) + 1;
    }
    const days = Object.keys(daily).sort();
    for (const d of days){
        total += daily[d];
        labels.push(d);
        cumulative.push(total);
    }
    const perDay = days.map((d)=>daily[d]);
    return {
        labels,
        cumulative,
        perDay
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/idea/[id]/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>IdeaDetailPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__ = __turbopack_context__.i("[project]/node_modules/ethers/lib.esm/ethers.js [app-client] (ecmascript) <export * as ethers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$fhevm$2f$useFhevm$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/fhevm/useFhevm.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$abi$2f$IdeaVoteRegistryABI$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/abi/IdeaVoteRegistryABI.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$abi$2f$IdeaVoteRegistryAddresses$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/abi/IdeaVoteRegistryAddresses.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Charts$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Charts.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$events$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/events.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
;
function IdeaDetailPage() {
    var _series_labels;
    _s();
    const { id } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"])();
    const ideaId = Number(id);
    const [provider, setProvider] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])();
    const [chainId, setChainId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])();
    const [message, setMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [idea, setIdea] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])();
    const [selected, setSelected] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [clearVotes, setClearVotes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])();
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [decrypted, setDecrypted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [decryptedByChoice, setDecryptedByChoice] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(undefined);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "IdeaDetailPage.useEffect": ()=>{
            if ("object" !== "undefined" && window.ethereum) {
                const p = window.ethereum;
                setProvider(p);
                p.request({
                    method: "eth_chainId"
                }).then({
                    "IdeaDetailPage.useEffect": (hex)=>setChainId(parseInt(hex, 16))
                }["IdeaDetailPage.useEffect"]);
            }
        }
    }["IdeaDetailPage.useEffect"], []);
    const { instance } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$fhevm$2f$useFhevm$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFhevm"])({
        provider,
        chainId,
        enabled: Boolean(provider)
    });
    const contractInfo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "IdeaDetailPage.useMemo[contractInfo]": ()=>{
            if (!chainId) return {};
            const entry = __TURBOPACK__imported__module__$5b$project$5d2f$abi$2f$IdeaVoteRegistryAddresses$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IdeaVoteRegistryAddresses"][chainId.toString()];
            if (!entry || entry.address === __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__["ethers"].ZeroAddress) return {};
            return {
                address: entry.address,
                abi: __TURBOPACK__imported__module__$5b$project$5d2f$abi$2f$IdeaVoteRegistryABI$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IdeaVoteRegistryABI"].abi
            };
        }
    }["IdeaDetailPage.useMemo[contractInfo]"], [
        chainId
    ]);
    const refresh = async ()=>{
        try {
            if (!provider || !contractInfo.address) return;
            setLoading(true);
            const rp = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__["ethers"].BrowserProvider(provider);
            const c = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__["ethers"].Contract(contractInfo.address, contractInfo.abi, rp);
            const res = await c.getIdea(BigInt(ideaId));
            setIdea({
                author: res[0],
                metadataURI: res[1],
                submitTime: Number(res[2]),
                startTime: Number(res[3]),
                endTime: Number(res[4]),
                options: res[5],
                publicVotesByChoice: res[6].map((b)=>Number(b))
            });
        } catch (e) {
            var _e_message;
            setMessage("❌ Error: ".concat((_e_message = e === null || e === void 0 ? void 0 : e.message) !== null && _e_message !== void 0 ? _e_message : e));
        } finally{
            setLoading(false);
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "IdeaDetailPage.useEffect": ()=>{
            refresh();
        }
    }["IdeaDetailPage.useEffect"], [
        contractInfo.address
    ]);
    const refreshCharts = async ()=>{
        try {
            if (!provider || !contractInfo.address) return;
            setLoading(true);
            const s = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$events$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fetchVoteSeries"])(provider, contractInfo.address, __TURBOPACK__imported__module__$5b$project$5d2f$abi$2f$IdeaVoteRegistryABI$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IdeaVoteRegistryABI"].abi, ideaId);
            setSeries(s);
        } finally{
            setLoading(false);
        }
    };
    const [series, setSeries] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "IdeaDetailPage.useEffect": ()=>{
            refreshCharts();
        }
    }["IdeaDetailPage.useEffect"], [
        contractInfo.address
    ]);
    const doVote = async ()=>{
        try {
            if (!provider || !contractInfo.address || !instance) return;
            setLoading(true);
            const rp = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__["ethers"].BrowserProvider(provider);
            const s = await rp.getSigner();
            const c = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__["ethers"].Contract(contractInfo.address, contractInfo.abi, s);
            const input = instance.createEncryptedInput(contractInfo.address, await s.getAddress());
            input.add32(1);
            const enc = await input.encrypt();
            const tx = await c.vote(BigInt(ideaId), selected, enc.handles[0], enc.inputProof);
            setMessage("⏳ Voting: ".concat(tx.hash));
            const r = await tx.wait();
            setMessage("✅ Vote submitted! Status: ".concat(r === null || r === void 0 ? void 0 : r.status));
            await refresh();
        } catch (e) {
            var _e_message;
            setMessage("❌ Error: ".concat((_e_message = e === null || e === void 0 ? void 0 : e.message) !== null && _e_message !== void 0 ? _e_message : e));
        } finally{
            setLoading(false);
        }
    };
    const userDecrypt = async ()=>{
        try {
            var _idea_options;
            if (!instance || !contractInfo.address || !provider) return;
            setLoading(true);
            const rp = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__["ethers"].BrowserProvider(provider);
            const s = await rp.getSigner();
            const c = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__["ethers"].Contract(contractInfo.address, contractInfo.abi, s);
            var _idea_options_length;
            // decrypt all choices to reveal results
            const count = (_idea_options_length = idea === null || idea === void 0 ? void 0 : (_idea_options = idea.options) === null || _idea_options === void 0 ? void 0 : _idea_options.length) !== null && _idea_options_length !== void 0 ? _idea_options_length : 0;
            const handles = [];
            for(let i = 0; i < count; i++){
                const h = await c.getEncryptedVotes(BigInt(ideaId), i);
                handles.push(h);
            }
            const req = handles.map((h)=>({
                    handle: h,
                    contractAddress: contractInfo.address
                }));
            // Build EIP-712 signature for user decrypt (works on Sepolia; mock will accept too)
            const userAddr = await s.getAddress();
            const { publicKey, privateKey } = instance.generateKeypair();
            const startTs = Math.floor(Date.now() / 1000);
            const durationDays = 365;
            const eip712 = instance.createEIP712(publicKey, [
                contractInfo.address
            ], startTs, durationDays);
            const signature = await s.signTypedData(eip712.domain, {
                UserDecryptRequestVerification: eip712.types.UserDecryptRequestVerification
            }, eip712.message);
            const res = await instance.userDecrypt(req, privateKey, publicKey, signature, [
                contractInfo.address
            ], userAddr, startTs, durationDays);
            const values = handles.map((h)=>res[h]);
            setDecryptedByChoice(values);
            setDecrypted(true);
            // keep single selection value for backward compatibility
            if (selected < values.length) {
                setClearVotes(values[selected]);
            }
            setMessage("🔓 Decrypted results are now visible.");
        } catch (e) {
            var _e_message;
            setMessage("❌ Decrypt error: ".concat((_e_message = e === null || e === void 0 ? void 0 : e.message) !== null && _e_message !== void 0 ? _e_message : e));
        } finally{
            setLoading(false);
        }
    };
    var _idea_author, _idea_metadataURI, _idea_options;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "container",
        style: {
            paddingTop: "var(--spacing-2xl)",
            paddingBottom: "var(--spacing-2xl)"
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            style: {
                maxWidth: 800,
                margin: "0 auto"
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    style: {
                        marginBottom: "var(--spacing-sm)"
                    },
                    children: [
                        "Idea #",
                        ideaId
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/idea/[id]/page.tsx",
                    lineNumber: 174,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    style: {
                        color: "var(--color-text-muted)",
                        marginBottom: "var(--spacing-xl)"
                    },
                    children: "View details, vote with encrypted privacy, and optionally decrypt results."
                }, void 0, false, {
                    fileName: "[project]/app/idea/[id]/page.tsx",
                    lineNumber: 175,
                    columnNumber: 9
                }, this),
                message && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        padding: "var(--spacing-md)",
                        background: message.includes("❌") ? "rgba(239, 68, 68, 0.1)" : "rgba(16, 185, 129, 0.1)",
                        border: "1px solid ".concat(message.includes("❌") ? "var(--color-error)" : "var(--color-success)"),
                        borderRadius: "var(--radius)",
                        marginBottom: "var(--spacing-lg)"
                    },
                    children: message
                }, void 0, false, {
                    fileName: "[project]/app/idea/[id]/page.tsx",
                    lineNumber: 180,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        display: "grid",
                        gap: "var(--spacing-lg)"
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    style: {
                                        color: "var(--color-secondary)",
                                        marginBottom: "var(--spacing-md)"
                                    },
                                    children: "📄 Details"
                                }, void 0, false, {
                                    fileName: "[project]/app/idea/[id]/page.tsx",
                                    lineNumber: 195,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        display: "grid",
                                        gap: "var(--spacing-sm)"
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InfoRow, {
                                            label: "Author",
                                            value: (_idea_author = idea === null || idea === void 0 ? void 0 : idea.author) !== null && _idea_author !== void 0 ? _idea_author : "—"
                                        }, void 0, false, {
                                            fileName: "[project]/app/idea/[id]/page.tsx",
                                            lineNumber: 197,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InfoRow, {
                                            label: "Metadata URI",
                                            value: (_idea_metadataURI = idea === null || idea === void 0 ? void 0 : idea.metadataURI) !== null && _idea_metadataURI !== void 0 ? _idea_metadataURI : "—"
                                        }, void 0, false, {
                                            fileName: "[project]/app/idea/[id]/page.tsx",
                                            lineNumber: 198,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InfoRow, {
                                            label: "Submitted",
                                            value: (idea === null || idea === void 0 ? void 0 : idea.submitTime) ? new Date(idea.submitTime * 1000).toLocaleString() : "—"
                                        }, void 0, false, {
                                            fileName: "[project]/app/idea/[id]/page.tsx",
                                            lineNumber: 199,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InfoRow, {
                                            label: "Start",
                                            value: (idea === null || idea === void 0 ? void 0 : idea.startTime) ? new Date(idea.startTime * 1000).toLocaleString() : "—"
                                        }, void 0, false, {
                                            fileName: "[project]/app/idea/[id]/page.tsx",
                                            lineNumber: 203,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InfoRow, {
                                            label: "End",
                                            value: (idea === null || idea === void 0 ? void 0 : idea.endTime) ? new Date(idea.endTime * 1000).toLocaleString() : "—"
                                        }, void 0, false, {
                                            fileName: "[project]/app/idea/[id]/page.tsx",
                                            lineNumber: 204,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        fontWeight: 500,
                                                        color: "var(--color-text-muted)",
                                                        marginBottom: 4
                                                    },
                                                    children: "Options"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/idea/[id]/page.tsx",
                                                    lineNumber: 206,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        display: "grid",
                                                        gap: 8
                                                    },
                                                    children: ((_idea_options = idea === null || idea === void 0 ? void 0 : idea.options) !== null && _idea_options !== void 0 ? _idea_options : []).map((opt, idx)=>{
                                                        var _decryptedByChoice_idx;
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            style: {
                                                                display: "flex",
                                                                alignItems: "center",
                                                                gap: 8
                                                            },
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                    type: "radio",
                                                                    name: "choice",
                                                                    checked: selected === idx,
                                                                    onChange: ()=>setSelected(idx)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/idea/[id]/page.tsx",
                                                                    lineNumber: 210,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    style: {
                                                                        fontWeight: 600
                                                                    },
                                                                    children: opt
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/idea/[id]/page.tsx",
                                                                    lineNumber: 216,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    style: {
                                                                        color: "var(--color-text-muted)"
                                                                    },
                                                                    children: decrypted && decryptedByChoice ? "(".concat(String((_decryptedByChoice_idx = decryptedByChoice[idx]) !== null && _decryptedByChoice_idx !== void 0 ? _decryptedByChoice_idx : 0), ")") : "(🔒)"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/idea/[id]/page.tsx",
                                                                    lineNumber: 217,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, idx, true, {
                                                            fileName: "[project]/app/idea/[id]/page.tsx",
                                                            lineNumber: 209,
                                                            columnNumber: 21
                                                        }, this);
                                                    })
                                                }, void 0, false, {
                                                    fileName: "[project]/app/idea/[id]/page.tsx",
                                                    lineNumber: 207,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/idea/[id]/page.tsx",
                                            lineNumber: 205,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InfoRow, {
                                            label: "Decrypted Votes",
                                            value: decrypted && decryptedByChoice ? decryptedByChoice.map((v, i)=>{
                                                var _idea_options;
                                                var _idea_options_i;
                                                return "".concat((_idea_options_i = idea === null || idea === void 0 ? void 0 : (_idea_options = idea.options) === null || _idea_options === void 0 ? void 0 : _idea_options[i]) !== null && _idea_options_i !== void 0 ? _idea_options_i : i, ": ").concat(String(v));
                                            }).join("  •  ") : "Not decrypted"
                                        }, void 0, false, {
                                            fileName: "[project]/app/idea/[id]/page.tsx",
                                            lineNumber: 224,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/idea/[id]/page.tsx",
                                    lineNumber: 196,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/idea/[id]/page.tsx",
                            lineNumber: 194,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                display: "grid",
                                gap: "var(--spacing-md)",
                                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))"
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                    onClick: refresh,
                                    disabled: !contractInfo.address || loading,
                                    variant: "outline",
                                    children: "🔄 Refresh"
                                }, void 0, false, {
                                    fileName: "[project]/app/idea/[id]/page.tsx",
                                    lineNumber: 232,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                    onClick: doVote,
                                    disabled: !contractInfo.address || loading,
                                    variant: "primary",
                                    children: "🗳️ Vote (Encrypted)"
                                }, void 0, false, {
                                    fileName: "[project]/app/idea/[id]/page.tsx",
                                    lineNumber: 235,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                    onClick: userDecrypt,
                                    disabled: !contractInfo.address || loading,
                                    variant: "secondary",
                                    children: "🔓 Decrypt Votes"
                                }, void 0, false, {
                                    fileName: "[project]/app/idea/[id]/page.tsx",
                                    lineNumber: 238,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                    onClick: refreshCharts,
                                    disabled: !contractInfo.address || loading || !decrypted,
                                    variant: "outline",
                                    children: "📈 Refresh Charts"
                                }, void 0, false, {
                                    fileName: "[project]/app/idea/[id]/page.tsx",
                                    lineNumber: 241,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/idea/[id]/page.tsx",
                            lineNumber: 231,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    style: {
                                        color: "var(--color-secondary)",
                                        marginBottom: "var(--spacing-md)"
                                    },
                                    children: "📈 Analytics"
                                }, void 0, false, {
                                    fileName: "[project]/app/idea/[id]/page.tsx",
                                    lineNumber: 247,
                                    columnNumber: 13
                                }, this),
                                !decrypted ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    style: {
                                        color: "var(--color-text-muted)"
                                    },
                                    children: "Decrypt to reveal charts."
                                }, void 0, false, {
                                    fileName: "[project]/app/idea/[id]/page.tsx",
                                    lineNumber: 249,
                                    columnNumber: 15
                                }, this) : (series === null || series === void 0 ? void 0 : (_series_labels = series.labels) === null || _series_labels === void 0 ? void 0 : _series_labels.length) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        display: "grid",
                                        gap: "var(--spacing-lg)"
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                    style: {
                                                        marginBottom: "var(--spacing-sm)"
                                                    },
                                                    children: "Cumulative Votes"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/idea/[id]/page.tsx",
                                                    lineNumber: 253,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Charts$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VotesLineChart"], {
                                                    labels: series.labels,
                                                    values: series.cumulative
                                                }, void 0, false, {
                                                    fileName: "[project]/app/idea/[id]/page.tsx",
                                                    lineNumber: 254,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/idea/[id]/page.tsx",
                                            lineNumber: 252,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                    style: {
                                                        marginBottom: "var(--spacing-sm)"
                                                    },
                                                    children: "Daily Votes"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/idea/[id]/page.tsx",
                                                    lineNumber: 257,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Charts$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VotesBarChart"], {
                                                    labels: series.labels,
                                                    values: series.perDay
                                                }, void 0, false, {
                                                    fileName: "[project]/app/idea/[id]/page.tsx",
                                                    lineNumber: 258,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/idea/[id]/page.tsx",
                                            lineNumber: 256,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/idea/[id]/page.tsx",
                                    lineNumber: 251,
                                    columnNumber: 15
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    style: {
                                        color: "var(--color-text-muted)"
                                    },
                                    children: "No votes yet."
                                }, void 0, false, {
                                    fileName: "[project]/app/idea/[id]/page.tsx",
                                    lineNumber: 262,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/idea/[id]/page.tsx",
                            lineNumber: 246,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/idea/[id]/page.tsx",
                    lineNumber: 193,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/idea/[id]/page.tsx",
            lineNumber: 173,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/idea/[id]/page.tsx",
        lineNumber: 172,
        columnNumber: 5
    }, this);
}
_s(IdeaDetailPage, "f5mcTfNvKwhw1Go5Kw+D3bRKWsk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"],
        __TURBOPACK__imported__module__$5b$project$5d2f$fhevm$2f$useFhevm$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFhevm"]
    ];
});
_c = IdeaDetailPage;
function InfoRow(param) {
    let { label, value, highlight, mono } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            display: "flex",
            gap: "var(--spacing-md)",
            padding: "var(--spacing-sm) 0",
            borderBottom: "1px solid var(--color-border)"
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    fontWeight: 500,
                    minWidth: 140,
                    color: "var(--color-text-muted)"
                },
                children: [
                    label,
                    ":"
                ]
            }, void 0, true, {
                fileName: "[project]/app/idea/[id]/page.tsx",
                lineNumber: 274,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    flex: 1,
                    wordBreak: "break-all",
                    color: highlight ? "var(--color-secondary)" : "inherit",
                    fontFamily: mono ? "monospace" : "inherit",
                    fontSize: mono ? "0.875rem" : "inherit"
                },
                children: value
            }, void 0, false, {
                fileName: "[project]/app/idea/[id]/page.tsx",
                lineNumber: 275,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/idea/[id]/page.tsx",
        lineNumber: 273,
        columnNumber: 5
    }, this);
}
_c1 = InfoRow;
var _c, _c1;
__turbopack_context__.k.register(_c, "IdeaDetailPage");
__turbopack_context__.k.register(_c1, "InfoRow");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_f0ff13f5._.js.map