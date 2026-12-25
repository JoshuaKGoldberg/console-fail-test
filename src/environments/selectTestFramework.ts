import { CftRequest, SupportedTestFramework } from "../types.ts";
import { selectAvaEnvironment } from "./ava.ts";
import { selectJasmineEnvironment } from "./jasmine.ts";
import { selectJestEnvironment } from "./jest.ts";
import { selectLabEnvironment } from "./lab.ts";
import { selectMochaEnvironment } from "./mocha.ts";
import { selectNodeTapEnvironment } from "./nodeTap.ts";
import { selectNodeTestEnvironment } from "./nodeTest.ts";
import { selectQUnitEnvironment } from "./qunit.ts";
import { selectTapeEnvironment } from "./tape.ts";
import { TestFrameworkSelector } from "./testEnvironmentTypes.ts";
import { selectVitestEnvironment } from "./vitest.ts";

const testEnvironmentsByName = new Map<
	SupportedTestFramework,
	TestFrameworkSelector
>([
	["jasmine", selectJasmineEnvironment],
	["jest", selectJestEnvironment],
	["mocha", selectMochaEnvironment],
	["node:test", selectNodeTestEnvironment],
	["qunit", selectQUnitEnvironment],
	["vitest", selectVitestEnvironment],
]);

const detectableTestEnvironmentSelectors: TestFrameworkSelector[] = [
	// These environments only work with received modules, so they should come first
	selectAvaEnvironment,
	selectLabEnvironment,
	selectNodeTapEnvironment,
	selectNodeTestEnvironment,
	selectQUnitEnvironment,
	selectTapeEnvironment,

	selectVitestEnvironment,

	// Jest should come before Jasmine because Jest includes a monkey-patched Jasmine
	selectJestEnvironment,
	selectJasmineEnvironment,

	// Mocha should be last because it's difficult to accurately detect
	// See https://github.com/JoshuaKGoldberg/console-fail-test/issues/10
	selectMochaEnvironment,
];

export const selectTestFramework = (request: CftRequest) => {
	// If a test environment is requested by name, it must exist
	if (typeof request.testFramework === "string") {
		const getter = testEnvironmentsByName.get(request.testFramework);
		if (getter === undefined) {
			throw new Error(
				`Requested test framework '${request.testFramework}' not known by name in console-fail-test.`,
			);
		}

		const environment = getter(request);
		if (environment === undefined) {
			throw new Error(
				`Requested test framework '${request.testFramework}' does not seem to be active.`,
			);
		}

		return environment;
	}

	// Otherwise, attempt to auto-detect an active one
	for (const testEnvironmentGetter of detectableTestEnvironmentSelectors) {
		const environment = testEnvironmentGetter(request);

		if (environment !== undefined) {
			return environment;
		}
	}

	throw new Error(
		"Could not auto-detect test environment; consider passing it directly to cft.",
	);
};
