#!/usr/bin/env node
// Tests the packages, and publishes the versions that the registry does not have.
//
//   node scripts/packages.mjs check      tests every package against the others in this repository
//   node scripts/packages.mjs publish    publishes new versions, without running any of their code
//
// It needs `den` and `lynxc`: set DEN and LYNXC to their paths, or have them on PATH.
import { spawnSync } from "node:child_process";
import { appendFileSync, cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, dirname, join, resolve } from "node:path";

const root = resolve(import.meta.dirname, ".."), den = process.env.DEN ?? "den", lynxc = process.env.LYNXC ?? "lynxc";
const REGISTRY = process.env.LYNX_REGISTRY || "https://den.lynxlang.dev/registry";
const [mode = "check"] = process.argv.slice(2);
if (!["check", "publish"].includes(mode)) { console.error("Use: packages.mjs check|publish"); process.exit(2); }

const problems = [];
const problem = (name, text) => { problems.push(`${name}: ${text}`); console.log(process.env.GITHUB_ACTIONS ? `::error title=${name}::${text.replaceAll("\n", "%0A")}` : `  ${text}`); };

/** What this script needs from a lynx.yaml; Den checks the rest. */
function read(name) {
  const yaml = readFileSync(join(root, name, "lynx.yaml"), "utf8"), field = key => yaml.match(new RegExp(`^  ${key}: (.+)$`, "m"))?.[1];
  const dependencies = [...yaml.matchAll(/^  - Name: (\S+)\n    Version: (\S+)$/gm)].map(m => ({ name: m[1], version: m[2] }));
  if (field("Name") !== name) problem(name, `lynx.yaml says ${field("Name")}, but the folder is called ${name}`);
  for (const file of ["README.md", "src/main.lynx", `src/${name}_test.lynx`]) if (!existsSync(join(root, name, file))) problem(name, `${file} is missing`);
  return { name, version: field("Version"), dependencies };
}
/** Packages after the ones they depend on. */
function ordered(packages) {
  const byName = new Map(packages.map(p => [p.name, p])), done = [], state = new Map();
  const visit = p => {
    if (state.get(p.name) === "done") return;
    if (state.get(p.name) === "open") throw new Error(`${p.name} depends on itself through other packages`);
    state.set(p.name, "open");
    for (const d of p.dependencies) { const own = byName.get(d.name); if (own) visit(own); }
    state.set(p.name, "done"); done.push(p);
  };
  packages.forEach(visit);
  return done;
}
/** Runs the program in a README, and compares what it prints with what the README says. */
function example(p, packages, env) {
  const readme = readFileSync(join(root, p.name, "README.md"), "utf8").replaceAll("\r\n", "\n");
  const code = readme.match(/```java\n([\s\S]*?)\n```/)?.[1], expected = readme.match(/```text\n([\s\S]*?)\n```/)?.[1];
  if (!code || expected === undefined) return problem(p.name, "README.md needs a ```java program and a ```text block with what it prints"), false;
  const app = join(work, "example", p.name), used = new Set([...code.matchAll(/ from "([a-z][\w-]*)";/g)].map(m => m[1]));
  mkdirSync(join(app, "src"), { recursive: true });
  writeFileSync(join(app, "src", "main.lynx"), code + "\n");
  writeFileSync(join(app, "lynx.yaml"), `Project:\n  Name: example\n  Version: 1.0.0\nDependencies:\n${[...used].map(n => `  - Name: ${n}\n    Version: ${packages.find(o => o.name === n)?.version}\n`).join("")}`);
  const built = run(den, ["build"], app, env);
  if (!built.ok) return problem(p.name, `the program in README.md does not compile\n${built.text}`), false;
  const printed = run(join(app, "build", process.platform === "win32" ? "example.exe" : "example"), [], app, env).text.replaceAll("\r\n", "\n");
  if (printed !== expected) return problem(p.name, `README.md says that its program prints\n${expected}\nbut it prints\n${printed}`), false;
  return true;
}
const work = mkdtempSync(join(tmpdir(), "lynx-packages-")), local = join(work, "registry");
mkdirSync(local);
const clean = { ...process.env, LYNX_HOME: join(work, "home") };
if (process.env.LYNXC) { const path = Object.keys(clean).find(k => k.toUpperCase() === "PATH") ?? "PATH"; clean[path] = dirname(resolve(lynxc)) + delimiter + clean[path]; }
delete clean.LYNX_REGISTRY_TOKEN; // the packages' own code runs in the tests
function run(command, args, cwd, env) {
  const result = spawnSync(command, args, { cwd, env, encoding: "utf8" });
  if (result.error) throw new Error(`cannot run ${command}: ${result.error.message}`);
  return { ok: result.status === 0, text: (result.stdout + result.stderr).trim() };
}

try {
  const names = readdirSync(root, { withFileTypes: true }).filter(d => d.isDirectory() && existsSync(join(root, d.name, "lynx.yaml"))).map(d => d.name);
  const packages = ordered(names.map(read));
  const env = { ...clean, LYNX_REGISTRY: `file://${local.replaceAll("\\", "/")}` };
  if (mode === "check") {
    const format = run(lynxc, ["fmt", "--check", ...names.map(n => join(root, n))], root, clean);
    if (!format.ok) problem("format", `run lynxc fmt\n${format.text}`);
  }
  for (const p of packages) {
    // Packed from the untouched folder, then tested in a copy: testing writes files
    const packed = run(den, ["publish"], join(root, p.name), env);
    if (!packed.ok) { problem(p.name, packed.text); continue; }
    p.sha256 = JSON.parse(readFileSync(join(local, p.name, "index.json"), "utf8")).versions[0].sha256;
    if (mode === "publish") continue;
    const copy = join(work, "test", p.name);
    cpSync(join(root, p.name), copy, { recursive: true });
    // `den test` runs the tests of the entry module and what it imports
    appendFileSync(join(copy, "lynx.yaml"), `\nSource:\n  Entry: src/${p.name}_test.lynx\n`);
    const tested = run(den, ["test"], copy, env);
    if (!tested.ok || !/, 0 failed/.test(tested.text)) problem(p.name, tested.text);
    else if (example(p, packages, env)) console.log(`${p.name} ${p.version}: ${tested.text.split("\n").at(-1)}, and its README is right`);
  }
  // Published versions never change, so a change needs a new version
  for (const p of packages) {
    if (!p.sha256) continue;
    const answer = await fetch(`${REGISTRY}/${p.name}/index.json`, { signal: AbortSignal.timeout(20_000) });
    if (!answer.ok && answer.status !== 404) throw new Error(`the registry answered ${answer.status} for ${p.name}`);
    const published = answer.ok ? (await answer.json()).versions.find(v => v.version === p.version) : undefined;
    p.isNew = !published;
    if (published && published.sha256 !== p.sha256) problem(p.name, `the files changed, but ${p.version} is already published; raise Version in lynx.yaml`);
  }
  const waiting = packages.filter(p => p.isNew);
  if (problems.length) { console.error(`\n${problems.length} ${problems.length === 1 ? "problem" : "problems"}; nothing was published.`); process.exitCode = 1; }
  else if (mode === "check") console.log(waiting.length ? `\nNew: ${waiting.map(p => `${p.name} ${p.version}`).join(", ")}` : "\nEverything is published.");
  else for (const p of waiting) {
    const result = run(den, ["publish"], join(root, p.name), { ...process.env, LYNX_REGISTRY: REGISTRY });
    console.log(result.text);
    if (!result.ok) { process.exitCode = 1; break; } // later packages may depend on this one
  }
} finally { rmSync(work, { recursive: true, force: true }); }
