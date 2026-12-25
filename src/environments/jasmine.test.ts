import { describe, expect, it, test, vi } from "vitest";

import { selectJasmineEnvironment } from "./jasmine.ts";

const mockAfterEach = vi.fn();
const mockBeforeEach = vi.fn();
const mockJasmine = { Spec: {} };

describe(selectJasmineEnvironment, () => {
	describe("isJasmine", () => {
		test.each([
			[undefined, undefined, undefined, undefined],
			[vi.fn(), vi.fn(), undefined, undefined],
			[vi.fn(), mockAfterEach, undefined, undefined],
			[mockAfterEach, mockBeforeEach, {}, undefined],
			[mockAfterEach, mockBeforeEach, mockJasmine, expect.any(Object)],
		])(
			"when afterEach is %o, beforeEach is %o, and jasmine is %o, returns %o",
			(afterEach, beforeEach, jasmine, expected) => {
				Object.defineProperties(globalThis, {
					afterEach: {
						value: afterEach,
						writable: true,
					},
					beforeEach: {
						value: beforeEach,
						writable: true,
					},
					jasmine: {
						value: jasmine,
						writable: true,
					},
				});
				const actual = selectJasmineEnvironment({
					console: {},
				});

				expect(actual).toEqual(expected);
			},
		);
	});

	describe("hooks", () => {
		const selectEnvironment = () => {
			Object.assign(globalThis, {
				afterEach: mockAfterEach,
				beforeEach: mockBeforeEach,
				jasmine: mockJasmine,
			});

			return selectJasmineEnvironment({ console: {} })!;
		};

		it("passes the beforeEach callback to Jasmine", () => {
			const callback = vi.fn();

			selectEnvironment().beforeEach(callback);

			expect(mockBeforeEach).toHaveBeenCalledWith(callback);
		});

		it("throws a complaint's error with a shortened stack in Jasmine's afterEach", () => {
			const error = new Error("Oh no!");
			const originalStack = error.stack!;

			selectEnvironment().afterEach((hooks) => {
				hooks!.reportComplaint!({ error, methodComplaints: [] });
			});

			expect(() => {
				mockAfterEach.mock.calls[0][0]();
			}).toThrow(error);
			expect(error.stack).toBe(originalStack.slice("Oh no!".length));
		});
	});
});
