'use client';

import * as ToastPrimitive from '@radix-ui/react-toast';
import { forwardRef, useCallback, useEffect, useState, type CSSProperties } from 'react';

const Provider = ToastPrimitive.Provider;

// Radix sets both properties inline, including pointer-events: none for toasts mounted before a modal.
const Root = forwardRef<HTMLLIElement, ToastPrimitive.ToastProps>(({ className, style, ...props }, ref) => (
  <ToastPrimitive.Root
    ref={ref}
    className={['ui-toast-root', className].filter(Boolean).join(' ')}
    data-force-mounted={props.forceMount ? '' : undefined}
    style={{
      pointerEvents: 'var(--ui-toast-pointer-events, auto)' as CSSProperties['pointerEvents'],
      touchAction: 'var(--ui-toast-touch-action, none)',
      ...style,
    }}
    {...props}
  />
));
Root.displayName = 'Toast.Root';

const Title = forwardRef<HTMLDivElement, ToastPrimitive.ToastTitleProps>(({ className, ...props }, ref) => (
  <ToastPrimitive.Title ref={ref} className={['ui-toast-title', className].filter(Boolean).join(' ')} {...props} />
));
Title.displayName = 'Toast.Title';

const Description = forwardRef<HTMLDivElement, ToastPrimitive.ToastDescriptionProps>(({ className, ...props }, ref) => (
  <ToastPrimitive.Description ref={ref} className={['ui-toast-description', className].filter(Boolean).join(' ')} {...props} />
));
Description.displayName = 'Toast.Description';

const Action = forwardRef<HTMLButtonElement, ToastPrimitive.ToastActionProps>(({ className, ...props }, ref) => (
  <ToastPrimitive.Action ref={ref} className={['ui-toast-action', className].filter(Boolean).join(' ')} {...props} />
));
Action.displayName = 'Toast.Action';

const Close = forwardRef<HTMLButtonElement, ToastPrimitive.ToastCloseProps>(({ className, ...props }, ref) => (
  <ToastPrimitive.Close ref={ref} className={['ui-toast-close', className].filter(Boolean).join(' ')} {...props} />
));
Close.displayName = 'Toast.Close';

export type ToastPlacement = 'top-start' | 'top' | 'top-end' | 'bottom-start' | 'bottom' | 'bottom-end';

export interface ToastViewportProps extends ToastPrimitive.ToastViewportProps {
  placement?: ToastPlacement;
}

const Viewport = forwardRef<HTMLOListElement, ToastViewportProps>(({ className, placement = 'bottom-end', ...props }, ref) => {
  const [viewport, setViewport] = useState<HTMLOListElement | null>(null);
  const setViewportRef = useCallback(
    (node: HTMLOListElement | null) => {
      setViewport(node);
      if (typeof ref === 'function') ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );

  useEffect(() => {
    if (!viewport) return;

    let revealFrame: number | null = null;
    let toastToReveal: HTMLElement | null = null;
    const revealToast = () => {
      revealFrame = null;
      const toast = toastToReveal;
      toastToReveal = null;
      if (toast?.parentElement !== viewport || toast.dataset.state !== 'open') return;

      const { scrollTop } = viewport;
      const top =
        toast.offsetParent === viewport
          ? toast.offsetTop
          : scrollTop + toast.getBoundingClientRect().top - viewport.getBoundingClientRect().top - viewport.clientTop;
      if (top < scrollTop || top + toast.offsetHeight > scrollTop + viewport.clientHeight) {
        viewport.scrollTop = top;
      }
    };
    const scheduleReveal = (node: Node) => {
      if (node.parentElement !== viewport || !(node instanceof HTMLElement) || node.dataset.state !== 'open') return;
      toastToReveal = node;
      if (revealFrame === null) revealFrame = requestAnimationFrame(revealToast);
    };

    // A force-mounted toast can reopen anywhere in the list.
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.target === viewport) {
          mutation.addedNodes.forEach(scheduleReveal);
        } else if (mutation.type === 'attributes' && mutation.oldValue !== 'open') {
          scheduleReveal(mutation.target);
        }
      }
    });
    observer.observe(viewport, { childList: true, subtree: true, attributeFilter: ['data-state'], attributeOldValue: true });
    Array.from(viewport.children).forEach(scheduleReveal);

    // Intercept native events on the list, including its gaps, before Dialog's document-level scroll lock.
    const handleNativeScroll = (event: WheelEvent | TouchEvent) => {
      if (viewport.ownerDocument.body.hasAttribute('data-scroll-locked') && viewport.scrollHeight > viewport.clientHeight) {
        event.stopPropagation();
      }
    };
    viewport.addEventListener('wheel', handleNativeScroll, { passive: true });
    viewport.addEventListener('touchmove', handleNativeScroll, { passive: true });

    return () => {
      observer.disconnect();
      viewport.removeEventListener('wheel', handleNativeScroll);
      viewport.removeEventListener('touchmove', handleNativeScroll);
      if (revealFrame !== null) cancelAnimationFrame(revealFrame);
    };
  }, [viewport]);

  return (
    <ToastPrimitive.Viewport
      ref={setViewportRef}
      data-placement={placement}
      className={['ui-toast-viewport', className].filter(Boolean).join(' ')}
      {...props}
    />
  );
});
Viewport.displayName = 'Toast.Viewport';

export { Provider, Root, Title, Description, Action, Close, Viewport };
