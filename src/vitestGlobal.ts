/**
 * Vitest defines this global as non-configurable, so tests can only change it by mocking this file.
 * @returns Vitest's exports if Vitest is running, or undefined if not.
 */
export const getVitestGlobal = () =>
	(globalThis as { __vitest_index__?: unknown }).__vitest_index__;
