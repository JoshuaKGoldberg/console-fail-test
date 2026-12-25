import { describe, expect, it } from "vitest";

import { createComplaint } from "./createComplaint.ts";

describe(createComplaint, () => {
	it("returns an error with the formatted method complaints", () => {
		const methodCalls = [["abc", "def"]];
		const methodName = "log";
		const actual = createComplaint([[methodName, methodCalls]]);

		expect(actual).toEqual({
			error: expect.objectContaining({
				message: expect.stringMatching(/Your test called the following/),
			}),
			methodComplaints: [{ methodCalls, methodName }],
		});
	});

	it.each([
		["singular", "method:", [["log", [["abc"]]]]],
		[
			"plural",
			"methods:",
			[
				["log", [["abc"]]],
				["warn", [["def"]]],
			],
		],
	] satisfies [string, string, Parameters<typeof createComplaint>[0]][])(
		"uses a %s message for the number of methods",
		(_, expected, methodsWithCalls) => {
			const actual = createComplaint(methodsWithCalls);

			expect(actual.error.message).toContain(
				`Your test called the following console ${expected}\n`,
			);
		},
	);
});
