import { describe, expect, it, test, vi } from "vitest";

import { selectAvaEnvironment } from "./ava.ts";

const mockAva = {
	afterEach: vi.fn(),
	beforeEach: vi.fn(),
	failing: vi.fn(),
	meta: {
		file: "",
	},
	serial: vi.fn(),
};

describe(selectAvaEnvironment, () => {
	describe("isAva", () => {
		test.each([
			[undefined, undefined],
			[{}, undefined],
			[{ afterEach: vi.fn() }, undefined],
			[{ afterEach: vi.fn(), beforeEach: vi.fn() }, undefined],
			[
				{ afterEach: vi.fn(), beforeEach: vi.fn(), failing: vi.fn() },
				undefined,
			],
			[
				{ afterEach: vi.fn(), beforeEach: vi.fn(), failing: vi.fn(), meta: {} },
				undefined,
			],
			[
				{
					afterEach: vi.fn(),
					beforeEach: vi.fn(),
					failing: vi.fn(),
					meta: { file: "" },
				},
				undefined,
			],
			[mockAva, expect.any(Object)],
		])("when testFramework is %o, returns %o", (testFramework, expected) => {
			const actual = selectAvaEnvironment({
				console: {},
				testFramework,
			});

			expect(actual).toEqual(expected);
		});
	});

	it("passes beforeEach through to AVA", () => {
		const environment = selectAvaEnvironment({
			console: {},
			testFramework: mockAva,
		})!;

		expect(environment.beforeEach).toBe(mockAva.beforeEach);
	});

	it("calls the afterEach callback without AVA's test context", () => {
		const environment = selectAvaEnvironment({
			console: {},
			testFramework: mockAva,
		})!;
		const callback = vi.fn();

		environment.afterEach(callback);
		mockAva.afterEach.mock.calls[0][0]({ title: "AVA test context" });

		expect(callback.mock.calls).toEqual([[]]);
	});
});
