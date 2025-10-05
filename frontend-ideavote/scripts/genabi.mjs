#!/usr/bin/env node
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, "../../");

const hardhatDeployDir = path.join(root, "ideavote-hardhat-template", "deployments");
const outdir = path.resolve(__dirname, "../abi");
const CONTRACT_NAME = "IdeaVoteRegistry";

if (!fs.existsSync(outdir)) fs.mkdirSync(outdir, { recursive: true });

function readDeployment(chainName, contractName, optional) {
  const chainDir = path.join(hardhatDeployDir, chainName);
  if (!fs.existsSync(chainDir)) {
    if (!optional) {
      console.error(`Missing deployments for ${chainName}. Please deploy first.`);
      process.exit(1);
    }
    return undefined;
  }
  const filePath = path.join(chainDir, `${contractName}.json`);
  if (!fs.existsSync(filePath)) {
    if (!optional) {
      console.error(`Missing ${filePath}. Please deploy first.`);
      process.exit(1);
    }
    return undefined;
  }
  const json = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  return json;
}

const deploySepolia = readDeployment("sepolia", CONTRACT_NAME, true);
const deployLocalhost = readDeployment("localhost", CONTRACT_NAME, true);

const abiSource = deploySepolia ?? deployLocalhost;
if (!abiSource) {
  console.error("No deployments found. Please deploy to sepolia or localhost first.");
  process.exit(1);
}

const addresses = {
  "11155111": {
    address: deploySepolia?.address ?? "0x0000000000000000000000000000000000000000",
    chainId: 11155111,
    chainName: "sepolia",
  },
  "31337": {
    address: deployLocalhost?.address ?? "0x0000000000000000000000000000000000000000",
    chainId: 31337,
    chainName: "hardhat",
  },
};

const abiTs = `
export const ${CONTRACT_NAME}ABI = ${JSON.stringify({ abi: abiSource.abi }, null, 2)} as const;
`;
const addrTs = `
export const ${CONTRACT_NAME}Addresses = ${JSON.stringify(addresses, null, 2)} as const;
`;

fs.writeFileSync(path.join(outdir, `${CONTRACT_NAME}ABI.ts`), abiTs);
fs.writeFileSync(path.join(outdir, `${CONTRACT_NAME}Addresses.ts`), addrTs);
console.log("Generated ABI and addresses for", CONTRACT_NAME);


