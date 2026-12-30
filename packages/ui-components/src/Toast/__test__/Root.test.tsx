// @vitest-environment happy-dom
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { ReactElement } from 'react';
import { flushSync } from 'react-dom';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import * as Dialog from '../../Dialog/index';
import * as Toast from '../index';

const styles = readFileSync(join(import.meta.dirname, '../index.css'), 'utf8');

describe('Toast.Root', () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    container = document.body.appendChild(document.createElement('div'));
    root = createRoot(container);
  });

  afterEach(() => {
    root.unmount();
    container.remove();
  });

  const render = (toast: ReactElement, dialog?: ReactElement) => {
    flushSync(() => {
      root.render(
        <Toast.Provider duration={Infinity}>
          <style>{styles}</style>
          {toast}
          <Toast.Viewport />
          {dialog}
        </Toast.Provider>,
      );
    });
  };
  const getToast = () => vi.waitUntil(() => container.querySelector('.ui-toast-root'));

  test('hides a closed force-mounted toast and restores interaction on reopen', async () => {
    render(<Toast.Root forceMount open={false} />);
    const toast = await getToast();
    expect(getComputedStyle(toast).display).toBe('none');
    expect(getComputedStyle(toast).pointerEvents).toBe('none');

    render(<Toast.Root forceMount open />);
    expect(getComputedStyle(toast).display).toBe('grid');
    expect(getComputedStyle(toast).pointerEvents).toBe('auto');
  });

  test('disables pointer events while a regular toast finishes its exit animation', async () => {
    render(<Toast.Root open />);
    const toast = await getToast();
    render(<Toast.Root open={false} style={{ animationName: 'toast-exit' }} />);
    expect(getComputedStyle(toast).display).toBe('grid');
    expect(getComputedStyle(toast).pointerEvents).toBe('none');

    flushSync(() => toast.dispatchEvent(new AnimationEvent('animationend', { animationName: 'toast-exit' })));
    expect(toast.isConnected).toBe(false);
  });

  test('keeps a toast interactive when a modal opens after it', async () => {
    render(<Toast.Root />);
    const toast = await getToast();
    render(
      <Toast.Root />,
      <Dialog.Root open>
        <Dialog.Content>
          <Dialog.Title>Confirm</Dialog.Title>
          <Dialog.Description>Confirm your changes.</Dialog.Description>
        </Dialog.Content>
      </Dialog.Root>,
    );
    await vi.waitFor(() => expect(document.body.style.pointerEvents).toBe('none'));
    expect(getComputedStyle(toast).pointerEvents).toBe('auto');
  });
});
