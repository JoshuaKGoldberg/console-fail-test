import { describe, expect, it, test, vi } from "vitest";

import { selectNodeTapEnvironment } from "./nodeTap.ts";

const mockNodeTapFramework = {
	afterEach: vi.fn(),
	beforeEach: vi.fn(),
	fail: vi.fn(),
	jobs: 1,
	name: "TAP",
	pool: {},
};

describe(selectNodeTapEnvironment, () => {
	describe("isNodeTap", () => {
		test.each([
			[undefined, undefined],
			[{}, undefined],
			[{ afterEach: vi.fn() }, undefined],
			[{ afterEach: vi.fn(), beforeEach: vi.fn() }, undefined],
			[{ afterEach: vi.fn(), beforeEach: vi.fn(), fail: vi.fn() }, undefined],
			[
				{ afterEach: vi.fn(), beforeEach: vi.fn(), fail: vi.fn(), jobs: 1 },
				undefined,
			],
			[
				{
					afterEach: vi.fn(),
					beforeEach: vi.fn(),
					fail: vi.fn(),
					jobs: 1,
					pool: {},
				},
				undefined,
			],
			[mockNodeTapFramework, expect.any(Object)],
		])("when testFramework is %s, returns %s", (testFramework, expected) => {
			const actual = selectNodeTapEnvironment({
				console: {},
				testFramework,
			});

			expect(actual).toEqual(expected);
		});
	});

	describe("afterEach", () => {
		it("reports a complaint if a console method was called", () => {
			mockNodeTapFramework.afterEach.mockImplementation(
				(callback: (onFinishAfterEach: () => void) => void) => {
					callback(vi.fn());
				},
			);

			const environment = selectNodeTapEnvironment({
				console: {},
				testFramework: mockNodeTapFramework,
			})!;

			environment.afterEach((hooks) => {
				hooks!.reportComplaint!({
					error: new Error("Oh no!"),
					methodComplaints: [
						{
							methodCalls: [["abc", "def"]],
							methodName: "log",
						},
					],
				});
			});

			expect(mockNodeTapFramework.fail).toHaveBeenCalledWith(
				'console.log was called with: "abc", "def"',
			);
		});
	});

	describe.each(["afterEach", "beforeEach"] as const)(
		"%s callbacks",
		(hookName) => {
			const setupHook = () => {
				const testFramework = {
					...mockNodeTapFramework,
					afterEach: vi.fn(),
					beforeEach: vi.fn(),
				};
				const callback = vi.fn();
				const environment = selectNodeTapEnvironment({
					console: {},
					testFramework,
				})!;

				environment[hookName](callback);

				return { callback, runHook: testFramework[hookName].mock.calls[0][0] };
			};

			it("calls node-tap's onFinish after the callback when it is a function", () => {
				const { callback, runHook } = setupHook();
				const onFinish = vi.fn();

				runHook(onFinish);

				expect(onFinish).toHaveBeenCalledTimes(1);
				expect(callback).toHaveBeenCalledBefore(onFinish);
			});

			it("only calls the callback when node-tap passes a test", () => {
				const { callback, runHook } = setupHook();

				runHook({ name: "test" });

				expect(callback).toHaveBeenCalledTimes(1);
			});
		},
	);
});
