// The editing behavior shared by the fake agents. Applies `replace "A" with "B"` and
// `link "name" to "path"` instructions from a rewrite prompt in the working directory and
// returns the agent's final message: `FAILED: ...` for an instruction saying `fail`, else `DONE`.
import {
	readdirSync,
	readFileSync,
	statSync,
	symlinkSync,
	writeFileSync,
} from "node:fs";
import { join } from "node:path";

function files(dir) {
	return readdirSync(dir).flatMap((name) => {
		const path = join(dir, name);
		return statSync(path).isDirectory() ? files(path) : [path];
	});
}

export function applyInstructions(prompt) {
	const instructions = prompt
		.slice(prompt.indexOf("Instructions:"))
		.split("\n")
		.map((line) => /^\d+\. (.*)$/.exec(line)?.[1])
		.filter(Boolean);
	for (const instruction of instructions) {
		if (instruction === "fail") {
			return "I cannot do that.\nFAILED: asked to fail";
		}
		const link = /^link "(.*)" to "(.*)"$/.exec(instruction);
		if (link) symlinkSync(link[2], join(process.cwd(), link[1]));
		const replace = /^replace "(.*)" with "(.*)"$/.exec(instruction);
		if (!replace) continue;
		for (const file of files(process.cwd())) {
			const text = readFileSync(file, "utf8");
			if (text.includes(replace[1]))
				writeFileSync(file, text.replaceAll(replace[1], replace[2]));
		}
	}
	return "Edited the files.\nDONE";
}
