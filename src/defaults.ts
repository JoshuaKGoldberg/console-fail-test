import { CftRequest } from "./types.ts";

const defaults = {
	console: {},
};

export const setDefaults = (request: Partial<CftRequest> = {}): CftRequest => {
	return { ...defaults, ...request };
};
