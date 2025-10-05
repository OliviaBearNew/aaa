import { JsonRpcProvider, isAddress } from "ethers";
import { RelayerSDKLoader, isFhevmWindowType } from "./RelayerSDKLoader";

export type FhevmInstance = any;

export class FhevmAbortError extends Error {
  constructor(message = "FHEVM operation was cancelled") {
    super(message);
    this.name = "FhevmAbortError";
  }
}

async function getChainId(providerOrUrl: any): Promise<number> {
  if (typeof providerOrUrl === "string") {
    const provider = new JsonRpcProvider(providerOrUrl);
    const net = await provider.getNetwork();
    provider.destroy();
    return Number(net.chainId);
  }
  const hex = await providerOrUrl.request({ method: "eth_chainId" });
  return Number.parseInt(hex as string, 16);
}

async function getWeb3Client(rpcUrl: string) {
  const rpc = new JsonRpcProvider(rpcUrl);
  const version = await rpc.send("web3_clientVersion", []);
  rpc.destroy();
  return version as string;
}

async function getFHEVMRelayerMetadata(rpcUrl: string): Promise<any | undefined> {
  const rpc = new JsonRpcProvider(rpcUrl);
  try {
    return await rpc.send("fhevm_relayer_metadata", []);
  } catch (_) {
    return undefined;
  } finally {
    rpc.destroy();
  }
}

type ResolveResult = { isMock: true; chainId: number; rpcUrl: string } | { isMock: false; chainId: number; rpcUrl?: string };

async function resolve(providerOrUrl: any, mockChains?: Record<number, string>): Promise<ResolveResult> {
  const chainId = await getChainId(providerOrUrl);
  const map = { 31337: "http://localhost:8545", ...(mockChains ?? {}) } as Record<number, string>;
  if (map[chainId]) {
    return { isMock: true, chainId, rpcUrl: map[chainId] };
  }
  return { isMock: false, chainId };
}

export async function createFhevmInstance(parameters: {
  provider: any;
  signal: AbortSignal;
  mockChains?: Record<number, string>;
  onStatusChange?: (s: "sdk-loading" | "sdk-loaded" | "sdk-initializing" | "sdk-initialized" | "creating") => void;
}): Promise<FhevmInstance> {
  const { provider: providerOrUrl, signal, mockChains, onStatusChange } = parameters;
  const notify = (s: any) => onStatusChange && onStatusChange(s);
  const throwIfAborted = () => { if (signal.aborted) throw new FhevmAbortError(); };

  const { isMock, rpcUrl, chainId } = await resolve(providerOrUrl, mockChains);

  if (isMock && rpcUrl) {
    const version = await getWeb3Client(rpcUrl);
    if (typeof version === "string" && version.toLowerCase().includes("hardhat")) {
      const metadata = await getFHEVMRelayerMetadata(rpcUrl);
      if (metadata && metadata.ACLAddress && metadata.InputVerifierAddress && metadata.KMSVerifierAddress) {
        notify("creating");
        const mod = await import("./mock/fhevmMock");
        const inst = await mod.fhevmMockCreateInstance({ rpcUrl, chainId, metadata });
        throwIfAborted();
        return inst;
      }
    }
  }

  // Relayer SDK path
  notify("sdk-loading");
  const loader = new RelayerSDKLoader({});
  await loader.load();
  throwIfAborted();
  notify("sdk-loaded");

  if (!isFhevmWindowType(window, console.log)) throw new Error("Relayer SDK not available");
  const rsdk = window.relayerSDK;
  notify("sdk-initializing");
  await rsdk.initSDK();
  throwIfAborted();
  notify("sdk-initialized");

  const acl = rsdk.SepoliaConfig.aclContractAddress;
  if (!(typeof acl === "string" && isAddress(acl))) throw new Error(`Invalid ACL address: ${acl}`);

  notify("creating");
  const instance = await rsdk.createInstance({ ...rsdk.SepoliaConfig, network: providerOrUrl });
  throwIfAborted();
  return instance;
}



