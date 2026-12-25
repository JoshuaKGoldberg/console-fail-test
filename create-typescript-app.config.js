// 👋 Hi! This is an optional config file for create-typescript-app (CTA).
// Repos created with CTA or its underlying framework Bingo don't use one by default.
// A CTA config file allows automatic updates to the repo that preserve customizations.
// For more information, see Bingo's docs:
//   https://www.create.bingo/execution#transition-mode
// Eventually these values should be inferable, making this config file unnecessary:
//   https://github.com/JoshuaKGoldberg/bingo/issues/128
import {
	blockConsoleFailTest,
	blockDevelopmentDocs,
	blockGitHubActionsCI,
	blockKnip,
	createConfig,
} from "create-typescript-app";

export default createConfig({
	refinements: {
		blocks: {
			// Knip's config is customized to ignore the docs/examples/* workspaces
			exclude: [blockConsoleFailTest, blockKnip],
		},
		extensions: [
			blockDevelopmentDocs({
				sections: {
					Linting: {
						contents: {
							items: [
								"- `pnpm lint:knip` ([knip](https://github.com/webpro/knip)): Detects unused files, dependencies, and code exports",
								"- `pnpm lint:knip:strict` ([knip](https://knip.dev/features/production-mode#strict-mode)): Detects unused files, dependencies, and code exports in production code, not counting usage from tests, and dependencies listed in the wrong `package.json` field",
							],
						},
					},
				},
			}),
			blockGitHubActionsCI({
				jobs: [
					{
						name: "Lint Knip",
						steps: [{ run: "pnpm lint:knip" }],
					},
					{
						name: "Lint Knip Strict",
						steps: [{ run: "pnpm lint:knip:strict" }],
					},
					{
						name: "Test Examples",
						permissions: {
							contents: "read",
						},
						steps: [
							{ run: "pnpm build" },
							{ run: 'pnpm --filter "./docs/examples/**" test' },
						],
					},
				],
			}),
		],
	},
});
