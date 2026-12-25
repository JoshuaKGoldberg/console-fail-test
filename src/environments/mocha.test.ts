import { describe, expect, it, test, vi } from "vitest";

import { selectMochaEnvironment } from "./mocha.ts";

declare const suites: [
	{ afterEach: typeof mockAfterEach; beforeEach: typeof mockBeforeEach },
];

const mockAfterEach = function (name: string, fn: () => void) {
	suites[0].afterEach(name, fn);
};

const mockBeforeEach = function (name: string, fn: () => void) {
	suites[0].beforeEach(name, fn);
};

describe(selectMochaEnvironment, () => {
	describe("isMocha", () => {
		test.each([
			[undefined, undefined, undefined],
			[vi.fn(), vi.fn(), undefined],
			[vi.fn(), mockAfterEach, undefined],
			[mockAfterEach, mockBeforeEach, expect.any(Object)],
		])(
			"when afterEach is %o and beforeEach is %o, returns %o",
			(afterEach, beforeEach, expected) => {
				Object.defineProperties(globalThis, {
					afterEach: {
						value: afterEach,
						writable: true,
					},
					beforeEach: {
						value: beforeEach,
						writable: true,
					},
				});
				const actual = selectMochaEnvironment({
					console: {},
				});

				expect(actual).toEqual(expected);
			},
		);
	});

	describe("hooks", () => {
		const suite = { afterEach: vi.fn(), beforeEach: vi.fn() };

		const selectEnvironment = () => {
			Object.assign(globalThis, {
				afterEach: mockAfterEach,
				beforeEach: mockBeforeEach,
				suites: [suite],
			});

			return selectMochaEnvironment({ console: {} })!;
		};

		it("passes beforeEach through to Mocha", () => {
			expect(selectEnvironment().beforeEach).toBe(mockBeforeEach);
		});

		it("does not call the afterEach callback when the test did not pass", () => {
			const callback = vi.fn();

			selectEnvironment().afterEach(callback);
			suite.afterEach.mock.calls[0][0].call({
				currentTest: { state: "failed" },
			});

			expect(callback).not.toHaveBeenCalled();
		});

		it("reports a complaint with an indented message when the test passed", () => {
			const error = new Error("Oh no!\nabc\ndef");
			const test = { error: vi.fn() };

			selectEnvironment().afterEach((hooks) => {
				hooks!.reportComplaint!({ error, methodComplaints: [] });
			});
			suite.afterEach.mock.calls[0][0].call({
				currentTest: { state: "passed" },
				test,
			});

			expect(test.error).toHaveBeenCalledWith(error);
			expect(error.message).toBe("Oh no!\n     abc\n     def");
		});

		it.each([
			["no calls", "log", [], []],
			[
				"reporter-like calls to other methods",
				"warn",
				[["  ✓ test"]],
				[["  ✓ test"]],
			],
			["a last call that isn't a string", "log", [[123]], [[123]]],
			["a last call that isn't indented", "log", [["abc"]], [["abc"]]],
			[
				"a last call from the reporter",
				"log",
				[["  abc"], ["  ✓ test"]],
				[["  abc"]],
			],
		])("maps spy calls with %s", (_, methodName, methodCalls, expected) => {
			const actual = selectEnvironment().mapSpyCalls!({
				methodCalls,
				methodName,
			});

			expect(actual).toEqual(expected);
		});
	});
});
