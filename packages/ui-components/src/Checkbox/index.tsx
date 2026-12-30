'use client';

import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import { default as defaultMarker } from './defaultMarker';

type RootProps = ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>;
type IndicatorProps = ComponentPropsWithoutRef<typeof CheckboxPrimitive.Indicator>;

const Root = forwardRef<HTMLButtonElement, RootProps>(({ className, ...props }, ref) => (
  <CheckboxPrimitive.Root ref={ref} className={['ui-checkbox-root', className].filter(Boolean).join(' ')} {...props} />
));
Root.displayName = 'Checkbox.Root';

const Indicator = forwardRef<HTMLSpanElement, IndicatorProps>(({ asChild, children = asChild ? undefined : defaultMarker, className, ...props }, ref) => (
  <CheckboxPrimitive.Indicator ref={ref} asChild={asChild} className={['ui-checkbox-indicator', className].filter(Boolean).join(' ')} {...props}>
    {children}
  </CheckboxPrimitive.Indicator>
));
Indicator.displayName = 'Checkbox.Indicator';

export { Root, Indicator };
