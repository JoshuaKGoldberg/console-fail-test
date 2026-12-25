import { describe, expect, it, vi } from "vitest";

import { selectVitestSpyFactory } from "./vitest.ts";

const createContainer = () => ({
	key(input: string) {
		return `${this.prefix}-${input}`;
	},
	prefix: "original",
});

describe(selectVitestSpyFactory, () => {
	it("passes through calls to the original method", () => {
		const container = createContainer();
		const spy = selectVitestSpyFactory({ console: {} })!(container, "key");

		const actual = [container.key("abc"), container.key("def")];

		expect(actual).toEqual(["original-abc", "original-def"]);
		expect(spy.getCalls()).toEqual([["abc"], ["def"]]);
	});

	it("does not record calls to a test's own spy that replaces the original method", () => {
		const container = createContainer();
		const spy = selectVitestSpyFactory({ console: {} })!(container, "key");

		const testSpy = vi.spyOn(container, "key").mockReturnValue("mocked");
		const actual = container.key("abc");

		expect(actual).toBe("mocked");
		expect(testSpy).toHaveBeenCalledWith("abc");
		expect(spy.getCalls()).toEqual([]);
	});

	it("restores the original method", () => {
		const container = createContainer();
		const originalMethod = container.key;
		const spy = selectVitestSpyFactory({ console: {} })!(container, "key");

		spy.restore();

		expect(container.key).toBe(originalMethod);
	});
});
