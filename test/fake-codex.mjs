#!/usr/bin/env node
// Stands in for `codex exec` in tests: reads the prompt from stdin, applies its instructions
// (see fake-edits.mjs), writes the final message to --output-last-message, and logs each call
// with the prompt to $FAKE_CODEX_LOG.
import { appendFileSync, readFileSync, writeFileSync } from "node:fs";
import { applyInstructions } from "./fake-edits.mjs";

const args = process.argv.slice(2);
if (args[0] === "--version") {
	console.log("codex-cli 9.9.9");
	process.exit(0);
}
if (args[0] === "exec" && args[1] === "--help") {
	console.log(
		"      --ephemeral\n      --ignore-user-config\n  -o, --output-last-message <FILE>",
	);
	process.exit(0);
}
const prompt = readFileSync(0, "utf8");
if (process.env.FAKE_CODEX_LOG) {
	appendFileSync(
		process.env.FAKE_CODEX_LOG,
		`${JSON.stringify({ cwd: process.cwd(), args, prompt })}\n`,
	);
}
const message = applyInstructions(prompt);
writeFileSync(args[args.indexOf("--output-last-message") + 1], message);
// Codex also prints progress and the answer on stdout; skillsfile must not rely on it.
console.log("progress noise");
