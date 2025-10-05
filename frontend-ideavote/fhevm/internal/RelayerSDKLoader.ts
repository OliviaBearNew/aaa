export type TraceType = (...args: any[]) => void;

declare global {
  interface Window {
    relayerSDK: any;
  }
}

export function isFhevmRelayerSDKType(v: any, trace?: TraceType): v is any {
  const ok = v && typeof v === "object" && "initSDK" in v && "createInstance" in v && "SepoliaConfig" in v;
  if (!ok && trace) trace("[RelayerSDKLoader] invalid window.relayerSDK", v);
  return ok;
}

export function isFhevmWindowType(w: any, trace?: TraceType): w is Window & { relayerSDK: any } {
  const ok = typeof window !== "undefined" && "relayerSDK" in window && isFhevmRelayerSDKType(window.relayerSDK, trace);
  if (!ok && trace) trace("[RelayerSDKLoader] isFhevmWindowType=false");
  return ok;
}

const SDK_CDN_URL = "https://cdn.zama.ai/relayer-sdk-js/0.2.0/relayer-sdk-js.umd.cjs";

export class RelayerSDKLoader {
  private _trace?: TraceType;
  constructor(options: { trace?: TraceType }) {
    this._trace = options.trace;
  }

  public isLoaded() {
    if (typeof window === "undefined") {
      return false;
    }
    return isFhevmWindowType(window, this._trace);
  }

  public load(): Promise<void> {
    if (typeof window === "undefined") {
      return Promise.reject(new Error("RelayerSDKLoader: browser only"));
    }
    if (this.isLoaded()) return Promise.resolve();

    return new Promise((resolve, reject) => {
      const existingScript = document.querySelector(`script[src="${SDK_CDN_URL}"]`);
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
      script.onload = () => {
        if (!isFhevmWindowType(window, this._trace)) {
          reject(new Error("RelayerSDKLoader: SDK loaded but object invalid"));
          return;
        }
        resolve();
      };
      script.onerror = () => reject(new Error(`RelayerSDKLoader: Failed to load SDK from ${SDK_CDN_URL}`));
      document.head.appendChild(script);
    });
  }
}



