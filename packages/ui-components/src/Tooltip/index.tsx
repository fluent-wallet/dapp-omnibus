'use client';

import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import { forwardRef } from 'react';

const Provider = TooltipPrimitive.Provider;
const Root = TooltipPrimitive.Root;

const Trigger = forwardRef<HTMLButtonElement, TooltipPrimitive.TooltipTriggerProps>(
  ({ className, asChild, type = asChild ? undefined : 'button', ...props }, ref) => (
    <TooltipPrimitive.Trigger ref={ref} asChild={asChild} type={type} className={['ui-tooltip-trigger', className].filter(Boolean).join(' ')} {...props} />
  ),
);
Trigger.displayName = 'Tooltip.Trigger';

const Portal = TooltipPrimitive.Portal;

const Content = forwardRef<HTMLDivElement, TooltipPrimitive.TooltipContentProps>(({ className, side = 'bottom', ...props }, ref) => (
  <TooltipPrimitive.Content ref={ref} side={side} className={['ui-tooltip-content', className].filter(Boolean).join(' ')} {...props} />
));
Content.displayName = 'Tooltip.Content';

const Arrow = forwardRef<SVGSVGElement, TooltipPrimitive.TooltipArrowProps>(({ className, ...props }, ref) => (
  <TooltipPrimitive.Arrow ref={ref} className={['ui-tooltip-arrow', className].filter(Boolean).join(' ')} {...props} />
));
Arrow.displayName = 'Tooltip.Arrow';

export { Provider, Root, Trigger, Portal, Content, Arrow };
