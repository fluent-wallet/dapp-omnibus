'use client';

import * as SwitchPrimitive from '@radix-ui/react-switch';
import { forwardRef } from 'react';

const Root = forwardRef<HTMLButtonElement, SwitchPrimitive.SwitchProps>(({ className, ...props }, ref) => (
  <SwitchPrimitive.Root ref={ref} className={['ui-switch-root', className].filter(Boolean).join(' ')} {...props} />
));
Root.displayName = 'Switch.Root';

const Thumb = forwardRef<HTMLSpanElement, SwitchPrimitive.SwitchThumbProps>(({ className, ...props }, ref) => (
  <SwitchPrimitive.Thumb ref={ref} className={['ui-switch-thumb', className].filter(Boolean).join(' ')} {...props} />
));
Thumb.displayName = 'Switch.Thumb';

export { Root, Thumb };
