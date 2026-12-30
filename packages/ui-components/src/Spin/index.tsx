import { forwardRef, type ComponentPropsWithoutRef } from 'react';

export type SpinProps = Omit<ComponentPropsWithoutRef<'span'>, 'dangerouslySetInnerHTML'>;

const Spin = forwardRef<HTMLSpanElement, SpinProps>(({ className, children, ...props }, ref) => (
  <span ref={ref} className={['ui-spin-wrapper', className].filter(Boolean).join(' ')} {...props}>
    <svg className="ui-spin" viewBox="25 25 50 50">
      <circle className="ui-spin-path" cx="50" cy="50" r="20" fill="none" />
    </svg>
    {children}
  </span>
));
Spin.displayName = 'Spin';

export default Spin;
