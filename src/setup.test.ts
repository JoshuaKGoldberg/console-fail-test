import { expect, it, vi } from "vitest";

import { cft } from "./cft.ts";

vi.mock("./cft.ts", () => ({ cft: vi.fn() }));

it("calls cft with its default settings when imported", async () => {
	await import("./setup.ts");

	expect(vi.mocked(cft).mock.calls).toEqual([[]]);
});
