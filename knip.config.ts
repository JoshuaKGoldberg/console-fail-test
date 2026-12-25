import type { KnipConfig } from "knip";

export default {
	ignoreExportsUsedInFile: { interface: true, type: true },
	ignoreWorkspaces: ["docs/examples/*"],
	treatConfigHintsAsErrors: true,
	workspaces: {
		".": {
			entry: ["src/**/*.test.*"],
			project: ["src/**/*.ts!"],
		},
	},
} satisfies KnipConfig;
