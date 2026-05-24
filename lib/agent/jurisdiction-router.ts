import { access } from "node:fs/promises";
import path from "node:path";
import { getMatterConfig } from "@/lib/matters";
import type { MatterId } from "@/types";

async function exists(filePath: string) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

export async function resolveKBPath(args: { matterId: MatterId; jurisdiction: string }) {
  const matter = getMatterConfig(args.matterId);
  if (!matter) {
    return { supported: false, filePath: "" };
  }

  const root = process.cwd();
  if (matter.jurisdictionType === "federal") {
    const filePath = path.join(root, "knowledge-base", "federal", `${args.matterId}.json`);
    return { supported: await exists(filePath), filePath, jurisdiction: "federal" };
  }

  if (!args.jurisdiction) {
    return { supported: false, filePath: "" };
  }

  const statePath = path.join(root, "knowledge-base", "state", args.matterId, `${args.jurisdiction.toUpperCase()}.json`);
  if (await exists(statePath)) {
    return { supported: true, filePath: statePath, jurisdiction: args.jurisdiction.toUpperCase() };
  }

  const placeholderPath = path.join(root, "knowledge-base", "state", args.matterId, "placeholder.json");
  return { supported: await exists(placeholderPath), filePath: placeholderPath, jurisdiction: args.jurisdiction.toUpperCase() };
}
