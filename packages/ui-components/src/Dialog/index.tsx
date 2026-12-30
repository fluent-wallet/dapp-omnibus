'use client';

import * as DialogPrimitive from '@radix-ui/react-dialog';
import { forwardRef } from 'react';

const Root = DialogPrimitive.Root;
const Trigger = forwardRef<HTMLButtonElement, DialogPrimitive.DialogTriggerProps>(({ className, ...props }, ref) => (
  <DialogPrimitive.Trigger ref={ref} className={['ui-dialog-trigger', className].filter(Boolean).join(' ')} {...props} />
));
Trigger.displayName = 'Dialog.Trigger';

const Portal = DialogPrimitive.Portal;

const Overlay = forwardRef<HTMLDivElement, DialogPrimitive.DialogOverlayProps>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay ref={ref} className={['ui-dialog-overlay', className].filter(Boolean).join(' ')} {...props} />
));
Overlay.displayName = 'Dialog.Overlay';

const Content = forwardRef<HTMLDivElement, DialogPrimitive.DialogContentProps>(({ className, ...props }, ref) => (
  <DialogPrimitive.Content ref={ref} className={['ui-dialog-content', className].filter(Boolean).join(' ')} {...props} />
));
Content.displayName = 'Dialog.Content';

const Title = forwardRef<HTMLHeadingElement, DialogPrimitive.DialogTitleProps>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title ref={ref} className={['ui-dialog-title', className].filter(Boolean).join(' ')} {...props} />
));
Title.displayName = 'Dialog.Title';

const Description = forwardRef<HTMLParagraphElement, DialogPrimitive.DialogDescriptionProps>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description ref={ref} className={['ui-dialog-description', className].filter(Boolean).join(' ')} {...props} />
));
Description.displayName = 'Dialog.Description';

const Close = forwardRef<HTMLButtonElement, DialogPrimitive.DialogCloseProps>(({ className, ...props }, ref) => (
  <DialogPrimitive.Close ref={ref} className={['ui-dialog-close', className].filter(Boolean).join(' ')} {...props} />
));
Close.displayName = 'Dialog.Close';

export { Root, Trigger, Portal, Overlay, Content, Title, Description, Close };
