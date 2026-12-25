import { encodeAbiParameters, zeroAddress } from 'viem';
import { afterEach, expect, test, vi } from 'vitest';
import { createFetchChainMulticall, fetchChain, fetchChainBatch } from '../fetchChain';

vi.mock('localstorage-enhance', () => ({ default: {} }));

afterEach(() => {
  vi.restoreAllMocks();
});

function mockRpcFetch(echo: 'method' | 'url') {
  return vi.fn(async (input: RequestInfo, init?: RequestInit) => {
    const request = new Request(input, init);
    const body = await request.json();
    const reply = ({ id, method }: { id: number; method: string }) => ({
      jsonrpc: '2.0',
      id,
      result: echo === 'method' ? method : request.url,
    });
    return Response.json(Array.isArray(body) ? body.map(reply) : reply(body));
  });
}

const options = { fetch: mockRpcFetch('method') };

test.each([
  ['https://main.confluxrpc.com', 'cfx_call'],
  ['https://test.confluxrpc.com', 'cfx_call'],
  ['https://cfxtest.confluxrpc.com', 'cfx_call'],
  ['https://east.main.confluxrpc.com:8443/rpc', 'cfx_call'],
  ['https://private-test.confluxrpc.com', 'cfx_call'],
  ['https://cfxmain-china.confluxrpc.com', 'cfx_call'],
  ['https://TEST.confluxrpc.org', 'cfx_call'],
  ['https://evmtest.confluxrpc.com', 'eth_call'],
  ['https://evmmain-global.confluxrpc.com', 'eth_call'],
  ['https://rpc.example.org/main.confluxrpc.com', 'eth_call'],
  ['https://rpc.example.org/?node=test.confluxrpc.com', 'eth_call'],
  ['https://main.confluxrpc.com.example.org', 'eth_call'],
])('infers the method for %s', async (url, expected) => {
  expect(await fetchChain({ url, options, throttle: false })).toBe(expected);
});

test('uses the prefix hostname and respects explicit methods on individual batch items', async () => {
  const result = await fetchChainBatch({
    url: 'rpc',
    options: { ...options, prefixUrl: 'https://test.confluxrpc.com' },
    rpcs: [{}, { method: 'eth_call' }, { method: 'cfx_getStatus' }],
  });
  expect(result).toEqual(['cfx_call', 'eth_call', 'cfx_getStatus']);
});

test('respects an explicit method on a custom Core Space proxy', async () => {
  const method = await fetchChain({ url: 'https://rpc.example.org', method: 'cfx_call', options, throttle: false });
  expect(method).toBe('cfx_call');
});

test('coalesces concurrent calls only within the same RPC endpoint even with throttling disabled', async () => {
  const fetch = mockRpcFetch('url');
  const main = 'https://evm.confluxrpc.com/';
  const testnet = 'https://evmtest.confluxrpc.com/';
  const call = (url: string) => fetchChain({ url, params: [{ to: zeroAddress }, 'latest'], options: { fetch }, throttle: false });

  expect(await Promise.all([call(main), call(testnet), call(main)])).toEqual([main, testnet, main]);
  expect(fetch).toHaveBeenCalledTimes(2);
});

test('isolates concurrent batches by prefixUrl including its path', async () => {
  const fetch = mockRpcFetch('url');
  const batch = (prefixUrl: string | URL) => fetchChainBatch({ url: 'rpc', rpcs: [{ method: 'eth_call' }], options: { fetch, prefixUrl }, throttle: false });

  const main = 'https://proxy.example.org/main';
  const testnet = 'https://proxy.example.org/test';
  const results = await Promise.all([batch(main), batch(new URL(testnet)), batch(`${main}/`)]);
  expect(results).toEqual([[`${main}/rpc`], [`${testnet}/rpc`], [`${main}/rpc`]]);
  expect(fetch).toHaveBeenCalledTimes(2);
});

test('isolates throttled calls by network query parameters', async () => {
  const fetch = mockRpcFetch('url');
  const url = 'https://proxy.example.org/rpc';
  const call = (network: string) =>
    fetchChain({ url, method: 'eth_chainId', options: { fetch, searchParams: new URLSearchParams({ network }) }, throttle: 60_000 });

  expect(await call('main')).toBe(`${url}?network=main`);
  expect(await call('test')).toBe(`${url}?network=test`);
  expect(await call('main')).toBe(`${url}?network=main`);
  expect(fetch).toHaveBeenCalledTimes(2);
});

test('isolates throttled named batches by path under a shared prefix', async () => {
  const fetch = mockRpcFetch('url');
  const prefixUrl = 'https://proxy.example.org/';
  const batch = (url: string) => fetchChainBatch({ url, rpcs: { chain: { method: 'eth_chainId' } }, options: { fetch, prefixUrl }, throttle: 60_000 });

  expect(await batch('main')).toEqual({ chain: `${prefixUrl}main` });
  expect(await batch('test')).toEqual({ chain: `${prefixUrl}test` });
  expect(await batch('main')).toEqual({ chain: `${prefixUrl}main` });
  expect(fetch).toHaveBeenCalledTimes(2);
});

test('honors an explicit cache key shared by two endpoints', async () => {
  const fetch = mockRpcFetch('url');
  const call = (url: string) => fetchChain({ url, key: 'shared-rpc-result', options: { fetch }, throttle: false });
  const primary = 'https://rpc.example.org/primary';

  expect(await Promise.all([call(primary), call('https://rpc.example.org/backup')])).toEqual([primary, primary]);
  expect(fetch).toHaveBeenCalledTimes(1);
});

test.each([
  ['https://evmtest.confluxrpc.com', undefined, 'eth_call', 'latest'],
  ['https://cfxtest.confluxrpc.com', undefined, 'cfx_call', 'latest_state'],
  ['https://rpc.example.org', 'cfx_call', 'cfx_call', 'latest_state'],
] as const)('pairs the Multicall method and block tag for %s', async (url, method, expectedMethod, expectedBlock) => {
  const result = encodeAbiParameters([{ type: 'uint256' }, { type: 'bytes[]' }], [1n, ['0x1234']]);
  const recordCall = vi.fn();
  vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
    const body = await new Request(input, init).json();
    recordCall(body.method, body.params[1]);
    return Response.json({ jsonrpc: '2.0', id: body.id, result });
  });

  const multicall = createFetchChainMulticall({ url, method, multicallContractAddress: zeroAddress });
  await multicall({ data: [{ contractAddress: zeroAddress, encodedData: '0x1234' }] });
  expect(recordCall).toHaveBeenCalledWith(expectedMethod, expectedBlock);
});
