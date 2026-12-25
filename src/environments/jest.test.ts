import { describe, expect, it, test, vi } from "vitest";

import { selectJestEnvironment } from "./jest.ts";

const mockAfterEach = vi.fn();
const mockBeforeEach = vi.fn();
const mockJest = {};

describe(selectJestEnvironment, () => {
	describe("isJest", () => {
		test.each([
			[undefined, undefined, undefined, undefined],
			[vi.fn(), vi.fn(), undefined, undefined],
			[vi.fn(), mockAfterEach, undefined, undefined],
			[mockAfterEach, mockBeforeEach, mockJest, expect.any(Object)],
		])(
			"when afterEach is %o, beforeEach is %o, and jest is %o, returns %o",
			(afterEach, beforeEach, jest, expected) => {
				Object.defineProperties(globalThis, {
					afterEach: {
						value: afterEach,
						writable: true,
					},
					beforeEach: {
						value: beforeEach,
						writable: true,
					},
					jest: {
						value: jest,
						writable: true,
					},
				});
				const actual = selectJestEnvironment({
					console: {},
				});

				expect(actual).toEqual(expected);
			},
		);

		test("when jest is undefined but JEST_WORKER_ID is set, returns an environment", () => {
			Object.defineProperties(globalThis, {
				afterEach: { value: mockAfterEach, writable: true },
				beforeEach: { value: mockBeforeEach, writable: true },
				jest: { value: undefined, writable: true },
			});
			vi.stubEnv("JEST_WORKER_ID", "1");

			const actual = selectJestEnvironment({ console: {} });

			expect(actual).toEqual(expect.any(Object));
		});
	});

	describe("hooks", () => {
		it.each([
			["afterEach", mockAfterEach],
			["beforeEach", mockBeforeEach],
		] as const)(
			"calls the %s callback when Jest's hook runs",
			(hookName, mockHook) => {
				Object.assign(globalThis, {
					afterEach: mockAfterEach,
					beforeEach: mockBeforeEach,
					jest: mockJest,
				});
				const environment = selectJestEnvironment({ console: {} })!;
				const callback = vi.fn();
				const [[runHook]] = mockHook.mock.calls;

				// Jest's hooks are registered before there's a callback to call
				runHook();
				environment[hookName](callback);

				expect(callback).not.toHaveBeenCalled();

				runHook();

				expect(callback).toHaveBeenCalledTimes(1);
			},
		);
	});
});
