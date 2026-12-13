import { forwardRef } from 'react';
import './Button.css';

/**
 * Button: every action in the product uses this.
 * variant: "primary" (one per area) | "secondary" | "ghost"
 * size: "md" | "sm"
 */
export const Button = forwardRef(function Button(
  { variant = 'primary', size = 'md', loading = false, disabled = false, icon, children, className = '', ...rest },
  ref,
) {
  const cls = ['rio-btn', `rio-btn--${variant}`, `rio-btn--${size}`, loading && 'is-loading', className].filter(Boolean).join(' ');
  return (
    <button ref={ref} type="button" className={cls} disabled={disabled || loading} aria-busy={loading || undefined} {...rest}>
      {loading ? <span className="rio-btn__spinner" aria-hidden="true" /> : icon}
      <span>{children}</span>
    </button>
  );
});
