---
'@cfx-kit/dapp-components': patch
'@cfx-kit/dapp-utils': patch
'@cfx-kit/react-utils': patch
'@cfx-kit/ui-components': patch
'@cfx-kit/utils': patch
---

Rebuild the SDK packages with tsup 8, update dependencies to address security advisories, and remove unused dependencies.

- `@cfx-kit/dapp-utils` updates `lodash-es` to `^4.18.1` and removes the unused `@cfx-kit/utils` dependency and its bundling rule.
- `@cfx-kit/react-utils` updates `lodash-es` to `^4.18.1` and drops `recoil-nexus`.
- `@cfx-kit/ui-components` drops the `@zag-js/select` peer dependency.
- `@cfx-kit/dapp-components` removes `@types/minimatch` and the unused bundling rule for `@cfx-kit/utils`.
- `@cfx-kit/utils` removes unused catch bindings in `isDOMElement` and `waitAsyncResult` and uses TypeScript inference for the `isFunction` type guard.
