#!/usr/bin/env node
// site-kit CLI (no dependencies).
//   node scripts/kit.mjs list
//   node scripts/kit.mjs new <dir> [--theme starter|paramour] [--preset landing] [--name "Brand"] [--no-install]
//   node scripts/kit.mjs add <component...> [--dir .] [--force] [--no-install]
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const at = (...p) => path.join(root, ...p);
const registry = JSON.parse(fs.readFileSync(at("components/registry.json"), "utf8"));

const BOOL = new Set(["no-install", "force"]);
const [cmd, ...rest] = process.argv.slice(2);
const flags = {};
const pos = [];
for (let i = 0; i < rest.length; i++) {
  const a = rest[i];
  if (!a.startsWith("--")) pos.push(a);
  else if (BOOL.has(a.slice(2))) flags[a.slice(2)] = true;
  else flags[a.slice(2)] = rest[++i];
}

const die = (msg) => {
  console.error(`error: ${msg}`);
  process.exit(1);
};
const ls = (dir) => fs.readdirSync(at(dir), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
const copy = (from, to) => {
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.cpSync(from, to, { recursive: true });
};
const replaceIn = (file, map) => {
  let s = fs.readFileSync(file, "utf8");
  for (const [k, v] of Object.entries(map)) s = s.replaceAll(k, v);
  fs.writeFileSync(file, s);
};

// Component names plus everything they `need`, dependencies first.
function resolve(names, seen = new Set()) {
  for (const n of names) {
    if (!registry[n]) die(`unknown component "${n}". Run: node scripts/kit.mjs list`);
    if (seen.has(n)) continue;
    resolve(registry[n].needs, seen);
    seen.add(n);
  }
  return [...seen];
}

// Copy component files into <dir>/src/components and merge their npm deps. Returns true if package.json changed.
function install(names, dir, force) {
  const pkgFile = path.join(dir, "package.json");
  const pkg = JSON.parse(fs.readFileSync(pkgFile, "utf8"));
  let changed = false;
  for (const n of resolve(names)) {
    const dst = path.join(dir, "src/components", `${n}.tsx`);
    if (fs.existsSync(dst) && !force) console.log(`  skip  ${n} (exists, use --force to overwrite)`);
    else {
      copy(at("components", `${n}.tsx`), dst);
      console.log(`  add   ${n}`);
    }
    for (const [dep, ver] of Object.entries(registry[n].deps)) {
      if (!pkg.dependencies[dep]) {
        pkg.dependencies[dep] = ver;
        changed = true;
        console.log(`  dep   ${dep}@${ver}`);
      }
    }
  }
  if (changed) fs.writeFileSync(pkgFile, JSON.stringify(pkg, null, 2) + "\n");
  return changed;
}

const npmInstall = (dir) => execSync("npm install", { cwd: dir, stdio: "inherit" });

if (cmd === "list") {
  console.log("Components:");
  for (const [n, c] of Object.entries(registry)) console.log(`  ${n.padEnd(20)} ${c.description}`);
  console.log(`\nThemes:  ${ls("themes").join(", ")}\nPresets: ${ls("presets").join(", ")}`);
} else if (cmd === "new") {
  if (!pos[0]) die("usage: new <dir> [--theme t] [--preset p] [--name Brand]");
  const target = path.resolve(pos[0]);
  if (fs.existsSync(target) && fs.readdirSync(target).length) die(`${target} is not empty`);
  const theme = flags.theme ?? "starter";
  if (!ls("themes").includes(theme)) die(`unknown theme "${theme}" (have: ${ls("themes").join(", ")})`);
  if (flags.preset && !ls("presets").includes(flags.preset)) die(`unknown preset "${flags.preset}"`);

  const base = path.basename(target);
  const slug = base.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const name = flags.name ?? base.replace(/[-_]+/g, " ").toUpperCase();

  copy(at("template"), target);
  copy(at("themes", theme, "theme.css"), path.join(target, "src/theme.css"));
  copy(at("themes", theme, "logo.tsx"), path.join(target, "src/components/logo.tsx"));
  copy(at("themes", theme, "site.ts"), path.join(target, "src/config/site.ts"));
  copy(at("themes", theme, "favicon.svg"), path.join(target, "public/favicon.svg"));
  for (const s of ["deploy-swa", "video-prep", "ai-assets"]) copy(at(".claude/skills", s), path.join(target, ".claude/skills", s));

  const tokens = { __NAME__: name, __SLUG__: slug };
  for (const f of ["package.json", "index.html", "src/config/site.ts"]) replaceIn(path.join(target, f), tokens);

  let comps = ["header-footer"];
  if (flags.preset) {
    const preset = JSON.parse(fs.readFileSync(at("presets", flags.preset, "preset.json"), "utf8"));
    comps = preset.components;
    for (const [from, to] of preset.assets ?? []) copy(at(from), path.join(target, to));
    copy(at("presets", flags.preset, "App.tsx"), path.join(target, "src/App.tsx"));
  }
  console.log(`Creating "${name}" in ${target} (theme: ${theme}${flags.preset ? `, preset: ${flags.preset}` : ""})`);
  install(comps, target, true);
  try {
    execSync("git init -b main", { cwd: target, stdio: "ignore" });
  } catch {
    console.log("  (git init skipped)");
  }
  if (!flags["no-install"]) npmInstall(target);
  console.log(`\nDone. Next:\n  cd ${pos[0]}\n  npm run dev\n  (host it with the deploy-swa skill)`);
} else if (cmd === "add") {
  if (!pos.length) die("usage: add <component...> [--dir .]");
  const dir = path.resolve(flags.dir ?? ".");
  if (!fs.existsSync(path.join(dir, "package.json"))) die(`no package.json in ${dir}`);
  const changed = install(pos, dir, !!flags.force);
  if (changed && !flags["no-install"]) npmInstall(dir);
} else {
  console.log("usage: kit.mjs list | new <dir> [--theme t] [--preset p] [--name N] | add <component...> [--dir d]");
}
