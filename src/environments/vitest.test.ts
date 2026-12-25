import { describe, expect, it, vi } from "vitest";

import { selectVitestEnvironment } from "./vitest.ts";

const mockGetVitestGlobal = vi.fn();

vi.mock("../vitestGlobal.ts", () => ({
	getVitestGlobal: () => mockGetVitestGlobal(),
}));

const stubVitest = () => {
	const vitest = {
		afterEach: vi.fn<(callback: () => void) => void>(),
		beforeEach: vi.fn<(callback: () => void) => void>(),
	};
	mockGetVitestGlobal.mockReturnValue(vitest);
	return vitest;
};

describe(selectVitestEnvironment, () => {
	it("returns undefined when there is no Vitest global", () => {
		mockGetVitestGlobal.mockReturnValue(undefined);

		const actual = selectVitestEnvironment({ console: {} });

		expect(actual).toBeUndefined();
	});

	it.each(["afterEach", "beforeEach"] as const)(
		"calls the %s callback when Vitest's hook runs",
		(hookName) => {
			const vitest = stubVitest();
			const environment = selectVitestEnvironment({ console: {} })!;
			const callback = vi.fn();
			const [[runHook]] = vitest[hookName].mock.calls;

			// Vitest's hooks are registered before there's a callback to call
			runHook();
			environment[hookName](callback);

			expect(callback).not.toHaveBeenCalled();

			runHook();

			expect(callback).toHaveBeenCalledTimes(1);
		},
	);
});
