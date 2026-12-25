# @cfx-kit/react-utils

## 0.0.71

### Patch Changes

- Updated dependencies [dd1d943]
  - @cfx-kit/dapp-utils@1.0.0

## 0.0.70

### Patch Changes

- 8a5fd72: Rebuild the SDK packages with tsup 8, update dependencies to address security advisories, and remove unused dependencies.
  - `@cfx-kit/dapp-utils` updates `lodash-es` to `^4.18.1` and removes the unused `@cfx-kit/utils` dependency and its bundling rule.
  - `@cfx-kit/react-utils` updates `lodash-es` to `^4.18.1` and drops `recoil-nexus`.
  - `@cfx-kit/ui-components` drops the `@zag-js/select` peer dependency.
  - `@cfx-kit/dapp-components` removes `@types/minimatch` and the unused bundling rule for `@cfx-kit/utils`.
  - `@cfx-kit/utils` removes unused catch bindings in `isDOMElement` and `waitAsyncResult` and uses TypeScript inference for the `isFunction` type guard.

- Updated dependencies [8a5fd72]
  - @cfx-kit/dapp-utils@0.2.16
  - @cfx-kit/utils@0.0.12

## 0.0.69

### Patch Changes

- Updated dependencies [ad717fd]
  - @cfx-kit/dapp-utils@0.2.15

## 0.0.68

### Patch Changes

- 1481271: Update package metadata URLs and adjust workflow permissions for npm OIDC publishing
- Updated dependencies [1481271]
  - @cfx-kit/dapp-utils@0.2.14
  - @cfx-kit/utils@0.0.11

## 0.0.67

### Patch Changes

- Updated dependencies
  - @cfx-kit/dapp-utils@0.2.13

## 0.0.66

### Patch Changes

- AccountManage addChain util

## 0.0.65

### Patch Changes

- add useWalletProvider hook

## 0.0.64

### Patch Changes

- compatible for dist
- Updated dependencies
  - @cfx-kit/dapp-utils@0.2.12
  - @cfx-kit/utils@0.0.10

## 0.0.63

### Patch Changes

- change build method
- Updated dependencies
  - @cfx-kit/dapp-utils@0.2.11
  - @cfx-kit/utils@0.0.9

## 0.0.62

### Patch Changes

- update package.json
- Updated dependencies
  - @cfx-kit/dapp-utils@0.2.10
  - @cfx-kit/utils@0.0.8

## 0.0.61

### Patch Changes

- update publishConfig
- Updated dependencies
  - @cfx-kit/dapp-utils@0.2.9
  - @cfx-kit/utils@0.0.7

## 0.0.60

### Patch Changes

- add exports in package.json
- Updated dependencies
  - @cfx-kit/dapp-utils@0.2.8
  - @cfx-kit/utils@0.0.6

## 0.0.59

### Patch Changes

- createContract use viem instead of ethers
- Updated dependencies
  - @cfx-kit/dapp-utils@0.2.7

## 0.0.58

### Patch Changes

- AccountManagePlugin add split builds

## 0.0.57

### Patch Changes

- Updated dependencies
  - @cfx-kit/dapp-utils@0.2.6

## 0.0.56

### Patch Changes

- fix MetaMask wallet-connect bug

## 0.0.55

### Patch Changes

- AccountManage upgrade use-wallet-react

## 0.0.54

### Patch Changes

- fix: AccountManage register keplar

## 0.0.53

### Patch Changes

- fix: AccountManage wallet-connect status

## 0.0.52

### Patch Changes

- fix: AccountManage WalletConnect Plugin status

## 0.0.51

### Patch Changes

- fix: AccountManage useCurrentWallet bug

## 0.0.50

### Patch Changes

- feat: AccountManage support useWalletIcon

## 0.0.49

### Patch Changes

- AccountManage add state:accounts

## 0.0.48

### Patch Changes

- AccountManage support register 6963 wallet

## 0.0.47

### Patch Changes

- Updated dependencies
  - @cfx-kit/dapp-utils@0.2.5

## 0.0.46

### Patch Changes

- AccountManage allow disconnect provider

## 0.0.45

### Patch Changes

- update use-wallet version

## 0.0.44

### Patch Changes

- fix(wallet-connect): should set session to undefined while user disconnect in wallet

## 0.0.43

### Patch Changes

- update use-wallet

## 0.0.42

### Patch Changes

- d85759d: update use-wallet-react version

## 0.0.41

### Patch Changes

- Update wallet-connect version

## 0.0.40

### Patch Changes

- (AccountManage): add useRegisteredWallets method

## 0.0.39

### Patch Changes

- update @cfxjs/use-wallet-react version

## 0.0.38

### Patch Changes

- Updated dependencies
  - @cfx-kit/dapp-utils@0.2.4

## 0.0.37

### Patch Changes

- Updated dependencies
  - @cfx-kit/dapp-utils@0.2.3

## 0.0.36

### Patch Changes

- Updated dependencies [f10bcb6]
  - @cfx-kit/dapp-utils@0.2.2

## 0.0.35

### Patch Changes

- separate WalletConnectHelper

## 0.0.34

### Patch Changes

- Update AccountManage
- Updated dependencies
  - @cfx-kit/dapp-utils@0.2.1

## 0.0.33

### Patch Changes

- Updated dependencies
  - @cfx-kit/dapp-utils@0.2.0

## 0.0.32

### Patch Changes

- Updated dependencies [b0589df]
  - @cfx-kit/dapp-utils@0.1.9

## 0.0.31

### Patch Changes

- Updated dependencies [2e2562c]
  - @cfx-kit/dapp-utils@0.1.8

## 0.0.30

### Patch Changes

- Updated dependencies [7e26b49]
  - @cfx-kit/dapp-utils@0.1.7

## 0.0.29

### Patch Changes

- fix useClickAway hook

## 0.0.28

### Patch Changes

- feat: add hooks/index.ts

## 0.0.27

### Patch Changes

- feat: add useClickAway
- Updated dependencies
  - @cfx-kit/dapp-utils@0.1.6

## 0.0.26

### Patch Changes

- support method
- Updated dependencies
  - @cfx-kit/dapp-utils@0.1.5

## 0.0.25

### Patch Changes

- return undefined while get tokenuri failed
- Updated dependencies
  - @cfx-kit/dapp-utils@0.1.4

## 0.0.24

### Patch Changes

- optimize fetchNFTMetadata
- Updated dependencies
  - @cfx-kit/dapp-utils@0.1.3

## 0.0.23

### Patch Changes

- Updated dependencies
  - @cfx-kit/dapp-utils@0.1.2

## 0.0.22

### Patch Changes

- Updated dependencies
  - @cfx-kit/dapp-utils@0.1.1

## 0.0.21

### Patch Changes

- Updated dependencies
  - @cfx-kit/dapp-utils@0.1.0

## 0.0.20

### Patch Changes

- Restore wallet-connect build config

## 0.0.19

### Patch Changes

- devDependencies

## 0.0.18

### Patch Changes

- bundle wallet-connect

## 0.0.17

### Patch Changes

- account-manage support balance & status

## 0.0.16

### Patch Changes

- Updated dependencies
  - @cfx-kit/dapp-utils@0.0.23

## 0.0.14

### Patch Changes

- Updated dependencies
  - @cfx-kit/dapp-utils@0.0.22

# @cfx-kit/react-utils

## 0.0.14

### Patch Changes

- Updated dependencies
  - @cfx-kit/dapp-utils@0.0.21

## 0.0.13

### Patch Changes

- Updated dependencies
  - @cfx-kit/dapp-utils@0.0.20

## 0.0.12

### Patch Changes

- Updated dependencies
  - @cfx-kit/dapp-utils@0.0.19

## 0.0.11

### Patch Changes

- add ethers peerDependency

## 0.0.10

### Patch Changes

- add approve logic
- Updated dependencies
  - @cfx-kit/dapp-utils@0.0.18

## 0.0.9

### Patch Changes

- Updater

## 0.0.8

### Patch Changes

- update

## 0.0.7

### Patch Changes

- update

## 0.0.6

### Patch Changes

- Update

## 0.0.5

### Patch Changes

- Update AccountManage

## 0.0.4

### Patch Changes

- update

## 0.0.3

### Patch Changes

- update

## 0.0.2

### Patch Changes

- 4a125d4: Add Spin Component and renderReactNode util

## 0.0.1

### Patch Changes

- Init test
