import { describe, expect, it, TestRunner, vi } from "vitest";

import { createConsoleChecker } from "./checker.ts";
import { setDefaults } from "./defaults.ts";
import { enterTestConsole } from "./testConsoles.ts";

describe(enterTestConsole, () => {
	it.runIf(TestRunner.tracksConcurrentTask())(
		"allows a concurrent test when Vitest tracks the current test",
		({ task }) => {
			const testConsole = enterTestConsole({ ...task, concurrent: true });

			expect(testConsole.console).not.toBe(console);

			testConsole.release();
		},
	);

	it("throws for a concurrent test when Vitest does not track the current test", () => {
		vi.spyOn(TestRunner, "tracksConcurrentTask").mockReturnValueOnce(false);

		expect(() => enterTestConsole({ concurrent: true })).toThrow(
			"console-fail-test can only check concurrent tests in Vitest 5.2 or later on Node.js 24 or later, outside browser mode.",
		);
	});
});

describe(createConsoleChecker, () => {
	it("reports no complaint when stopped for a test it did not start", () => {
		const checker = createConsoleChecker(setDefaults());

		expect(checker.stop()).toBeUndefined();
	});
});
