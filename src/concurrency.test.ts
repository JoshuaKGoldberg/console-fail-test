import { execFile } from "node:child_process";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { afterAll, beforeAll, describe, expect, test } from "vitest";

const repoRoot = fileURLToPath(new URL("..", import.meta.url));
const vitestBin = path.join(repoRoot, "node_modules/vitest/vitest.mjs");
const tracksCurrentTest = Number(process.versions.node.split(".")[0]) >= 24;

let directory: string;

beforeAll(async () => {
	directory = await mkdtemp(path.join(repoRoot, ".concurrency-"));
	await writeFile(
		path.join(directory, "vitest.config.ts"),
		"export default {};",
	);
});

afterAll(async () => {
	await rm(directory, { force: true, recursive: true });
});

const runFixture = async (name: string, setup: string, body: string) => {
	const file = path.join(directory, `${name}.test.ts`);
	await writeFile(
		file,
		[
			`import { afterEach, describe, test as base, vi } from "vitest";`,
			`import { cft, extendTest } from ${JSON.stringify(path.join(repoRoot, "src/index.ts"))};`,
			`const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));`,
			setup,
			body,
		].join("\n"),
	);

	const outputFile = path.join(directory, `${name}.json`);
	await promisify(execFile)(
		process.execPath,
		[
			vitestBin,
			"run",
			file,
			"--root",
			directory,
			"--reporter",
			"json",
			"--outputFile",
			outputFile,
		],
		{ cwd: directory },
	).catch(() => undefined);

	const report = JSON.parse(await readFile(outputFile, "utf8")) as {
		testResults: {
			assertionResults: {
				failureMessages: string[];
				status: string;
				title: string;
			}[];
		}[];
	};

	return Object.fromEntries(
		report.testResults[0].assertionResults.map((assertion) => [
			assertion.title,
			{
				message: assertion.failureMessages.join("\n"),
				status: assertion.status,
			},
		]),
	);
};

const setups = {
	cft: `cft(); const test = base;`,
	"cft with clearMocks": `cft(); const test = base; afterEach(() => { vi.clearAllMocks(); });`,
	extendTest: `const test = extendTest(base);`,
	"extendTest with fallback spies": `const test = extendTest(base, { spyLibrary: "fallback" });`,
};

describe.runIf(tracksCurrentTest)("concurrent tests", () => {
	for (const [name, setup] of Object.entries(setups)) {
		test(`${name} attributes each call to the test that made it`, async () => {
			const results = await runFixture(
				name.replaceAll(" ", "-"),
				setup,
				`
describe.concurrent("concurrent", () => {
	test("late logger", async () => {
		await sleep(40);
		console.error("from late logger");
	});
	test("quiet", async () => {
		await sleep(10);
	});
	test("first overlapping logger", async () => {
		await sleep(5);
		console.log("first");
		await sleep(20);
	});
	test("second overlapping logger", async () => {
		await sleep(10);
		console.warn("second");
		await sleep(5);
	});
});`,
			);

			expect(results.quiet).toEqual({ message: "", status: "passed" });
			expect(results["late logger"].status).toBe("failed");
			expect(results["late logger"].message).toContain("from late logger");
			expect(results["first overlapping logger"].message).toContain("first");
			expect(results["first overlapping logger"].message).not.toContain(
				"second",
			);
			expect(results["second overlapping logger"].message).toContain("second");
			expect(results["second overlapping logger"].message).not.toContain(
				"first",
			);
		});
	}
});
