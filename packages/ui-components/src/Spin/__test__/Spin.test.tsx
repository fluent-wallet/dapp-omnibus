// @vitest-environment happy-dom
import { createRef } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { expect, test, vi } from 'vitest';
import Spin from '../index';

test('forwards native props and the ref to the span around the spinner', () => {
  const container = document.createElement('div');
  const root = createRoot(container);
  const ref = createRef<HTMLSpanElement>();
  const onClick = vi.fn();
  try {
    flushSync(() => {
      root.render(<Spin ref={ref} className="loading" aria-label="Loading" onClick={onClick} />);
    });
    const wrapper = container.querySelector<HTMLSpanElement>('span.ui-spin-wrapper.loading')!;
    expect(ref.current).toBe(wrapper);
    expect(wrapper.getAttribute('aria-label')).toBe('Loading');
    expect(wrapper.querySelector('svg.ui-spin')).not.toBeNull();
    wrapper.click();
    expect(onClick).toHaveBeenCalledOnce();
  } finally {
    root.unmount();
  }
});
