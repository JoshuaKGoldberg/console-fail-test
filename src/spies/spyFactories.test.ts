import { describe, expect, it, test, vi } from "vitest";

import { selectJasmineSpyFactory } from "./jasmine.ts";
import { selectJestSpyFactory } from "./jest.ts";
import { selectSinonSpyFactory } from "./sinon.ts";
import { selectVitestSpyFactory } from "./vitest.ts";

const mockGetVitestGlobal = vi.fn();

vi.mock("../vitestGlobal.ts", () => ({
	getVitestGlobal: () => mockGetVitestGlobal(),
}));

const mockJasmine = {
	createSpy: () => ({
		and: { callFake: (implementation: () => unknown) => vi.fn(implementation) },
	}),
};

const mockJest = { fn: vi.fn };

const mockSinon = { spy: vi.fn };

const createContainer = () => ({
	key(input: string) {
		return `${this.prefix}-${input}`;
	},
	prefix: "original",
});

describe("spy factories", () => {
	describe.each([
		["jasmine", selectJasmineSpyFactory, mockJasmine],
		["jest", selectJestSpyFactory, mockJest],
		["sinon", selectSinonSpyFactory, mockSinon],
	])("%s", (_, selectSpyFactory, spyLibrary) => {
		const spyFactory = selectSpyFactory({ console: {}, spyLibrary })!;

		it("records calls and passes them through to the original method", () => {
			const container = createContainer();
			const spy = spyFactory(container, "key");

			const actual = [container.key("abc"), container.key("def")];

			expect(actual).toEqual(["original-abc", "original-def"]);
			expect(spy.getCalls()).toEqual([["abc"], ["def"]]);
		});

		it("replaces the original method with the library's spy until restored", () => {
			const container = createContainer();
			const originalMethod = container.key;
			const spy = spyFactory(container, "key");

			expect(vi.isMockFunction(container.key)).toBe(true);

			spy.restore();

			expect(container.key).toBe(originalMethod);
		});
	});

	describe(selectVitestSpyFactory, () => {
		test("when spyLibrary is a Vitest module, uses it to create spies", () => {
			const fn = vi.fn(() => vi.fn());
			const spyFactory = selectVitestSpyFactory({
				console: {},
				spyLibrary: { vi: { fn, spyOn: vi.fn() } },
			})!;

			spyFactory(createContainer(), "key");

			expect(fn).toHaveBeenCalledTimes(1);
		});

		test.each([[undefined], [{}], [{ vi: {} }]])(
			"when spyLibrary is not a Vitest module and the Vitest global is %o, returns undefined",
			(vitestGlobal) => {
				mockGetVitestGlobal.mockReturnValueOnce(vitestGlobal);

				const actual = selectVitestSpyFactory({ console: {}, spyLibrary: {} });

				expect(actual).toBeUndefined();
			},
		);
	});
});
