// @vitest-environment happy-dom
import { createRef, type ReactElement } from 'react';
import { flushSync } from 'react-dom';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { Checkbox, type CheckedState } from '../../Checkbox';

describe('Checkbox.Indicator', () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    container = document.createElement('div');
    root = createRoot(container);
  });

  afterEach(() => root.unmount());

  const render = (checked: CheckedState, indicator: ReactElement) => {
    flushSync(() => root.render(<Checkbox.Root checked={checked}>{indicator}</Checkbox.Root>));
    return container.querySelector('button')!;
  };

  test.each([true, false, 'indeterminate'] as const)('keeps default markers inside the stateful indicator when checked is %s', (checked) => {
    const button = render(checked, <Checkbox.Indicator forceMount />);
    const indicator = button.querySelector('.ui-checkbox-indicator')!;
    expect(indicator.getAttribute('data-state')).toBe(button.getAttribute('data-state'));
    expect(indicator.querySelector('.ui-checkbox-marker-check')).not.toBeNull();
    expect(indicator.querySelector('.ui-checkbox-marker-indeterminate')).not.toBeNull();
  });

  test('renders no markers when asChild has no child', () => {
    const button = render(false, <Checkbox.Indicator forceMount asChild />);
    expect(button.children).toHaveLength(0);
  });

  test('forwards the indicator state, class and ref to the supplied child', () => {
    const ref = createRef<HTMLSpanElement>();
    const button = render(
      'indeterminate',
      <Checkbox.Indicator asChild ref={ref}>
        <span className="custom-marker" />
      </Checkbox.Indicator>,
    );
    expect(ref.current).toBe(button.querySelector('.custom-marker'));
    expect(ref.current?.classList.contains('ui-checkbox-indicator')).toBe(true);
    expect(ref.current?.getAttribute('data-state')).toBe('indeterminate');
  });
});
