'use client';

import * as PopoverPrimitive from '@radix-ui/react-popover';
import { forwardRef } from 'react';

const Root = PopoverPrimitive.Root;

const Anchor = forwardRef<HTMLDivElement, PopoverPrimitive.PopoverAnchorProps>(({ className, ...props }, ref) => (
  <PopoverPrimitive.Anchor ref={ref} className={['ui-popover-anchor', className].filter(Boolean).join(' ')} {...props} />
));
Anchor.displayName = 'Popover.Anchor';

const Trigger = forwardRef<HTMLButtonElement, PopoverPrimitive.PopoverTriggerProps>(({ className, ...props }, ref) => (
  <PopoverPrimitive.Trigger ref={ref} className={['ui-popover-trigger', className].filter(Boolean).join(' ')} {...props} />
));
Trigger.displayName = 'Popover.Trigger';

const Portal = PopoverPrimitive.Portal;

const Content = forwardRef<HTMLDivElement, PopoverPrimitive.PopoverContentProps>(({ className, side = 'bottom', ...props }, ref) => (
  <PopoverPrimitive.Content ref={ref} side={side} className={['ui-popover-content', className].filter(Boolean).join(' ')} {...props} />
));
Content.displayName = 'Popover.Content';

const Title = forwardRef<HTMLHeadingElement, PopoverPrimitive.PopoverTitleProps>(({ className, ...props }, ref) => (
  <PopoverPrimitive.Title ref={ref} className={['ui-popover-title', className].filter(Boolean).join(' ')} {...props} />
));
Title.displayName = 'Popover.Title';

const Description = forwardRef<HTMLParagraphElement, PopoverPrimitive.PopoverDescriptionProps>(({ className, ...props }, ref) => (
  <PopoverPrimitive.Description ref={ref} className={['ui-popover-description', className].filter(Boolean).join(' ')} {...props} />
));
Description.displayName = 'Popover.Description';

const Close = forwardRef<HTMLButtonElement, PopoverPrimitive.PopoverCloseProps>(({ className, ...props }, ref) => (
  <PopoverPrimitive.Close ref={ref} className={['ui-popover-close', className].filter(Boolean).join(' ')} {...props} />
));
Close.displayName = 'Popover.Close';

const Arrow = forwardRef<SVGSVGElement, PopoverPrimitive.PopoverArrowProps>(({ className, ...props }, ref) => (
  <PopoverPrimitive.Arrow ref={ref} className={['ui-popover-arrow', className].filter(Boolean).join(' ')} {...props} />
));
Arrow.displayName = 'Popover.Arrow';

export { Root, Anchor, Trigger, Portal, Content, Title, Description, Close, Arrow };
