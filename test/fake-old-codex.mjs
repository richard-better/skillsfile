#!/usr/bin/env node
// A Codex release from before `exec --output-last-message` existed.
const [command, flag] = process.argv.slice(2);
if (command === "--version") console.log("codex-cli 0.1.0");
else if (command === "exec" && flag === "--help")
	console.log("      --ephemeral\n  -m, --model <MODEL>");
else {
	console.error("error: unexpected argument");
	process.exit(1);
}
