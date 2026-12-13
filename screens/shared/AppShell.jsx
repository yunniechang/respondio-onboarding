import { forwardRef } from 'react';
import { Button, Icon } from '../../components/index.js';
import { NavItem } from './NavItem.jsx';
import './AppShell.css';

/*
  AppShell: a simplified stand-in for the existing respond.io app frame (top banner + sidebar).
  It is not part of the component set: it represents the product the new components sit inside.
  It only uses tokens and existing components.
*/
export const AppShell = forwardRef(function AppShell(
  { current = 'onboarding', settingsState = 'default', onNavigate, onSettings, checklistRef, onChecklist, checklistActive = false, children, overlay },
  settingsRef,
) {
  const top = [
    ['dashboard', 'Dashboard', <Icon.Dashboard />],
    ['inbox', 'Inbox', <Icon.Inbox />],
    ['contacts', 'Contacts', <Icon.Contacts />],
    ['broadcasts', 'Broadcasts', <Icon.Broadcast />],
    ['workflows', 'Workflows', <Icon.Workflow />],
    ['reports', 'Reports', <Icon.Reports />],
  ];
  return (
    <div className="shell">
      <header className="shell__banner">
        <span className="shell__trial">Your trial ends in 7 days. Upgrade to avoid service disruption.</span>
        {onChecklist && (
          <span className="shell__banner-actions">
            <Button ref={checklistRef} variant={checklistActive ? 'primary' : 'secondary'} size="sm" icon={<Icon.Checklist />} onClick={onChecklist}>
              Onboarding checklist
            </Button>
          </span>
        )}
      </header>
      <nav className="shell__sidebar" aria-label="Main">
        <span className="shell__logo" aria-hidden="true">r</span>
        <div className="shell__nav">
          {top.map(([id, label, icon]) => (
            <NavItem key={id} icon={icon} label={label} state={current === id ? 'active' : 'default'} onClick={() => onNavigate?.(id)} />
          ))}
        </div>
        <div className="shell__nav shell__nav--bottom">
          <NavItem icon={<Icon.Help />} label="Help" />
          <NavItem icon={<Icon.Bell />} label="Notifications" />
          <NavItem ref={settingsRef} icon={<Icon.Settings />} label="Settings" state={settingsState} onClick={onSettings} />
          <span className="shell__avatar" aria-hidden="true">Y</span>
        </div>
      </nav>
      <main className="shell__main">{children}</main>
      {overlay}
    </div>
  );
});
