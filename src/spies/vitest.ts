import { getVitestGlobal } from "../vitestGlobal.ts";
import { SpyCallArgs, SpyFactory, SpyFactoryGetter } from "./spyTypes.ts";

declare interface Vitest {
	vi: {
		spyOn(container: unknown, methodName: string): unknown;
	};
}

const isVitestModule = (spyLibrary: unknown): spyLibrary is Vitest => {
	return (
		typeof spyLibrary === "object" &&
		!!(spyLibrary as Partial<Vitest>).vi &&
		typeof (spyLibrary as Vitest).vi.spyOn === "function"
	);
};

const createVitestSpyFactory = (): SpyFactory => {
	return (container: any, methodName: string) => {
		const calls: SpyCallArgs[] = [];
		const originalMethod = container[methodName];
		container[methodName] = function (this: unknown, ...args: SpyCallArgs) {
			calls.push(args);
			return originalMethod.apply(this, args);
		};

		return {
			getCalls: () => calls,
			restore: () => {
				container[methodName] = originalMethod;
			},
		};
	};
};

export const selectVitestSpyFactory: SpyFactoryGetter = ({ spyLibrary }) => {
	if (isVitestModule(spyLibrary)) {
		return createVitestSpyFactory();
	}

	const vitest = getVitestGlobal();
	if (isVitestModule(vitest)) {
		return createVitestSpyFactory();
	}

	return undefined;
};
