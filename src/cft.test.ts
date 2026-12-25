import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { cft } from "./cft.ts";
import {
	TestAfterHooks,
	TestFramework,
} from "./environments/testEnvironmentTypes.ts";
import { CftRequest } from "./types.ts";

const mockSelectTestFramework = vi.fn<(request: CftRequest) => TestFramework>();

vi.mock("./environments/selectTestFramework.ts", () => ({
	get selectTestFramework() {
		return mockSelectTestFramework;
	},
}));

const setupCft = (
	request?: Partial<CftRequest>,
	mapSpyCalls?: TestFramework["mapSpyCalls"],
) => {
	const testFramework = {
		afterEach: vi.fn<TestFramework["afterEach"]>(),
		beforeEach: vi.fn<TestFramework["beforeEach"]>(),
		mapSpyCalls,
	};
	mockSelectTestFramework.mockReturnValueOnce(testFramework);

	cft(request);

	return {
		runAfterEach: (hooks?: TestAfterHooks) => {
			testFramework.afterEach.mock.calls[0][0](hooks);
		},
		runBeforeEach: () => {
			testFramework.beforeEach.mock.calls[0][0]();
		},
	};
};

describe(cft, () => {
	const originalLog = console.log;
	const mockLog = vi.fn();

	beforeEach(() => {
		console.log = mockLog;
	});

	afterEach(() => {
		console.log = originalLog;
	});

	it("passes the request with defaults to the test framework selector", () => {
		setupCft({ testFramework: "jest" });

		expect(mockSelectTestFramework).toHaveBeenCalledWith({
			console: {},
			testFramework: "jest",
		});
	});

	it("only spies on the console between the beforeEach and afterEach hooks", () => {
		const { runAfterEach, runBeforeEach } = setupCft();

		expect(console.log).toBe(mockLog);

		runBeforeEach();

		expect(console.log).not.toBe(mockLog);

		runAfterEach();

		expect(console.log).toBe(mockLog);
	});

	it("does not report a complaint when the console was not called", () => {
		const { runAfterEach, runBeforeEach } = setupCft();
		const reportComplaint = vi.fn();

		runBeforeEach();
		runAfterEach({ reportComplaint });

		expect(reportComplaint).not.toHaveBeenCalled();
	});

	it("throws the complaint's error when the framework has no reportComplaint", () => {
		const { runAfterEach, runBeforeEach } = setupCft();

		runBeforeEach();
		console.log("Whoops!");

		expect(() => {
			runAfterEach();
		}).toThrow(/console method:\n.*log.*Whoops!/s);
	});

	it("reports the complaint to the framework when it has a reportComplaint", () => {
		const { runAfterEach, runBeforeEach } = setupCft();
		const reportComplaint = vi.fn();

		runBeforeEach();
		console.log("Whoops!");
		runAfterEach({ reportComplaint });

		expect(reportComplaint).toHaveBeenCalledWith({
			error: expect.any(Error),
			methodComplaints: [{ methodCalls: [["Whoops!"]], methodName: "log" }],
		});
	});

	it("does not report calls removed by the framework's mapSpyCalls", () => {
		const { runAfterEach, runBeforeEach } = setupCft({}, () => []);
		const reportComplaint = vi.fn();

		runBeforeEach();
		console.log("Whoops!");
		runAfterEach({ reportComplaint });

		expect(reportComplaint).not.toHaveBeenCalled();
	});
});
