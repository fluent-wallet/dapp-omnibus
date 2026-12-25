# @cfx-kit/dapp-utils

## 1.0.0

### Major Changes

- dd1d943: **Breaking change for RPC method selection**

  When you omit `method`, the RPC hostname determines the default. This affects `fetchChain`, `createFetchChain`, `fetchChainBatch`, both Multicall helpers, and contract reads through `fetchNFTMetadata`.
  - Under `confluxrpc.com` and `confluxrpc.org`, node names ending in `main` or `test` (including regional variants such as `cfxmain-china`) select `cfx_call`. Nested subdomains are supported.
  - Nodes beginning with `evm`, including `evmtest.confluxrpc.com`, select `eth_call`. Other unrecognized hosts also default to `eth_call`.
  - When using Ky's `prefixUrl`, the prefix determines the request hostname.

  If your proxy embeds the upstream node in the path or query string, check your method before upgrading. For example, `https://rpc.example.org/main.confluxrpc.com` now defaults to `eth_call`. Earlier versions inferred `cfx_call` from the path.

  For a custom Core Space endpoint or proxy, pass `method: 'cfx_call'` explicitly. For eSpace, pass `method: 'eth_call'`. In a batch, set `method` on each RPC item. For Multicall, set it on the call or factory so the block tag follows the selected method (`latest_state` for Core Space and `latest` for eSpace).

  ```ts
  await fetchChain({ url: proxyUrl, method: 'cfx_call', params: [call, 'latest_state'] });
  const multicall = createFetchChainMulticall({ url: proxyUrl, method: 'cfx_call', multicallContractAddress });
  ```

  **RPC cache isolation**

  Concurrent requests and throttled results now use the RPC endpoint, including `prefixUrl`, path and query parameters, in the default cache key. This prevents identical calls on different networks from sharing results. An explicit `key` still overrides the default, so include the network in custom keys when switching networks.

## 0.2.16

### Patch Changes

- 8a5fd72: Rebuild the SDK packages with tsup 8, update dependencies to address security advisories, and remove unused dependencies.
  - `@cfx-kit/dapp-utils` updates `lodash-es` to `^4.18.1` and removes the unused `@cfx-kit/utils` dependency and its bundling rule.
  - `@cfx-kit/react-utils` updates `lodash-es` to `^4.18.1` and drops `recoil-nexus`.
  - `@cfx-kit/ui-components` drops the `@zag-js/select` peer dependency.
  - `@cfx-kit/dapp-components` removes `@types/minimatch` and the unused bundling rule for `@cfx-kit/utils`.
  - `@cfx-kit/utils` removes unused catch bindings in `isDOMElement` and `waitAsyncResult` and uses TypeScript inference for the `isFunction` type guard.

## 0.2.15

### Patch Changes

- ad717fd: feat: optimize getIPFSGateway type

## 0.2.14

### Patch Changes

- 1481271: Update package metadata URLs and adjust workflow permissions for npm OIDC publishing
- Updated dependencies [1481271]
  - @cfx-kit/utils@0.0.11

## 0.2.13

### Patch Changes

- feat: optimize nft metadata ipfs gateway

## 0.2.12

### Patch Changes

- compatible for dist
- Updated dependencies
  - @cfx-kit/utils@0.0.10

## 0.2.11

### Patch Changes

- change build method
- Updated dependencies
  - @cfx-kit/utils@0.0.9

## 0.2.10

### Patch Changes

- update package.json
- Updated dependencies
  - @cfx-kit/utils@0.0.8

## 0.2.9

### Patch Changes

- update publishConfig
- Updated dependencies
  - @cfx-kit/utils@0.0.7

## 0.2.8

### Patch Changes

- add exports in package.json
- Updated dependencies
  - @cfx-kit/utils@0.0.6

## 0.2.7

### Patch Changes

- createContract use viem instead of ethers

## 0.2.6

### Patch Changes

- feat(dapp-utils): add getMappedESpaceAddress

## 0.2.5

### Patch Changes

- createContract add rpcUrl param

## 0.2.4

### Patch Changes

- export type

## 0.2.3

### Patch Changes

- export isAddressEqual

## 0.2.2

### Patch Changes

- f10bcb6: add isAddressEqual util

## 0.2.1

### Patch Changes

- Update AccountManage

## 0.2.0

### Minor Changes

- Update transaction action

## 0.1.9

### Patch Changes

- b0589df: add getCoreHexAddressType function to get core hex address type

## 0.1.8

### Patch Changes

- 2e2562c: add result cache to isBase32Address isHexAddress encode decode function

## 0.1.7

### Patch Changes

- 7e26b49: feat: update shortenAddress

## 0.1.6

### Patch Changes

- feat: add useClickAway

## 0.1.5

### Patch Changes

- support method

## 0.1.4

### Patch Changes

- return undefined while get tokenuri failed

## 0.1.3

### Patch Changes

- optimize fetchNFTMetadata

## 0.1.2

### Patch Changes

- add fetchNFTMetadata

## 0.1.1

### Patch Changes

- fix fetchChain error handle

## 0.1.0

### Minor Changes

- In order to accommodate multiple clients when parsing actions, the UI is passed in from the client.

## 0.0.23

### Patch Changes

- fetchChainMulticall add key param

## 0.0.22

### Patch Changes

- update LocalStorage-Enhance

# @cfx-kit/dapp-utils

## 0.0.21

### Patch Changes

- update LocalStorage-Enhance

## 0.0.20

### Patch Changes

- q

## 0.0.19

### Patch Changes

- fetch util add fetchChainBatch & fetchChainMulticall

## 0.0.18

### Patch Changes

- add approve logic

## 0.0.17

### Patch Changes

- Updated dependencies
  - @cfx-kit/utils@0.0.5

## 0.0.16

### Patch Changes

- Update Contract type

## 0.0.15

### Patch Changes

- add address Utils

## 0.0.14

### Patch Changes

- fetch export withInitCache

## 0.0.13

### Patch Changes

- wq!

## 0.0.12

### Patch Changes

- Updated dependencies
  - @cfx-kit/utils@0.0.4

## 0.0.11

### Patch Changes

- update
- Updated dependencies
  - @cfx-kit/utils@0.0.3

## 0.0.10

### Patch Changes

- Update

## 0.0.9

### Patch Changes

- dapp-utils

## 0.0.8

### Patch Changes

- Updated dependencies
  - @cfx-kit/utils@0.0.2

## 0.0.7

### Patch Changes

- update

## 0.0.6

### Patch Changes

- Change depependencies external

## 0.0.5

### Patch Changes

- add address util

## 0.0.4

### Patch Changes

- fix fetch

## 0.0.3

### Patch Changes

- add createContract util

## 0.0.2

### Patch Changes

- 45c3ace: Add account-avtar generate util

## 0.0.1

### Patch Changes

- Init test
- Updated dependencies
  - @cfx-kit/utils@0.0.1
