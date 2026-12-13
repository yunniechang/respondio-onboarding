import { useEffect, useRef, useState } from 'react';
import { Button, OnboardingChecklist, Spotlight, CoachMark, useTargetRect, Icon } from '../../components/index.js';
import { NavItem } from '../shared/NavItem.jsx';
import { AppShell } from '../shared/AppShell.jsx';
import '../shared/StandInPages.css';

const CHANNELS = [
  { id: 'whatsapp', name: 'WhatsApp Business', desc: 'Message customers on WhatsApp.', popular: true },
  { id: 'instagram', name: 'Instagram', desc: 'Answer Instagram DMs and story replies.', popular: true },
  { id: 'webchat', name: 'Website Chat', desc: 'Add a chat widget to your website.', popular: true },
  { id: 'messenger', name: 'Facebook Messenger', desc: 'Reply to messages from your Facebook Page.' },
  { id: 'telegram', name: 'Telegram', desc: 'Connect a Telegram bot in minutes.' },
  { id: 'tiktok', name: 'TikTok', desc: 'Engage with new audiences on TikTok.' },
];

const TOUR = {
  1: { title: 'Channels live in Settings', body: 'Click the settings icon. This is where you add or manage channels, any time.', placement: 'right' },
  2: { title: 'Open Channels', body: 'All your connected messaging apps are listed here.', placement: 'right' },
  3: { title: 'Add a channel', body: 'Next time, you can come straight here to add more.', placement: 'bottom' },
  4: { title: 'Pick an app and click Connect', body: 'Not sure? Start with a popular one, like WhatsApp or Instagram.', placement: 'bottom' },
};

export function App() {
  const [view, setView] = useState('inbox'); // inbox | channels | catalog
  const [menuOpen, setMenuOpen] = useState(false);
  const [tour, setTour] = useState(null); // null | 1 | 2 | 3 | 4
  const [connecting, setConnecting] = useState(null);
  const [connected, setConnected] = useState(null);
  const [minimised, setMinimised] = useState(false);
  const [activeId, setActiveId] = useState('channel');
  const [message, setMessage] = useState(null);

  const settingsRef = useRef(null);
  const channelsItemRef = useRef(null);
  const addChannelRef = useRef(null);
  const catalogRef = useRef(null);

  const targetRef = tour === 1 ? settingsRef : tour === 2 ? channelsItemRef : tour === 3 ? addChannelRef : tour === 4 ? catalogRef : null;
  const rect = useTargetRect(targetRef, Boolean(tour));

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { setTour(null); setMenuOpen(false); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // The checklist steps aside while the walkthrough runs, then comes back.
  function startTour() { setMinimised(true); setMessage(null); setTour(1); }
  // Skip ahead: jump to the last step (the catalog), so the guide carries on instead of vanishing.
  function skipTour() { setMenuOpen(false); setView('catalog'); setTour(4); }
  function endTour() { setTour(null); setMinimised(false); }

  function onTargetClick() {
    if (tour === 1) { setMenuOpen(true); setTour(2); }
    else if (tour === 2) { setMenuOpen(false); setView('channels'); setTour(3); }
    else if (tour === 3) { setView('catalog'); setTour(4); }
  }

  function connect(ch) {
    setTour(null);
    setConnecting(ch.id);
    setTimeout(() => {
      setConnecting(null);
      setConnected(ch);
      setView('channels');
      setActiveId('lifecycle');
      setMessage(`${ch.name} connected. Next: set up Lifecycle.`);
      setMinimised(false);
    }, 1200);
  }

  const steps = [
    {
      id: 'channel',
      title: 'Connect a channel',
      description: 'Bring WhatsApp, Instagram and other chats into one inbox.',
      status: connected ? 'done' : 'todo',
      actionLabel: 'Connect channel',
      onAction: startTour,
      videoLabel: '1-min video',
    },
    {
      id: 'lifecycle',
      title: 'Set up Lifecycle stages',
      description: 'Track every customer from new lead to paying customer.',
      status: 'todo',
      actionLabel: 'Set up Lifecycle',
      videoLabel: '1-min video',
    },
    {
      id: 'agent',
      title: 'Set up an AI Agent',
      description: 'Reply instantly, 24/7, and hand chats to your team when needed.',
      status: 'todo',
      actionLabel: 'Set up AI Agent',
      videoLabel: '1-min video',
    },
    {
      id: 'invite',
      title: 'Invite teammates',
      description: 'Share the inbox so no customer message waits.',
      status: 'todo',
      actionLabel: 'Invite teammates',
    },
  ];

  const step = tour ? TOUR[tour] : null;

  return (
    <AppShell
      ref={settingsRef}
      current={view === 'inbox' ? 'inbox' : null}
      settingsState={menuOpen || view !== 'inbox' ? 'active' : 'default'}
      onSettings={() => !tour && setMenuOpen((o) => !o)}
      onNavigate={(id) => { setMenuOpen(false); if (id === 'inbox') setView('inbox'); }}
      overlay={
        <>
          {menuOpen && (
            <div className="menu" role="menu" aria-label="Settings">
              <NavItem variant="menu" icon={<Icon.Building />} label="Organization settings" hint="yunnie test" />
              <NavItem variant="menu" icon={<Icon.Settings />} label="Workspace settings" hint="My New Workspace" />
              <NavItem variant="menu" icon={<Icon.User />} label="Personal settings" />
              <p className="menu__label">Quick access</p>
              <NavItem
                ref={channelsItemRef}
                variant="menu"
                icon={<Icon.Channels />}
                label="Channels"
                state={tour === 2 ? 'highlighted' : 'default'}
                onClick={() => { setMenuOpen(false); setView('channels'); }}
              />
              <NavItem variant="menu" icon={<Icon.Users />} label="User settings" />
              <NavItem variant="menu" icon={<Icon.Billing />} label="Billing & usage" />
            </div>
          )}
          {tour && rect && (
            <>
              <Spotlight rect={rect} shape={tour === 1 ? 'circle' : 'rounded'} onTargetClick={onTargetClick} label={step.title} passThrough={tour === 4} />
              <CoachMark title={step.title} body={step.body} step={tour} total={4} placement={step.placement} anchorRect={rect} onSkip={tour < 4 ? skipTour : undefined} onClose={endTour} />
            </>
          )}
          {!tour && (
            <OnboardingChecklist
              steps={steps}
              activeId={activeId}
              onSelectStep={setActiveId}
              minimised={minimised}
              onToggle={() => setMinimised((m) => !m)}
              message={message}
            />
          )}
        </>
      }
    >
      {view === 'inbox' && (
        <div className="page page--center">
          <span className="empty-icon" aria-hidden="true"><Icon.Inbox width={28} height={28} /></span>
          <h1 className="page__title">Your inbox is empty</h1>
          <p className="page__desc">Messages from your customers will appear here once you connect a channel.</p>
        </div>
      )}

      {view === 'channels' && (
        <div className="settings">
          <aside className="settings__nav" aria-label="Workspace settings">
            <p className="settings__group">Workspace settings</p>
            <NavItem variant="menu" icon={<Icon.Settings />} label="General info" />
            <NavItem variant="menu" icon={<Icon.Users />} label="Users" />
            <NavItem variant="menu" icon={<Icon.Channels />} label="Channels" state="active" />
            <NavItem variant="menu" icon={<Icon.Workflow />} label="Integrations" />
          </aside>
          <div className="page">
            <h1 className="page__title">Channels</h1>
            <p className="page__desc">Connect messaging apps so all conversations land in one inbox.</p>
            <div>
              <Button ref={addChannelRef} icon={<Icon.Plus />} onClick={() => !tour && setView('catalog')}>Add Channel</Button>
            </div>
            {connected ? (
              <div className="channel-card">
                <span className="catalog__icon" aria-hidden="true">{connected.name[0]}</span>
                <div>
                  <p className="catalog__name">{connected.name}</p>
                  <p className="channel-card__status">Connected just now</p>
                </div>
              </div>
            ) : (
              <div className="empty"><p>No channels connected yet.</p></div>
            )}
          </div>
        </div>
      )}

      {view === 'catalog' && (
        <div className="page">
          <p className="crumb">Settings → Channels → Add Channel</p>
          <h1 className="page__title">Channel Catalog</h1>
          <p className="page__desc">Choose the app your customers use most. You can add more later.</p>
          <div className="catalog" ref={catalogRef}>
            {CHANNELS.map((ch) => (
              <div key={ch.id} className="catalog__card">
                <div className="catalog__top">
                  <span className="catalog__icon" aria-hidden="true">{ch.name[0]}</span>
                  {ch.popular && <span className="catalog__tag">Popular</span>}
                </div>
                <p className="catalog__name">{ch.name}</p>
                <p className="catalog__desc">{ch.desc}</p>
                <Button
                  variant="secondary"
                  size="sm"
                  loading={connecting === ch.id}
                  disabled={Boolean(connecting && connecting !== ch.id)}
                  onClick={() => connect(ch)}
                >
                  Connect
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}
    </AppShell>
  );
}
