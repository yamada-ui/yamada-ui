# @yamada-ui/utils

## 2.4.1

### Patch Changes

- [#8117](https://github.com/yamada-ui/yamada-ui/pull/8117) [`2de8b38`](https://github.com/yamada-ui/yamada-ui/commit/2de8b38517912586336fbce7c635e5c919d083ee) Thanks [@dependabot](https://github.com/apps/dependabot)! - Updated dependencies.

## 2.4.0

### Minor Changes

- [#8090](https://github.com/yamada-ui/yamada-ui/pull/8090) [`f14d4f6`](https://github.com/yamada-ui/yamada-ui/commit/f14d4f690736d6dfdb0b7fd916fa7d4d17b867b8) Thanks [@hirotomoyamada](https://github.com/hirotomoyamada)! - Add the `isComposing` utility.

## 2.3.0

### Minor Changes

- [#8006](https://github.com/yamada-ui/yamada-ui/pull/8006) [`7346221`](https://github.com/yamada-ui/yamada-ui/commit/73462214865f9dcfd2543ffbdb371415e41e2ae1) Thanks [@hirotomoyamada](https://github.com/hirotomoyamada)! - Add `has` to check whether any specified object key exists or has a truthy value.

## 2.2.0

### Minor Changes

- [#7946](https://github.com/yamada-ui/yamada-ui/pull/7946) [`a9d09ad`](https://github.com/yamada-ui/yamada-ui/commit/a9d09ad9a4c539065e4e7b7abcd1b5a719ca051f) Thanks [@hirotomoyamada](https://github.com/hirotomoyamada)! - Add deduplication of whitespace-separated tokens to the `cx` function.

### Patch Changes

- [#7895](https://github.com/yamada-ui/yamada-ui/pull/7895) [`8f82f01`](https://github.com/yamada-ui/yamada-ui/commit/8f82f01aa27305bbd2506440217c8e9b2e7e73f4) Thanks [@dependabot](https://github.com/apps/dependabot)! - Add the `ToFunction` utility type to convert each union member into a zero-argument function type.

## 2.1.7

### Patch Changes

- [#7874](https://github.com/yamada-ui/yamada-ui/pull/7874) [`1917766`](https://github.com/yamada-ui/yamada-ui/commit/1917766c4df9491f8618f62d5637969cf63073b6) Thanks [@hirotomoyamada](https://github.com/hirotomoyamada)! - Standardize type definition filenames on `*.type.ts`, including the CLI token generator's default output; rename existing generated files and update references, or pass `--out` with the previous filename to preserve it.

- [#7869](https://github.com/yamada-ui/yamada-ui/pull/7869) [`564930f`](https://github.com/yamada-ui/yamada-ui/commit/564930fcf5a2d1edd3370efeec26ba45ea35ae5c) Thanks [@taroj1205](https://github.com/taroj1205)! - Infer shape callback parameters from the callable arm of ActiveShape and share the extraction helper as FunctionOf so registry-copied chart sources typecheck under TypeScript 5.

## 2.1.6

### Patch Changes

- [#7784](https://github.com/yamada-ui/yamada-ui/pull/7784) [`bbeeecb`](https://github.com/yamada-ui/yamada-ui/commit/bbeeecb9005c82cd4234c90b2219414c6587e8e9) Thanks [@hirotomoyamada](https://github.com/hirotomoyamada)! - Fix Path to include array and object keys.

- [#7787](https://github.com/yamada-ui/yamada-ui/pull/7787) [`c1d56b6`](https://github.com/yamada-ui/yamada-ui/commit/c1d56b6ec94a54575ca527cf336e2116d461d563) Thanks [@hirotomoyamada](https://github.com/hirotomoyamada)! - Fix NumberInput mouse wheel updates for focused inputs inside Shadow DOM.

- [#7786](https://github.com/yamada-ui/yamada-ui/pull/7786) [`018cc36`](https://github.com/yamada-ui/yamada-ui/commit/018cc36de2528c721e7d758e1c5d6fff42ea027b) Thanks [@hirotomoyamada](https://github.com/hirotomoyamada)! - Fix focus management inside Shadow DOM.

- [#7788](https://github.com/yamada-ui/yamada-ui/pull/7788) [`546d65e`](https://github.com/yamada-ui/yamada-ui/commit/546d65e5650df827f037d8637c190ce09620e190) Thanks [@hirotomoyamada](https://github.com/hirotomoyamada)! - Fix Editable focus cleanup in Shadow DOM.

## 2.1.5

### Patch Changes

- [#7746](https://github.com/yamada-ui/yamada-ui/pull/7746) [`77354be`](https://github.com/yamada-ui/yamada-ui/commit/77354bec8d9495b40d550b7a84c27fb36a7e239b) Thanks [@dependabot](https://github.com/apps/dependabot)! - Updated dependencies.

- [#7747](https://github.com/yamada-ui/yamada-ui/pull/7747) [`29c1dc4`](https://github.com/yamada-ui/yamada-ui/commit/29c1dc44353e6ad9fee2da36c8cddc5fd9df5315) Thanks [@dependabot](https://github.com/apps/dependabot)! - Remove unnecessary type assertions.

## 2.1.4

### Patch Changes

- [#7714](https://github.com/yamada-ui/yamada-ui/pull/7714) [`3da9bbb`](https://github.com/yamada-ui/yamada-ui/commit/3da9bbbd8fcc58e91658dd037a9183b9a10e9045) Thanks [@hirotomoyamada](https://github.com/hirotomoyamada)! - Apply consistent curly style across published packages.

## 2.1.3

### Patch Changes

- [#6898](https://github.com/yamada-ui/yamada-ui/pull/6898) [`94e99c9`](https://github.com/yamada-ui/yamada-ui/commit/94e99c9a24b47a34359dd93db6b3050e49ccbcd1) Thanks [@hirotomoyamada](https://github.com/hirotomoyamada)! - Formatted code.

## 2.1.2

### Patch Changes

- [#6201](https://github.com/yamada-ui/yamada-ui/pull/6201) [`eaddd11`](https://github.com/yamada-ui/yamada-ui/commit/eaddd1185085d2eaa11e8a12416b0e4e8acbef5c) Thanks [@hirotomoyamada](https://github.com/hirotomoyamada)! - Updated `isObject` to use loose equality for nullish check.

- [#6239](https://github.com/yamada-ui/yamada-ui/pull/6239) [`d28fc6e`](https://github.com/yamada-ui/yamada-ui/commit/d28fc6e2105a859e133b0f6290f2ae73c461e875) Thanks [@hirotomoyamada](https://github.com/hirotomoyamada)! - Added `match` function.

- [#6244](https://github.com/yamada-ui/yamada-ui/pull/6244) [`8abe31f`](https://github.com/yamada-ui/yamada-ui/commit/8abe31fead60b0928d59e0adc4e30cb3b83e22b3) Thanks [@hirotomoyamada](https://github.com/hirotomoyamada)! - Made the `value` parameter of `setAttribute` optional.

## 2.1.1

### Patch Changes

- [#6107](https://github.com/yamada-ui/yamada-ui/pull/6107) [`4810a66`](https://github.com/yamada-ui/yamada-ui/commit/4810a66dc37e070688d6b2cdacf11663d06edbd5) Thanks [@hirotomoyamada](https://github.com/hirotomoyamada)! - Formatted code.

- [#6098](https://github.com/yamada-ui/yamada-ui/pull/6098) [`0726312`](https://github.com/yamada-ui/yamada-ui/commit/0726312c56452f71a2ff6232abb9a790de22cd45) Thanks [@taroj1205](https://github.com/taroj1205)! - Added a shared `wait` utility and updated internal consumers to use the same implementation.

- [#6111](https://github.com/yamada-ui/yamada-ui/pull/6111) [`f1308df`](https://github.com/yamada-ui/yamada-ui/commit/f1308df90c8557ca6aebe575d0716e2dfaa7095f) Thanks [@hirotomoyamada](https://github.com/hirotomoyamada)! - Updated dependencies.

- [#6086](https://github.com/yamada-ui/yamada-ui/pull/6086) [`8d54c60`](https://github.com/yamada-ui/yamada-ui/commit/8d54c60d3139db0149ed07f37d3d4cb951c7a2e7) Thanks [@hirotomoyamada](https://github.com/hirotomoyamada)! - Modified the `cx` function to return `undefined` when the return value would otherwise be an empty string. This is necessary to remove unnecessary attributes from elements.

## 2.1.0

### Minor Changes

- [#5761](https://github.com/yamada-ui/yamada-ui/pull/5761) [`4cddce4`](https://github.com/yamada-ui/yamada-ui/commit/4cddce463ac97ebc6e9d5bb835e1a19bd008f14d) Thanks [@hirotomoyamada](https://github.com/hirotomoyamada)! - Added `extractFlatObject` function.

- [#5761](https://github.com/yamada-ui/yamada-ui/pull/5761) [`4cddce4`](https://github.com/yamada-ui/yamada-ui/commit/4cddce463ac97ebc6e9d5bb835e1a19bd008f14d) Thanks [@hirotomoyamada](https://github.com/hirotomoyamada)! - Added `extractObject` function.

### Patch Changes

- [#5743](https://github.com/yamada-ui/yamada-ui/pull/5743) [`c6427ff`](https://github.com/yamada-ui/yamada-ui/commit/c6427ff7e732e9c9ebab5bff845ba717c6024b36) Thanks [@hirotomoyamada](https://github.com/hirotomoyamada)! - Formatted codes.

- [#5761](https://github.com/yamada-ui/yamada-ui/pull/5761) [`4cddce4`](https://github.com/yamada-ui/yamada-ui/commit/4cddce463ac97ebc6e9d5bb835e1a19bd008f14d) Thanks [@hirotomoyamada](https://github.com/hirotomoyamada)! - Modified `splitChildren` to return the matched elements as an array.

## 2.0.6

### Patch Changes

- [#5706](https://github.com/yamada-ui/yamada-ui/pull/5706) [`1b12488`](https://github.com/yamada-ui/yamada-ui/commit/1b1248801bd5229913975da1d84e1b27661acbad) Thanks [@hirotomoyamada](https://github.com/hirotomoyamada)! - Updated dependencies.

## 2.0.5

### Patch Changes

- [#5632](https://github.com/yamada-ui/yamada-ui/pull/5632) [`b31a9e6`](https://github.com/yamada-ui/yamada-ui/commit/b31a9e6c1555a1cb0f05d735cc9591f44ad0485b) Thanks [@hirotomoyamada](https://github.com/hirotomoyamada)! - Adjusted `cx` parameter to accept `null` values.

- [#5632](https://github.com/yamada-ui/yamada-ui/pull/5632) [`414ff70`](https://github.com/yamada-ui/yamada-ui/commit/414ff70331a844e1c2d94a09c8af451c3fe36c27) Thanks [@hirotomoyamada](https://github.com/hirotomoyamada)! - Fixed a bug where `setAttribute` was overwriting existing values.

## 2.0.4

### Patch Changes

- [#5495](https://github.com/yamada-ui/yamada-ui/pull/5495) [`371fedb`](https://github.com/yamada-ui/yamada-ui/commit/371fedbc66a67ee69d2bcc1a51d2b94ebd26d0ab) Thanks [@hirotomoyamada](https://github.com/hirotomoyamada)! - Added fallback options to browser checks.

## 2.0.3

### Patch Changes

- [#5313](https://github.com/yamada-ui/yamada-ui/pull/5313) [`db5c713`](https://github.com/yamada-ui/yamada-ui/commit/db5c713c8c4df48257349d32d605e44ffb959d23) Thanks [@hirotomoyamada](https://github.com/hirotomoyamada)! - Enhanced color calculation functions to allow for more type flexibility.

## 2.0.2

### Patch Changes

- [#5415](https://github.com/yamada-ui/yamada-ui/pull/5415) [`e75d02b`](https://github.com/yamada-ui/yamada-ui/commit/e75d02b33e0be9b5ca47ff34c8f97d86472d5960) Thanks [@hirotomoyamada](https://github.com/hirotomoyamada)! - Rename `mergeOptions` to `MergeOptions`.

## 2.0.1

### Patch Changes

- [`206a107`](https://github.com/yamada-ui/yamada-ui/commit/206a1076dae41d537ca305c71b9ca337a1394696) Thanks [@hirotomoyamada](https://github.com/hirotomoyamada)! - Visit the [Migration Guide](https://yamada-ui.com/docs/get-started/migration).

## 2.0.0

### Major Changes

- [`2c21776`](https://github.com/yamada-ui/yamada-ui/commit/2c217768cd7b50f447831bd8e778fe74675b1598) Thanks [@hirotomoyamada](https://github.com/hirotomoyamada)! - Visit the [Migration Guide](https://yamada-ui.com/docs/get-started/migration).
