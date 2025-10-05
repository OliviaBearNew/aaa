#!/usr/bin/env node
import http from "http";

const url = "http://127.0.0.1:8545";
const payload = JSON.stringify({ jsonrpc: "2.0", id: 1, method: "eth_chainId", params: [] });

const req = http.request(url, { method: "POST", headers: { "Content-Type": "application/json" } }, (res) => {
  res.setEncoding("utf8");
  let data = "";
  res.on("data", (chunk) => (data += chunk));
  res.on("end", () => {
    try {
      const j = JSON.parse(data);
      if (j.result) {
        process.exit(0);
      }
      process.exit(1);
    } catch (_) {
      process.exit(1);
    }
  });
});
req.on("error", () => process.exit(1));
req.write(payload);
req.end();



