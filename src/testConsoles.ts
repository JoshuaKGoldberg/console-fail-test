import { consoleMethodNames } from "./console.ts";
import { getVitestGlobal } from "./vitestGlobal.ts";

interface TestConsole {
	console: Console;
	users: number;
}

interface VitestModule {
	TestRunner?: {
		getCurrentTest?: () => undefined | VitestTest;
		tracksConcurrentTask?: () => boolean;
	};
}

interface VitestTest {
	concurrent?: boolean;
}

const testConsoles = new WeakMap<VitestTest, TestConsole>();
let activeTests = 0;
let originals: Console | undefined;

/**
 * @returns The Vitest test whose code is running, if Vitest can tell.
 */
export const getCurrentTest = () => getTestRunner()?.getCurrentTest?.();

const getTestRunner = () =>
	(getVitestGlobal() as undefined | VitestModule)?.TestRunner;

// Vitest versions before 5.2 don't have this method, and don't track the current test either
const tracksCurrentTest = () =>
	getTestRunner()?.tracksConcurrentTask?.() ?? false;

const routeConsole = () => {
	originals = { ...console };

	for (const methodName of consoleMethodNames) {
		Object.assign(console, {
			[methodName](this: unknown, ...args: unknown[]) {
				const test = getCurrentTest();
				const target = (test && testConsoles.get(test)?.console) ?? originals!;

				return (target[methodName] as (...args: unknown[]) => unknown).apply(
					this,
					args,
				);
			},
		});
	}
};

const unrouteConsole = () => {
	for (const methodName of consoleMethodNames) {
		Object.assign(console, { [methodName]: originals?.[methodName] });
	}

	originals = undefined;
};

/**
 * Gives a test its own copy of the console, which receives the global console's calls made while that test runs.
 * @param test The Vitest test that is running.
 * @returns The test's console, and a function to call when the test stops using it.
 */
export const enterTestConsole = (test: VitestTest) => {
	if (test.concurrent && !tracksCurrentTest()) {
		throw new Error(
			"console-fail-test can only check concurrent tests in Vitest 5.2 or later on Node.js 24 or later, outside browser mode. Run these tests sequentially in this environment.",
		);
	}

	if (activeTests++ === 0) {
		routeConsole();
	}

	let testConsole = testConsoles.get(test);
	if (!testConsole) {
		testConsole = { console: { ...originals! }, users: 0 };
		testConsoles.set(test, testConsole);
	}

	testConsole.users += 1;

	return {
		console: testConsole.console,
		release: () => {
			if (--testConsole.users === 0) {
				testConsoles.delete(test);
			}

			if (--activeTests === 0) {
				unrouteConsole();
			}
		},
	};
};
