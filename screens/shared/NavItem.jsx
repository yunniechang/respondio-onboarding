import { forwardRef } from 'react';
import './NavItem.css';

/**
 * NavItem: a stand-in for respond.io's existing sidebar icons and menu rows.
 * Like AppShell, it is NOT part of the onboarding component set: it is the product
 * the onboarding components sit inside. It uses tokens only.
 *
 * One place you can navigate to.
 * variant: "icon" (sidebar: icon only, label shown as tooltip) | "menu" (menu row: icon + label + optional hint)
 * state: "default" | "active" (you are here) | "highlighted" (the walkthrough is pointing at it)
 */
export const NavItem = forwardRef(function NavItem({ variant = 'icon', icon, label, hint, state = 'default', onClick, ...rest }, ref) {
  return (
    <button
      ref={ref}
      type="button"
      className={`rio-nav rio-nav--${variant} is-${state}`}
      aria-current={state === 'active' ? 'page' : undefined}
      aria-label={variant === 'icon' ? label : undefined}
      onClick={onClick}
      {...rest}
    >
      <span className="rio-nav__icon">{icon}</span>
      {variant === 'icon' ? (
        <span className="rio-nav__tip" role="tooltip">{label}</span>
      ) : (
        <span className="rio-nav__text">
          <span className="rio-nav__label">{label}</span>
          {hint && <span className="rio-nav__hint">{hint}</span>}
        </span>
      )}
    </button>
  );
});
