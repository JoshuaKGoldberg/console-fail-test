import { getVitestGlobal } from "../vitestGlobal.ts";
import { TestFrameworkSelector } from "./testEnvironmentTypes.ts";

declare interface VitestModule {
	afterEach: (callback: () => void) => void;
	beforeEach: (callback: () => void) => void;
}

export const selectVitestEnvironment: TestFrameworkSelector = () => {
	const vitest = getVitestGlobal() as undefined | VitestModule;
	if (vitest === undefined) {
		return undefined;
	}

	let afterEachCallback: (() => void) | undefined;
	let beforeEachCallback: (() => void) | undefined;

	vitest.afterEach(() => {
		afterEachCallback?.();
	});

	vitest.beforeEach(() => {
		beforeEachCallback?.();
	});

	return {
		afterEach: (callback) => {
			afterEachCallback = callback;
		},
		beforeEach: (callback) => {
			beforeEachCallback = callback;
		},
	};
};
