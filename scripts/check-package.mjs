import { copyFileSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { tmpdir } from "node:os";
import ts from "typescript";

const npm = process.env.npm_execpath;
const cwd = mkdtempSync(join(tmpdir(), "code-style-consumer-"));
try {
    // Keep npm 10 from printing prepare output before the JSON even with --ignore-scripts.
    const pack = [npm, "pack", "--ignore-scripts", "--foreground-scripts=false", "--json", "--pack-destination", cwd];
    const [archive] = JSON.parse(execFileSync(process.execPath, pack, { encoding: "utf8" }));
    writeFileSync(join(cwd, "package.json"), JSON.stringify({ private: true, type: "module" }));
    const install = [
        npm,
        "install",
        "--ignore-scripts",
        "--prefer-offline",
        "--no-audit",
        "--no-fund",
        `typescript@${ts.version}`,
        `./${archive.filename}`
    ];
    execFileSync(process.execPath, install, { cwd, stdio: "inherit" });
    copyFileSync("scripts/test-rules.mjs", join(cwd, "test-rules.mjs"));
    execFileSync(process.execPath, ["test-rules.mjs"], { cwd, stdio: "inherit" });
} finally {
    rmSync(cwd, { force: true, recursive: true });
}
