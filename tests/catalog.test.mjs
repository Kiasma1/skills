import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { loadCatalog } from "../extensions/kiasma-skills-core.js";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const catalogPath = join(root, "catalog.json");

test("catalog is valid, unique, and contains only the 75 active installable skills", async () => {
	const catalog = await loadCatalog(catalogPath);
	assert.equal(catalog.skills.length, 75);
	assert.equal(new Set(catalog.skills.map((skill) => skill.name)).size, 75);
	assert.ok(catalog.skills.every((skill) => skill.enabled));

	const names = new Set(catalog.skills.map((skill) => skill.name));
	for (const excluded of ["dataviz", "brainstorming", "writing-plans", "codegraph", "caveman", "ponytail"]) {
		assert.equal(names.has(excluded), false, `${excluded} must not be in the default install set`);
	}
});

test("catalog contains the self-hosted and path-specific skill sources", async () => {
	const catalog = await loadCatalog(catalogPath);
	const byName = new Map(catalog.skills.map((skill) => [skill.name, skill]));
	assert.deepEqual(
		{
			source: byName.get("distill-information")?.source,
			path: byName.get("distill-information")?.path,
		},
		{
			source: "Kiasma1/skills",
			path: "skills/distill-information/SKILL.md",
		},
	);
	assert.deepEqual(
		{
			source: byName.get("choose-products-rationally")?.source,
			path: byName.get("choose-products-rationally")?.path,
		},
		{
			source: "Kiasma1/skills",
			path: "skills/choose-products-rationally/SKILL.md",
		},
	);
	const localSkill = await readFile(join(root, byName.get("choose-products-rationally").path), "utf8");
	assert.match(localSkill, /^---\r?\nname: choose-products-rationally\r?$/m);
	assert.deepEqual(
		{
			source: byName.get("youtube-bilibili-bilingual")?.source,
			path: byName.get("youtube-bilibili-bilingual")?.path,
		},
		{
			source: "Kiasma1/skills",
			path: "skills/youtube-bilibili-bilingual/SKILL.md",
		},
	);
	const youtubeSkill = await readFile(join(root, byName.get("youtube-bilibili-bilingual").path), "utf8");
	assert.match(youtubeSkill, /^---\r?\nname: youtube-bilibili-bilingual\r?$/m);
	assert.deepEqual(
		{
			source: byName.get("novel-characters")?.source,
			path: byName.get("novel-characters")?.path,
		},
		{
			source: "Kiasma1/skills",
			path: "skills/novel-characters/SKILL.md",
		},
	);
	const novelCharactersSkill = await readFile(join(root, byName.get("novel-characters").path), "utf8");
	assert.match(novelCharactersSkill, /^---\r?\nname: novel-characters\r?$/m);
	assert.deepEqual(
		{
			source: byName.get("novel-outline")?.source,
			path: byName.get("novel-outline")?.path,
		},
		{
			source: "Kiasma1/skills",
			path: "skills/novel-outline/SKILL.md",
		},
	);
	const novelOutlineSkill = await readFile(join(root, byName.get("novel-outline").path), "utf8");
	assert.match(novelOutlineSkill, /^---\r?\nname: novel-outline\r?$/m);
	assert.deepEqual(
		{
			source: byName.get("leader")?.source,
			path: byName.get("leader")?.path,
		},
		{
			source: "KKKKhazix/khazix-skills",
			path: "leader/SKILL.md",
		},
	);
	assert.equal(
		byName.get("liquid-glass-design")?.installSource,
		"https://github.com/affaan-m/ECC/tree/main/docs/zh-CN/skills/liquid-glass-design",
	);
	assert.deepEqual(
		{
			source: byName.get("minimal-diff")?.source,
			path: byName.get("minimal-diff")?.path,
			installSource: byName.get("minimal-diff")?.installSource,
		},
		{
			source: "dhruvinrsoni/agentskills-garden",
			path: "skills/100-engineering/25-pragmatism/minimal-diff/SKILL.md",
			installSource:
				"https://github.com/dhruvinrsoni/agentskills-garden/tree/main/skills/100-engineering/25-pragmatism/minimal-diff",
		},
	);
	assert.deepEqual(
		{
			source: byName.get("research")?.source,
			path: byName.get("research")?.path,
		},
		{
			source: "mattpocock/skills",
			path: "skills/engineering/research/SKILL.md",
		},
	);
	assert.deepEqual(
		{
			source: byName.get("system-logic-architect")?.source,
			path: byName.get("system-logic-architect")?.path,
		},
		{
			source: "Kiasma1/skills",
			path: "skills/system-logic-architect/SKILL.md",
		},
	);
	const systemSkillText = await readFile(join(root, byName.get("system-logic-architect").path), "utf8");
	assert.match(systemSkillText, /^name:\s*system-logic-architect$/m);
});

test("package manifest exposes only the intended Pi extension", async () => {
	const packageJson = JSON.parse(await readFile(join(root, "package.json"), "utf8"));
	assert.ok(packageJson.keywords.includes("pi-package"));
	assert.deepEqual(packageJson.pi, { extensions: ["extensions/kiasma-skills.ts"] });
	assert.equal(packageJson.peerDependencies["@earendil-works/pi-coding-agent"], "*");
	assert.equal(packageJson.peerDependencies.typebox, "*");
});
