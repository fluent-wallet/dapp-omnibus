// @vitest-environment happy-dom
import { StrictMode } from 'react';
import { flushSync } from 'react-dom';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import Pagination, { type PaginationProps } from '..';

describe('Pagination', () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    container = document.createElement('div');
    root = createRoot(container);
  });

  afterEach(() => root.unmount());

  const render = (props: PaginationProps) => {
    flushSync(() => {
      root.render(
        <StrictMode>
          <Pagination {...props} />
        </StrictMode>,
      );
    });
  };
  const pages = () => Array.from(container.querySelectorAll('ol button'), (button) => Number(button.textContent));
  const current = () => container.querySelector<HTMLButtonElement>('button[aria-current="page"]')!;

  test.each([NaN, Infinity, -Infinity])('treats a non-finite count (%s) as empty', (count) => {
    const onPageChange = vi.fn();
    render({ count, defaultPage: 5, onPageChange });
    expect(pages()).toEqual([1]);
    expect(current().textContent).toBe('1');
    expect(container.querySelectorAll('nav > button:disabled')).toHaveLength(2);
    expect(onPageChange).not.toHaveBeenCalled();
  });

  test('falls back to valid defaults for non-finite inputs', () => {
    const onPageChange = vi.fn();
    render({ count: 100, defaultPage: NaN, pageSize: NaN, siblingCount: Infinity, onPageChange });
    expect(pages()).toEqual([1, 2, 10]);
    expect(current().textContent).toBe('1');
    expect(onPageChange).not.toHaveBeenCalled();
    render({ count: 100, page: Infinity });
    expect(current().textContent).toBe('1');
  });

  test('truncates fractions and keeps the current page visible', () => {
    render({ count: 100.9, pageSize: 10.5, page: 4.5, siblingCount: 1.5 });
    expect(pages()).toEqual([1, 3, 4, 5, 10]);
    expect(current().textContent).toBe('4');
  });

  test('bounds the page window and keeps page numbers safe', () => {
    render({ count: Number.MAX_VALUE, pageSize: 1, page: 500, siblingCount: 500 });
    expect(pages()).toHaveLength(203);
    expect(pages().every(Number.isSafeInteger)).toBe(true);
    expect(current().textContent).toBe('500');
  });

  test('lets the parent accept the displayed page after a controlled page goes out of range', () => {
    const onPageChange = vi.fn();
    render({ count: 500, page: 5, onPageChange });
    render({ count: 10, page: 5, onPageChange });
    expect(onPageChange).not.toHaveBeenCalled();
    current().click();
    expect(onPageChange.mock.calls).toEqual([[1]]);
    render({ count: 10, page: 1, onPageChange });
    current().click();
    expect(onPageChange).toHaveBeenCalledTimes(1);
  });

  test.each([25, 0])('reports each correction once when the initial count is %i', async (count) => {
    const onPageChange = vi.fn();
    render({ count, defaultPage: 10, onPageChange });
    if (count === 0) {
      expect(onPageChange).not.toHaveBeenCalled();
      render({ count: 25, defaultPage: 10, onPageChange });
    }
    expect(current().textContent).toBe('3');
    expect(onPageChange.mock.calls).toEqual([[3]]);

    render({ count: 25, defaultPage: 10, onPageChange });
    await vi.waitFor(() => expect(current().textContent).toBe('3'));
    expect(onPageChange).toHaveBeenCalledTimes(1);
    flushSync(() => container.querySelector<HTMLButtonElement>('ol button[aria-current="page"]')!.click());
    render({ count: 25, defaultPage: 10, onPageChange });
    expect(onPageChange.mock.calls).toEqual([[3]]);
  });

  test('preserves the initial page while data loads and reports a later correction once', () => {
    const onPageChange = vi.fn();
    const props = { defaultPage: 5, onPageChange };
    render({ ...props, count: 0 });
    current().click();
    render({ ...props, count: 500 });
    expect(current().textContent).toBe('5');
    expect(onPageChange).not.toHaveBeenCalled();
    render({ ...props, count: 0 });
    render({ ...props, count: 20 });
    expect(current().textContent).toBe('2');
    expect(onPageChange.mock.calls).toEqual([[2]]);
  });
});
