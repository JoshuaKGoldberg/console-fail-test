import { describe, expect, it, vi } from "vitest";

import { selectTestFramework } from "./selectTestFramework.ts";

vi.mock("./jasmine.ts", () => ({
	selectJasmineEnvironment: () => undefined,
}));

vi.mock("./vitest.ts", () => ({
	selectVitestEnvironment: () => undefined,
}));

const mockSelectJestEnvironment = vi.fn();

vi.mock("./jest.ts", () => ({
	get selectJestEnvironment() {
		return () => mockSelectJestEnvironment();
	},
}));

const mockSelectNodeTestEnvironment = vi.fn();

vi.mock("./nodeTest.ts", () => ({
	get selectNodeTestEnvironment() {
		return () => mockSelectNodeTestEnvironment();
	},
}));

const mockSelectQUnitEnvironment = vi.fn();

vi.mock("./qunit.ts", () => ({
	get selectQUnitEnvironment() {
		return () => mockSelectQUnitEnvironment();
	},
}));

describe(selectTestFramework, () => {
	it("throws an error when given testFramework name that does not exist", () => {
		expect(() =>
			selectTestFramework({
				console: {},
				testFramework: "unknown",
			}),
		).toThrowErrorMatchingInlineSnapshot(
			`[Error: Requested test framework 'unknown' not known by name in console-fail-test.]`,
		);
	});

	it("throws an error when given a testFramework name for an inactive environment", () => {
		mockSelectJestEnvironment.mockReturnValueOnce(undefined);

		expect(() =>
			selectTestFramework({
				console: {},
				testFramework: "jest",
			}),
		).toThrowErrorMatchingInlineSnapshot(
			`[Error: Requested test framework 'jest' does not seem to be active.]`,
		);
	});

	it("returns an environment when given a testFramework name for an active framework", () => {
		const jest = { isJest: true };
		mockSelectJestEnvironment.mockReturnValueOnce(jest);

		const actual = selectTestFramework({
			console: {},
			testFramework: "jest",
		});

		expect(actual).toBe(jest);
	});

	it("returns an environment when given the node:test name for an active framework", () => {
		const nodeTest = { isNodeTest: true };
		mockSelectNodeTestEnvironment.mockReturnValueOnce(nodeTest);

		const actual = selectTestFramework({
			console: {},
			testFramework: "node:test",
		});

		expect(actual).toBe(nodeTest);
	});

	it("returns an environment when given the qunit name for an active framework", () => {
		const qunit = { isQUnit: true };
		mockSelectQUnitEnvironment.mockReturnValueOnce(qunit);

		const actual = selectTestFramework({
			console: {},
			testFramework: "qunit",
		});

		expect(actual).toBe(qunit);
	});

	it("returns an environment when an active framework is inferred", () => {
		const jest = { isJest: true };
		mockSelectJestEnvironment.mockReturnValueOnce(jest);

		const actual = selectTestFramework({
			console: {},
		});

		expect(actual).toBe(jest);
	});

	it("throws an error when no active framework is inferred", () => {
		expect(() =>
			selectTestFramework({ console: {} }),
		).toThrowErrorMatchingInlineSnapshot(
			`[Error: Could not auto-detect test environment; consider passing it directly to cft.]`,
		);
	});
});
