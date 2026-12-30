# @cfx-kit/ui-components

## 1.0.0

### Major Changes

- 7373968: Replace Zag with Radix UI compound components, rename `Modal` to `Dialog`, switch to declarative Toasts and make Pagination self-contained. Applications must provide both `react` and `react-dom` 18. See the [migration guide](./MIGRATION.md) for API changes, type exports and stylesheet imports.

## 0.0.25

### Patch Changes

- 8a5fd72: Rebuild the SDK packages with tsup 8, update dependencies to address security advisories, and remove unused dependencies.
  - `@cfx-kit/dapp-utils` updates `lodash-es` to `^4.18.1` and removes the unused `@cfx-kit/utils` dependency and its bundling rule.
  - `@cfx-kit/react-utils` updates `lodash-es` to `^4.18.1` and drops `recoil-nexus`.
  - `@cfx-kit/ui-components` drops the `@zag-js/select` peer dependency.
  - `@cfx-kit/dapp-components` removes `@types/minimatch` and the unused bundling rule for `@cfx-kit/utils`.
  - `@cfx-kit/utils` removes unused catch bindings in `isDOMElement` and `waitAsyncResult` and uses TypeScript inference for the `isFunction` type guard.

## 0.0.24

### Patch Changes

- 1481271: Update package metadata URLs and adjust workflow permissions for npm OIDC publishing

## 0.0.23

### Patch Changes

- compatible for dist

## 0.0.22

### Patch Changes

- change build method

## 0.0.21

### Patch Changes

- update package.json

## 0.0.20

### Patch Changes

- update publishConfig

## 0.0.19

### Patch Changes

- add exports in package.json

## 0.0.18

### Patch Changes

- tooltip support portalled

## 0.0.17

### Patch Changes

- update pagination

## 0.0.16

### Patch Changes

- update dependecne

## 0.0.15

### Patch Changes

- update zagjs

## 0.0.14

### Patch Changes

- Update ts

## 0.0.13

### Patch Changes

- update

## 0.0.12

### Patch Changes

- Update Popper

## 0.0.11

### Patch Changes

- Update Modal & Popover

## 0.0.10

### Patch Changes

- Update Select

## 0.0.9

### Patch Changes

- update Select

## 0.0.8

### Patch Changes

- update Pagination

## 0.0.7

### Patch Changes

- update Pagination

## 0.0.6

### Patch Changes

- update

## 0.0.5

### Patch Changes

- update

## 0.0.4

### Patch Changes

- Fix Publish

## 0.0.3

### Patch Changes

- Add Tooltip & Popover

## 0.0.2

### Patch Changes

- 4a125d4: Add Spin Component and renderReactNode util

## 0.0.1

### Patch Changes

- Init test
