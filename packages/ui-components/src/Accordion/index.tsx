'use client';

import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { forwardRef } from 'react';

const Root = forwardRef<HTMLDivElement, AccordionPrimitive.AccordionSingleProps | AccordionPrimitive.AccordionMultipleProps>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Root ref={ref} className={['ui-accordion', className].filter(Boolean).join(' ')} {...props} />
));
Root.displayName = 'Accordion.Root';

const Item = forwardRef<HTMLDivElement, AccordionPrimitive.AccordionItemProps>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item ref={ref} className={['ui-accordion-item', className].filter(Boolean).join(' ')} {...props} />
));
Item.displayName = 'Accordion.Item';

const Header = forwardRef<HTMLHeadingElement, AccordionPrimitive.AccordionHeaderProps>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Header ref={ref} className={['ui-accordion-header', className].filter(Boolean).join(' ')} {...props} />
));
Header.displayName = 'Accordion.Header';

const Trigger = forwardRef<HTMLButtonElement, AccordionPrimitive.AccordionTriggerProps>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Trigger ref={ref} className={['ui-accordion-trigger', className].filter(Boolean).join(' ')} {...props} />
));
Trigger.displayName = 'Accordion.Trigger';

const Content = forwardRef<HTMLDivElement, AccordionPrimitive.AccordionContentProps>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Content ref={ref} className={['ui-accordion-content', className].filter(Boolean).join(' ')} {...props} />
));
Content.displayName = 'Accordion.Content';

export { Root, Item, Header, Trigger, Content };
