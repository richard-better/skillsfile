#!/usr/bin/env node
// Stands in for `claude -p` in tests: applies the instructions in the prompt (see
// fake-edits.mjs) and logs each call to $FAKE_CLAUDE_LOG.
import { appendFileSync } from "node:fs";
import { applyInstructions } from "./fake-edits.mjs";

const args = process.argv.slice(2);
if (args[0] === "--version") {
	console.log("9.9.9 (Claude Code)");
	process.exit(0);
}
if (args[0] === "--help") {
	console.log("  --restricted   Restricted mode");
	process.exit(0);
}
const prompt = args[args.indexOf("-p") + 1] ?? "";
if (process.env.FAKE_CLAUDE_LOG) {
	appendFileSync(
		process.env.FAKE_CLAUDE_LOG,
		`${JSON.stringify({ cwd: process.cwd(), args })}\n`,
	);
}
console.log(applyInstructions(prompt));
