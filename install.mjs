// Installs your own skills (skills/) and the ones listed in sources.txt
// for every agent below. Run again to update.
import { execSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";

const agents = "claude-code codex cursor antigravity";
const root = import.meta.dirname;
const failed = [];

function add(source, skills) {
  console.log(`\n> ${source}`);
  try {
    execSync(
      `npx -y skills add ${source} -g --skill ${skills} -a ${agents} --copy -y`,
      { cwd: root, stdio: "inherit" },
    );
  } catch {
    failed.push(source);
  }
}

const hasOwnSkills = readdirSync(`${root}/skills`).some((name) =>
  existsSync(`${root}/skills/${name}/SKILL.md`),
);
if (hasOwnSkills) add("./skills", '"*"');

for (const line of readFileSync(`${root}/sources.txt`, "utf8").split(/\r?\n/)) {
  const [source, ...skills] = line.trim().split(/\s+/);
  if (source && !source.startsWith("#")) add(source, skills.join(" ") || '"*"');
}

if (failed.length) {
  console.error(`\nFailed: ${failed.join(", ")}`);
  process.exit(1);
}
