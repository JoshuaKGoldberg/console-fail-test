# Vitest

Vitest is supported both as a testing framework and a spy library.
It will be auto-detected if available.

## Setup

In your `vitest.config.ts`, include `console-fail-test/setup` in your [`setupFiles`](https://vitest.dev/config/#setupfiles):

```js
// vitest.config.ts
import { defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		setupFiles: ["console-fail-test/setup"],
	},
});
```

Alternately, if you have a setup file already being run first, or you'd like to manually enable this in individual files, you can use the Node API:

```js
// some.test.js
import { describe } from "vitest";

require("console-fail-test").cft();

describe("a test", () => {
	/* ... */
});
```

### Test Fixtures

Alternately, use `extendTest` to add console-fail-test as an [automatic fixture](https://vitest.dev/guide/test-context#fixture-options), which also checks console calls from fixtures' setup and teardown:

```js
// fixtures.js
import { extendTest } from "console-fail-test";
import { test as base } from "vitest";

export const test = extendTest(base);
```

Then import `test` from that file in your tests.

## Concurrent Tests

console-fail-test checks [concurrent tests](https://vitest.dev/api/test#test-concurrent) in Vitest 5.2 and later on Node.js 24 and later.
Vitest tracks which test is running across `await`s there, so each console call is reported by the test that made it.

In older versions of Vitest or Node.js, and in [Browser Mode](https://vitest.dev/guide/browser), console-fail-test fails concurrent tests with an error asking to run them sequentially.

## Spies

Global `console` methods are replaced with functions that record their calls for the running test.
Mock-clearing options such as `clearMocks` and `vi.clearAllMocks()` do not erase these records.
