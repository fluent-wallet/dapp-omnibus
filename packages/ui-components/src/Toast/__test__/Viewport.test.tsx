// @vitest-environment happy-dom
import { createRef } from 'react';
import { flushSync } from 'react-dom';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import * as Toast from '../index';

const afterMutations = async () => {
  // Let the observer queue its reveal before waiting for the next frame.
  await Promise.resolve();
  await new Promise(requestAnimationFrame);
};

describe('Toast.Viewport', () => {
  let root: Root;
  const viewportRef = createRef<HTMLOListElement>();

  const render = (open: boolean, expanded = false) => {
    flushSync(() => {
      root.render(
        <Toast.Provider duration={Infinity}>
          <Toast.Root forceMount open={open}>
            <span data-state={expanded ? 'open' : 'closed'}>{expanded && <span>More</span>}</span>
          </Toast.Root>
          <Toast.Root />
          <Toast.Viewport ref={viewportRef} />
        </Toast.Provider>,
      );
    });
  };

  beforeEach(async () => {
    root = createRoot(document.createElement('div'));
    render(true);
    await vi.waitFor(() => expect(viewportRef.current?.children).toHaveLength(2));
    await afterMutations();
    const viewport = viewportRef.current!;
    Object.defineProperties(viewport, { clientHeight: { value: 100 }, scrollHeight: { value: 500 } });
    Object.defineProperty(viewport.children[0], 'offsetTop', { value: 16 });
    Object.defineProperty(viewport.children[1], 'offsetTop', { value: 400 });
  });

  afterEach(() => {
    root.unmount();
    document.body.removeAttribute('data-scroll-locked');
    vi.restoreAllMocks();
  });

  test('ignores nested changes and closing, then reveals the earlier toast when it reopens', async () => {
    const viewport = viewportRef.current!;
    Object.defineProperty(viewport.children[0], 'offsetParent', { value: viewport });
    viewport.scrollTop = 120;
    render(true, true);
    await afterMutations();
    expect(viewport.scrollTop).toBe(120);
    render(false);
    await afterMutations();
    expect(viewport.scrollTop).toBe(120);
    render(true);
    await afterMutations();
    expect(viewport.scrollTop).toBe(16);
  });

  test('measures a reopened toast from the viewport padding edge when its offset parent is outside the list', async () => {
    const viewport = viewportRef.current!;
    const toast = viewport.children[0];
    render(false);
    viewport.scrollTop = 120;
    Object.defineProperty(viewport, 'clientTop', { value: 4 });
    Object.defineProperty(toast, 'offsetParent', { value: viewport.parentElement });
    vi.spyOn(viewport, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 200, 320, 108));
    vi.spyOn(toast, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 124, 320, 32));

    render(true);
    await afterMutations();
    expect(viewport.scrollTop).toBe(40);
  });

  test('cancels the pending reveal when the viewport unmounts', async () => {
    render(false);
    await Promise.resolve();
    const request = vi.spyOn(window, 'requestAnimationFrame').mockReturnValue(123);
    const cancel = vi.spyOn(window, 'cancelAnimationFrame');
    render(true);
    await Promise.resolve();
    expect(request).toHaveBeenCalledOnce();
    flushSync(() => root.render(null));
    expect(cancel).toHaveBeenCalledWith(123);
  });

  test.each(['wheel', 'touchmove'])('keeps %s over a gap inside the scrollable list only during a scroll lock', (type) => {
    const viewport = viewportRef.current!;
    const listener = vi.fn();
    viewport.parentElement!.addEventListener(type, listener);
    document.body.setAttribute('data-scroll-locked', '1');
    viewport.dispatchEvent(new Event(type, { bubbles: true }));
    expect(listener).not.toHaveBeenCalled();
    document.body.removeAttribute('data-scroll-locked');
    viewport.dispatchEvent(new Event(type, { bubbles: true }));
    expect(listener).toHaveBeenCalledOnce();
  });
});
