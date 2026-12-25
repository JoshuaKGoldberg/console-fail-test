import { describe, expect, it, test, vi } from "vitest";

import { selectLabEnvironment } from "./lab.ts";

const mockLabFramework = {
	_current: { tests: [] },
	afterEach: vi.fn(),
	beforeEach: vi.fn(),
	experiment: vi.fn(),
};

describe(selectLabEnvironment, () => {
	describe("isLab", () => {
		test.each([
			[undefined, undefined],
			[{}, undefined],
			[{ afterEach: vi.fn() }, undefined],
			[{ afterEach: vi.fn(), beforeEach: vi.fn() }, undefined],
			[
				{ afterEach: vi.fn(), beforeEach: vi.fn(), experiment: vi.fn() },
				undefined,
			],
			[
				{
					_current: {},
					afterEach: vi.fn(),
					beforeEach: vi.fn(),
					experiment: vi.fn(),
				},
				undefined,
			],
			[mockLabFramework, expect.any(Object)],
		])("when testFramework is %s, returns %s", (testFramework, expected) => {
			const actual = selectLabEnvironment({
				console: {},
				testFramework,
			});

			expect(actual).toEqual(expected);
		});
	});

	it("passes beforeEach through to lab", () => {
		const environment = selectLabEnvironment({
			console: {},
			testFramework: mockLabFramework,
		})!;

		expect(environment.beforeEach).toBe(mockLabFramework.beforeEach);
	});

	it("throws a complaint's error in lab's afterEach", () => {
		const environment = selectLabEnvironment({
			console: {},
			testFramework: mockLabFramework,
		})!;
		const error = new Error("Oh no!");

		environment.afterEach((hooks) => {
			hooks!.reportComplaint!({ error, methodComplaints: [] });
		});

		expect(() => {
			mockLabFramework.afterEach.mock.calls[0][0]();
		}).toThrow(error);
	});
});
