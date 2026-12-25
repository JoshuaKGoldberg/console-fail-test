# Changelog

## [0.11.1](https://github.com/JoshuaKGoldberg/console-fail-test/compare/0.11.0...0.11.1) (2026-12-25)

### Bug Fixes

- pass Vitest spy calls through to the original console method ([#1450](https://github.com/JoshuaKGoldberg/console-fail-test/issues/1450)) ([fa7f406](https://github.com/JoshuaKGoldberg/console-fail-test/commit/fa7f406661f6c6e8ee9fbf8996e9f5be4d5b38f9)), closes [#1448](https://github.com/JoshuaKGoldberg/console-fail-test/issues/1448)

## [0.11.0](https://github.com/JoshuaKGoldberg/console-fail-test/compare/0.9.0...0.11.0) (2026-12-25)

### Features

- add extendTest for Playwright and Vitest fixtures ([#1337](https://github.com/JoshuaKGoldberg/console-fail-test/issues/1337)) ([03ba986](https://github.com/JoshuaKGoldberg/console-fail-test/commit/03ba986293e6fbbc182ca731b87614df894551be)), closes [#198](https://github.com/JoshuaKGoldberg/console-fail-test/issues/198)
- allow patterns of console messages per method ([#1360](https://github.com/JoshuaKGoldberg/console-fail-test/issues/1360)) ([62b1c9b](https://github.com/JoshuaKGoldberg/console-fail-test/commit/62b1c9b71f75260c95b25567489330b7915e3265)), closes [#36](https://github.com/JoshuaKGoldberg/console-fail-test/issues/36)

### Bug Fixes

- bump to create-typescript-app@2.94.0 ([#1443](https://github.com/JoshuaKGoldberg/console-fail-test/issues/1443)) ([803532d](https://github.com/JoshuaKGoldberg/console-fail-test/commit/803532d237c30dbe298f05c6f9513c3fc5d08d19)), references [JoshuaKGoldberg/create-typescript-app#2908](https://github.com/JoshuaKGoldberg/create-typescript-app/issues/2908)

## [0.10.0](https://github.com/JoshuaKGoldberg/console-fail-test/compare/0.9.0...0.10.0) (2026-10-06)

### Features

- allow patterns of console messages per method ([#1360](https://github.com/JoshuaKGoldberg/console-fail-test/issues/1360)) ([62b1c9b](https://github.com/JoshuaKGoldberg/console-fail-test/commit/62b1c9b71f75260c95b25567489330b7915e3265)), closes [#36](https://github.com/JoshuaKGoldberg/console-fail-test/issues/36)

## [0.9.0](https://github.com/JoshuaKGoldberg/console-fail-test/compare/0.8.0...0.9.0) (2026-09-20)

### Features

- add QUnit support ([#1335](https://github.com/JoshuaKGoldberg/console-fail-test/issues/1335)) ([e25a141](https://github.com/JoshuaKGoldberg/console-fail-test/commit/e25a141ce2be57399e8dea4faea443c038ac89fb)), closes [#19](https://github.com/JoshuaKGoldberg/console-fail-test/issues/19)

## [0.8.0](https://github.com/JoshuaKGoldberg/console-fail-test/compare/0.7.0...0.8.0) (2026-09-20)

### Features

- add tape support ([#1334](https://github.com/JoshuaKGoldberg/console-fail-test/issues/1334)) ([84393cc](https://github.com/JoshuaKGoldberg/console-fail-test/commit/84393ccc722bc0385ab7a0f80a539fcb5541a7c4)), closes [#17](https://github.com/JoshuaKGoldberg/console-fail-test/issues/17)

## [0.7.0](https://github.com/JoshuaKGoldberg/console-fail-test/compare/0.6.1...0.7.0) (2026-09-20)

### Features

- add node:test test framework support ([#1333](https://github.com/JoshuaKGoldberg/console-fail-test/issues/1333)) ([5a03088](https://github.com/JoshuaKGoldberg/console-fail-test/commit/5a03088b3e3d4ead09951fcdf4411133a39b9e40)), closes [#78](https://github.com/JoshuaKGoldberg/console-fail-test/issues/78)

### Bug Fixes

- detect current versions of Jest, Mocha, AVA, lab, and node-tap ([#1332](https://github.com/JoshuaKGoldberg/console-fail-test/issues/1332)) ([6437eed](https://github.com/JoshuaKGoldberg/console-fail-test/commit/6437eeddf2c8d3d89cc087b1c295f32931594ddf)), closes [#10](https://github.com/JoshuaKGoldberg/console-fail-test/issues/10)

## [0.6.1](///compare/0.6.0...0.6.1) (2025-12-04)

### Bug Fixes

- use wrapping function instead of Vitest's spyOn ([#1060](https://github.com/JoshuaKGoldberg/console-fail-test/issues/1060)) 78dd795, closes #1059

## [0.6.0](///compare/0.5.0...0.6.0) (2025-12-04)

### Features

- bump Node.js minimum to 20.19.0; remove CJS files ([#1049](https://github.com/JoshuaKGoldberg/console-fail-test/issues/1049)) a1209e4, closes #1041 #1046

## [0.5.0](https://github.com/JoshuaKGoldberg/console-fail-test/compare/0.4.4...0.5.0) (2024-08-14)

### Features

- split CJS and ESM outputs more formally ([#707](https://github.com/JoshuaKGoldberg/console-fail-test/issues/707)) ([c0ff764](https://github.com/JoshuaKGoldberg/console-fail-test/commit/c0ff76496cd5627c66564ed17b0ff4ec3b1f456a)), closes [#706](https://github.com/JoshuaKGoldberg/console-fail-test/issues/706)

## [0.4.4](https://github.com/JoshuaKGoldberg/console-fail-test/compare/0.4.3...0.4.4) (2024-07-17)

### Bug Fixes

- correct setup.mjs files path in package.json ([9c42001](https://github.com/JoshuaKGoldberg/console-fail-test/commit/9c4200164aeb1691b8ef318c9e4cd2af277a69fc))

## [0.4.3](https://github.com/JoshuaKGoldberg/console-fail-test/compare/0.4.2...0.4.3) (2024-07-15)

### Bug Fixes

- switch setup.js to ESM setup.mjs ([#598](https://github.com/JoshuaKGoldberg/console-fail-test/issues/598)) ([9d94c22](https://github.com/JoshuaKGoldberg/console-fail-test/commit/9d94c22a9fae253c1310ecba592e549a565ffa07)), closes [#597](https://github.com/JoshuaKGoldberg/console-fail-test/issues/597)

## [0.4.2](https://github.com/JoshuaKGoldberg/console-fail-test/compare/0.4.1...0.4.2) (2024-07-13)

### Bug Fixes

- also publish setup.js ([#591](https://github.com/JoshuaKGoldberg/console-fail-test/issues/591)) ([4833ed2](https://github.com/JoshuaKGoldberg/console-fail-test/commit/4833ed26675b493eec8d3b64916132589e02e06b)), closes [#588](https://github.com/JoshuaKGoldberg/console-fail-test/issues/588)

## [0.4.1](https://github.com/JoshuaKGoldberg/console-fail-test/compare/0.4.0...0.4.1) (2024-07-11)

### Bug Fixes

- Fix exported types ([#583](https://github.com/JoshuaKGoldberg/console-fail-test/issues/583)) ([09a48e2](https://github.com/JoshuaKGoldberg/console-fail-test/commit/09a48e2206ccc5f659f11d516ca4d973ef9a01a3)), closes [#531](https://github.com/JoshuaKGoldberg/console-fail-test/issues/531)

## 0.4.0 (2024-07-10)

### Bug Fixes

- don't crash when printing recursive objects ([#208](https://github.com/JoshuaKGoldberg/console-fail-test/issues/208)) ([a4cdf34](https://github.com/JoshuaKGoldberg/console-fail-test/commit/a4cdf3453bc17a3b90196e1cf5b154f474364e41))
- **jest:** Allow being used inside Jest beforeAll ([442c07c](https://github.com/JoshuaKGoldberg/console-fail-test/commit/442c07c57189bd177bfc6a6156ce050af739c97f)), closes [#72](https://github.com/JoshuaKGoldberg/console-fail-test/issues/72)
- refresh tooling with create-typescript-app@1.62 ([#574](https://github.com/JoshuaKGoldberg/console-fail-test/issues/574)) ([97346e1](https://github.com/JoshuaKGoldberg/console-fail-test/commit/97346e19ecf93b0c4fd0da4c94392174d8020077)), closes [#531](https://github.com/JoshuaKGoldberg/console-fail-test/issues/531)
- use public-facing Vitest spy mock functions ([#205](https://github.com/JoshuaKGoldberg/console-fail-test/issues/205)) ([29a8d50](https://github.com/JoshuaKGoldberg/console-fail-test/commit/29a8d50af467e2a80e5406027c7bc4cd6e8320bc))

### Features

- added Vitest support ([#203](https://github.com/JoshuaKGoldberg/console-fail-test/issues/203)) ([a77f9b0](https://github.com/JoshuaKGoldberg/console-fail-test/commit/a77f9b0deed60293d6c2b73167c74922c50ca861))
