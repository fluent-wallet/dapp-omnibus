---
'@cfx-kit/dapp-utils': major
---

**Breaking change for RPC method selection**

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
