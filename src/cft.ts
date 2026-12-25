import { createConsoleChecker } from "./checker.ts";
import { setDefaults } from "./defaults.ts";
import { selectTestFramework } from "./environments/selectTestFramework.ts";
import { TestComplaint } from "./environments/testEnvironmentTypes.ts";
import { CftRequest } from "./types.ts";

const defaultReportComplaint = ({ error }: TestComplaint) => {
	throw error;
};

export const cft = (rawRequest?: Partial<CftRequest>) => {
	const request = setDefaults(rawRequest);
	const testFramework = selectTestFramework(request);
	const checker = createConsoleChecker(request, testFramework.mapSpyCalls);

	testFramework.beforeEach(() => {
		checker.start();
	});

	testFramework.afterEach(
		({ reportComplaint = defaultReportComplaint } = {}) => {
			const complaint = checker.stop();
			if (complaint) {
				reportComplaint(complaint);
			}
		},
	);
};
