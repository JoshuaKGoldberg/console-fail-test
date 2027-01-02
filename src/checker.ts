import { filterAllowedCalls, isMethodFullyAllowed } from "./allowing.ts";
import { createComplaint } from "./complaining/index.ts";
import { consoleMethodNames } from "./console.ts";
import { TestFramework } from "./environments/testEnvironmentTypes.ts";
import { selectSpyFactory } from "./spies/selectSpyFactory.ts";
import { MethodSpy, SpyCallArgs } from "./spies/spyTypes.ts";
import { enterTestConsole, getCurrentTest } from "./testConsoles.ts";
import { CftRequest } from "./types.ts";

interface CheckerRun {
	methodSpies: Record<string, MethodSpy>;
	release?: () => void;
}

/**
 * Creates functions to spy on the console before a test and collect calls after it.
 * @param request Settings for which console methods are allowed and how to spy on them.
 * @param mapSpyCalls Optionally maps each method's calls to the ones to report.
 * @returns Functions to call before and after each test.
 */
export const createConsoleChecker = (
	request: CftRequest,
	mapSpyCalls?: TestFramework["mapSpyCalls"],
) => {
	const spyFactory = selectSpyFactory(request);
	const runs = new Map<object | undefined, CheckerRun>();
	const relevantMethodNames = consoleMethodNames.filter(
		(name) => !isMethodFullyAllowed(request.console[name]),
	);

	return {
		// Before each test, we spy on the console's methods
		start: () => {
			const test = getCurrentTest();
			const testConsole = test && enterTestConsole(test);
			const methodSpies: Record<string, MethodSpy> = {};

			for (const methodName of relevantMethodNames) {
				methodSpies[methodName] = spyFactory(
					testConsole?.console ?? console,
					methodName,
				);
			}

			runs.set(test, { methodSpies, release: testConsole?.release });
		},

		// After each test, we collect the spied method calls into a complaint, if any
		stop: () => {
			const test = getCurrentTest();
			const run = runs.get(test);
			if (!run) {
				return undefined;
			}

			runs.delete(test);
			run.release?.();

			const methodsWithCalls: [keyof Console, SpyCallArgs[]][] = [];

			for (const methodName of relevantMethodNames) {
				const spy = run.methodSpies[methodName];
				const methodCalls = spy.getCalls();
				const filteredCalls = filterAllowedCalls(
					mapSpyCalls?.({ methodCalls, methodName }) ?? methodCalls,
					request.console[methodName],
				);

				spy.restore();

				if (filteredCalls.length !== 0) {
					methodsWithCalls.push([methodName, filteredCalls]);
				}
			}

			return methodsWithCalls.length === 0
				? undefined
				: createComplaint(methodsWithCalls);
		},
	};
};
