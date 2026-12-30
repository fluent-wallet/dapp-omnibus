# Migrating to `@cfx-kit/ui-components` 1.0

Version 1.0 replaces Zag with Radix UI primitives. Components now use Radix composition patterns and expose their parts for styling and interaction.

## Styling and DOM changes

The rewrite uses Radix primitives, so CSS class names, rendered DOM structure, and `data-*` state attributes can differ from the previous Zag implementation. Selectors that target old internal parts or state values, such as `[data-part]` or `[data-state="active"]`, may need to be updated. Review component-specific styles against the new compound component parts and Radix state attributes instead of assuming that the old selectors still match.

Radix passes `className` through to the rendered DOM element and exposes component state through attributes such as `data-state`. Position-aware primitives can also expose attributes such as `data-side` and `data-align`, depending on the component. See the official documentation for the complete list of parts, props, state attributes, and CSS variables for each primitive.

- [Radix styling guide](https://www.radix-ui.com/primitives/docs/guides/styling)
- [Radix component documentation](https://www.radix-ui.com/primitives/docs/components)
- [Radix introduction](https://www.radix-ui.com/primitives/docs/overview/introduction)

## Dependency changes

`@cfx-kit/ui-components` declares `react` and `react-dom` as required peer dependencies. Install matching versions that satisfy `^18.0.0` in your application. The package manager installs the Radix primitives (`@radix-ui/react-*`) as direct runtime dependencies of the UI package. Remove any `@zag-js/*` packages that your application used only for this library.

If TypeScript reports that `React` has no exported member `JSX` in the Radix declarations, update `@types/react` and `@types/react-dom` to the 18.3 series. Older versions such as `@types/react@18.0.37` lack the `React.JSX` namespace.

## Component and style imports

Import components and their public types from the package root. Each component's dedicated entry point supports both default and named imports.

```tsx
import { Checkbox, type CheckedState } from '@cfx-kit/ui-components';
import Dialog, { type DialogProps } from '@cfx-kit/ui-components/Dialog';
import { Pagination } from '@cfx-kit/ui-components/Pagination';
```

Styles ship as separate CSS files. To load all default styles, import the combined stylesheet once in your application entry point.

```tsx
import '@cfx-kit/ui-components/index.css';
```

To load only the styles you use, import the stylesheet for each component.

```tsx
import '@cfx-kit/ui-components/Dialog.css';
import '@cfx-kit/ui-components/Tooltip.css';
```

Stylesheet names match the component names, including `Accordion.css`, `Checkbox.css`, `Dialog.css`, `Pagination.css`, `Popover.css`, `Spin.css`, `Switch.css`, `Toast.css` and `Tooltip.css`. Existing `dist/` paths such as `@cfx-kit/ui-components/dist/index.css` and `@cfx-kit/ui-components/dist/Dialog.css` also work.

The default styles use unlayered `.ui-*` selectors. Load global resets first, then the component styles, then your overrides. For state-specific overrides, match the relevant attribute, such as `.ui-switch-root[data-state='checked']`.

If your app uses CSS cascade layers, you can assign the combined stylesheet or individual component stylesheets to a layer between your base styles and utilities. Put resets in the base layer so they have lower priority than the component styles.

```css
@layer base, cfx-ui, utilities;
@import '@cfx-kit/ui-components/index.css' layer(cfx-ui);
```

## React Server Components

Server Components can render the interactive parts directly, including compound components such as `<Dialog.Root>` and `<Dialog.Trigger>`. The package marks the interactive implementations with `'use client'`. Keep hooks and event handlers such as `onOpenChange` in a Client Component.

## Component API changes

### Accordion

The render-props API has been replaced by Radix compound components.

```tsx
import { Accordion } from '@cfx-kit/ui-components';

<Accordion.Root type="single" collapsible>
  <Accordion.Item value="watercraft">
    <Accordion.Header>
      <Accordion.Trigger>Watercraft</Accordion.Trigger>
    </Accordion.Header>
    <Accordion.Content>Sample accordion content</Accordion.Content>
  </Accordion.Item>
</Accordion.Root>;
```

`type="single"` and `type="multiple"` select the interaction model. `collapsible` applies to a single accordion and follows Radix behavior.

### Checkbox

`Checkbox` is now a compound component. The old label callback, `controllerClassName`, `controllerStyle`, `marker`, and `onChange` props were removed.

```tsx
import { useState } from 'react';
import { Checkbox, type CheckedState } from '@cfx-kit/ui-components';

function FeatureCheckbox() {
  const [checked, setChecked] = useState<CheckedState>(false);
  return (
    <label>
      <Checkbox.Root checked={checked} onCheckedChange={setChecked}>
        <Checkbox.Indicator />
      </Checkbox.Root>
      Enable feature
    </label>
  );
}
```

`onCheckedChange` receives the new `CheckedState` directly. Its possible values are `true`, `false` and `'indeterminate'`.

`<Checkbox.Indicator />` displays the default marker. To replace the old `marker` prop, pass custom content as children. With `asChild`, supply a single element that accepts props and a ref. An empty `<Checkbox.Indicator asChild />` renders nothing.

### Modal to Dialog

`Modal` was renamed to `Dialog`. The render-props API was removed.

```tsx
import { Dialog } from '@cfx-kit/ui-components';

<Dialog.Root>
  <Dialog.Trigger asChild>
    <button type="button">Open</button>
  </Dialog.Trigger>
  <Dialog.Portal>
    <Dialog.Overlay />
    <Dialog.Content>
      <Dialog.Title>Dialog title</Dialog.Title>
      <Dialog.Description>Dialog description</Dialog.Description>
      <Dialog.Close asChild>
        <button type="button">Close</button>
      </Dialog.Close>
    </Dialog.Content>
  </Dialog.Portal>
</Dialog.Root>;
```

Use `open` and `onOpenChange` for controlled dialogs. Escape and outside-pointer behavior follow Radix Dialog. Prevent those events with the Radix event callbacks when a workflow needs different behavior.

Render `Dialog.Overlay` before `Dialog.Content` in each portal. Both parts share the same default `z-index` as `Popover.Content` and `Tooltip.Content`. When portals share a container, later portals appear on top. This lets a new dialog cover an existing tooltip and lets tooltips opened inside the dialog appear above it.

### Popover

Popover now uses compound components and Radix positioning props.

```tsx
import { Popover } from '@cfx-kit/ui-components';

<Popover.Root>
  <Popover.Trigger asChild>
    <button type="button">Open</button>
  </Popover.Trigger>
  <Popover.Portal>
    <Popover.Content side="bottom" align="start" sideOffset={8}>
      Content
      <Popover.Arrow />
    </Popover.Content>
  </Popover.Portal>
</Popover.Root>;
```

The default side is now `bottom`. Pass `side`, `align`, `sideOffset`, `alignOffset`, and collision props to customize placement.

### Switch

Switch now uses `Root` and `Thumb`.

```tsx
import { Switch } from '@cfx-kit/ui-components';

<label>
  <Switch.Root checked={enabled} onCheckedChange={setEnabled} aria-label="Enable feature">
    <Switch.Thumb />
  </Switch.Root>
  Enable feature
</label>;
```

Use `onCheckedChange` instead of `onChange`.

The thumb follows the switch's text direction, including nested `dir="ltr"` and `dir="rtl"` sections.

### Tooltip

Add one `Tooltip.Provider` near the application root and compose each tooltip from `Root`, `Trigger`, `Portal`, `Content`, and `Arrow`.

```tsx
import { Tooltip } from '@cfx-kit/ui-components';

<Tooltip.Provider delayDuration={300}>
  <Tooltip.Root>
    <Tooltip.Trigger asChild>
      <button type="button">Help</button>
    </Tooltip.Trigger>
    <Tooltip.Portal>
      <Tooltip.Content side="bottom">
        Helpful text
        <Tooltip.Arrow />
      </Tooltip.Content>
    </Tooltip.Portal>
  </Tooltip.Root>
</Tooltip.Provider>;
```

The default side is now `bottom`. `openDelay` was renamed to `delayDuration`. `closeDelay`, `positioning`, and the old trigger/content render callbacks were removed.

### Toast

The imperative `useToast().create()` API was replaced with Radix's declarative Toast primitives.

```tsx
import { Toast } from '@cfx-kit/ui-components';

<Toast.Provider>
  <Toast.Root open={open} onOpenChange={setOpen} duration={5000}>
    <Toast.Title>Saved</Toast.Title>
    <Toast.Description>Your changes were saved.</Toast.Description>
    <Toast.Close aria-label="Close">Close</Toast.Close>
  </Toast.Root>
  <Toast.Viewport placement="bottom-end" />
</Toast.Provider>;
```

The default viewport placement is `bottom-end`. Use `placement` on `Toast.Viewport` for `top-start`, `top`, `top-end`, `bottom-start`, `bottom`, or `bottom-end`.

`start` and `end` follow the viewport's text direction. For example, `bottom-end` places notifications on the right in LTR and on the left in RTL.

Use `swipeDirection="right"` (the default) or `"left"` on `Toast.Provider` to let users scroll a long list vertically on touchscreens. With `"up"` or `"down"`, vertical gestures on a toast dismiss it. You can override touch handling with `style.touchAction` on `Toast.Root`.

When the viewport overflows, a newly opened toast is scrolled into view. This also applies when a controlled toast is reopened with `forceMount`.

The default styles disable pointer events on closed toasts. A closed `<Toast.Root forceMount>` stays in the DOM with `display: none`. To animate its exit, override `display` during the animation and hide the toast when it finishes.

If you supply your own stylesheet, set `--ui-toast-pointer-events: none` on `.ui-toast-root[data-state='closed']` and hide closed force-mounted toasts with `.ui-toast-root[data-state='closed'][data-force-mounted]`.

### Pagination

Pagination is now a self-contained component because Radix does not provide a pagination primitive.

```tsx
import { Pagination } from '@cfx-kit/ui-components';

<Pagination count={500} pageSize={10} defaultPage={1} onPageChange={setPage} />;
```

The old render-props API and `onChange` callback were removed. Use `page` for controlled pagination and `onPageChange` for updates.

- With `page`, the parent owns the selection. If filtering makes that page unavailable, Pagination displays the nearest valid page. Selecting that page calls `onPageChange` so the parent can update its state.
- With `defaultPage`, an empty list displays page 1 and preserves the selection while data loads. When a nonempty result has fewer pages than the saved selection, Pagination selects the last available page and calls `onPageChange` once.
- Numeric inputs are truncated to integers. Non-finite values fall back to 0 for `count`, 10 for `pageSize` and 1 for `page`, `defaultPage` and `siblingCount`. Page sizes start at 1. The visible range is limited to 100 siblings per side, plus the first and last pages.

### Spin

`Spin` forwards its ref and native attributes to the wrapper `<span>`. Use `HTMLSpanElement` for refs and `SpinProps` for wrapper props. Children render after the spinner icon.

## Behavior changes

- Tooltip and Popover default placement is `bottom`.
- Accordion follows Radix single and multiple interaction rules.
- Dialog focus management, Escape handling, and outside interaction follow Radix Dialog.
- Checkbox and Switch expose Radix `onCheckedChange` values.
- Toast is declarative and uses Radix lifecycle and swipe interactions.
- Pagination renders its own accessible navigation controls and wraps the page list in narrow containers.
