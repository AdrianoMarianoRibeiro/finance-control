import { readFileSync } from "node:fs";
import { join } from "node:path";

type PackageJson = {
  name: string;
  version: string;
};

let cached: PackageJson | null = null;

function loadPackageJson(): PackageJson {
  if (cached) return cached;

  const pkgPath = join(process.cwd(), "package.json");
  const pkg = JSON.parse(readFileSync(pkgPath, "utf8")) as PackageJson;
  cached = pkg;
  return pkg;
}

export function getAppVersion(): string {
  return loadPackageJson().version;
}

export function getAppName(): string {
  return "Finance Control";
}

/** "1.0.0" → "V1.0.0" */
export function formatVersionLabel(version: string): string {
  const trimmed = version.trim();
  if (/^v/i.test(trimmed)) {
    return `V${trimmed.slice(1)}`;
  }
  return `V${trimmed}`;
}
