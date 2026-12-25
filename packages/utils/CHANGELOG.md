# @cfx-kit/utils

## 0.0.12

### Patch Changes

- 8a5fd72: Rebuild the SDK packages with tsup 8, update dependencies to address security advisories, and remove unused dependencies.
  - `@cfx-kit/dapp-utils` updates `lodash-es` to `^4.18.1` and removes the unused `@cfx-kit/utils` dependency and its bundling rule.
  - `@cfx-kit/react-utils` updates `lodash-es` to `^4.18.1` and drops `recoil-nexus`.
  - `@cfx-kit/ui-components` drops the `@zag-js/select` peer dependency.
  - `@cfx-kit/dapp-components` removes `@types/minimatch` and the unused bundling rule for `@cfx-kit/utils`.
  - `@cfx-kit/utils` removes unused catch bindings in `isDOMElement` and `waitAsyncResult` and uses TypeScript inference for the `isFunction` type guard.

## 0.0.11

### Patch Changes

- 1481271: Update package metadata URLs and adjust workflow permissions for npm OIDC publishing

## 0.0.10

### Patch Changes

- compatible for dist

## 0.0.9

### Patch Changes

- change build method

## 0.0.8

### Patch Changes

- update package.json

## 0.0.7

### Patch Changes

- update publishConfig

## 0.0.6

### Patch Changes

- add exports in package.json

## 0.0.5

### Patch Changes

- update utils version

## 0.0.4

### Patch Changes

- Update

## 0.0.3

### Patch Changes

- update

## 0.0.2

### Patch Changes

- update utils/is

## 0.0.1

### Patch Changes

- Init test
