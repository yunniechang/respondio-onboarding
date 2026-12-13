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

// respond.io's default Lifecycle stages. The first is where new contacts start; the last is the "won" stage.
const DEFAULT_STAGES = [
  { id: 'new', emoji: '🆕', name: 'New Lead' },
  { id: 'hot', emoji: '🔥', name: 'Hot Lead' },
  { id: 'payment', emoji: '💵', name: 'Payment' },
  { id: 'customer', emoji: '🤩', name: 'Customer' },
];
// "Add stage" adds these in turn (the prototype has no text input), just before the won stage.
const SUGGESTED_STAGES = [
  { id: 'delivered', emoji: '📦', name: 'Delivered' },
  { id: 'followup', emoji: '📞', name: 'Follow-up' },
];

// One walkthrough per checklist step. Each step: Spotlight + CoachMark on the real element.
const TOURS = {
  channel: {
    1: { title: 'Channels live in Settings', body: 'Click the settings icon. This is where you add or manage channels, any time.', placement: 'right' },
    2: { title: 'Open Channels', body: 'All your connected messaging apps are listed here.', placement: 'right' },
    3: { title: 'Add a channel', body: 'Next time, you can come straight here to add more.', placement: 'bottom' },
    4: { title: 'Pick an app and click Connect', body: 'Not sure? Start with a popular one, like WhatsApp or Instagram.', placement: 'bottom' },
  },
  lifecycle: {
    1: { title: 'Lifecycle lives in Settings', body: 'Click the settings icon. Your workspace setup is all in here.', placement: 'right' },
    2: { title: 'Open Workspace settings', body: 'Lifecycle is shared by everyone in this workspace.', placement: 'right' },
    3: { title: 'Open Lifecycle', body: 'Come back here any time to rename or add stages.', placement: 'right' },
    4: { title: 'Add a stage, then save', body: 'We set up the usual stages for you. Add one that fits how you sell, then click Save.', placement: 'bottom' },
  },
};

export function App() {
  const [view, setView] = useState('inbox'); // inbox | channels | catalog | general | lifecycle
  const [menuOpen, setMenuOpen] = useState(false);
  // Second screen: starts at step 2. A channel (Instagram) is already connected, so step 1 is done.
  const [flow, setFlow] = useState('lifecycle'); // which walkthrough is running: channel | lifecycle
  const [tour, setTour] = useState(null); // null | 1 | 2 | 3 | 4
  const [connecting, setConnecting] = useState(null);
  const [connected, setConnected] = useState(CHANNELS.find((c) => c.id === 'instagram'));
  const [stages, setStages] = useState(DEFAULT_STAGES);
  const [savedStages, setSavedStages] = useState(DEFAULT_STAGES);
  const [saving, setSaving] = useState(false);
  const [lifecycleDone, setLifecycleDone] = useState(false);
  const [minimised, setMinimised] = useState(false);
  const [activeId, setActiveId] = useState('lifecycle');
  const [message, setMessage] = useState(null);

  const settingsRef = useRef(null);
  const channelsItemRef = useRef(null);
  const addChannelRef = useRef(null);
  const catalogRef = useRef(null);
  const workspaceItemRef = useRef(null);
  const lifecycleItemRef = useRef(null);
  const stagesRef = useRef(null);
  const addStageRef = useRef(null);

  const targets = {
    channel: { 1: settingsRef, 2: channelsItemRef, 3: addChannelRef, 4: catalogRef },
    lifecycle: { 1: settingsRef, 2: workspaceItemRef, 3: lifecycleItemRef, 4: stagesRef },
  };
  const targetRef = tour ? targets[flow][tour] : null;
  const rect = useTargetRect(targetRef, Boolean(tour));
  // The stages area is too tall to sit a coach mark beside it, so on that step it points at "Add stage" instead, into the free space beside the stage cards.
  const pointsAtAddStage = flow === 'lifecycle' && tour === 4;
  const addStageRect = useTargetRect(addStageRef, pointsAtAddStage);
  const coachRect = pointsAtAddStage ? addStageRect : rect;

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { setTour(null); setMenuOpen(false); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // The checklist steps aside while a walkthrough runs, then comes back.
  function startTour(name) { setFlow(name); setMinimised(true); setMessage(null); setMenuOpen(false); setTour(1); }
  // Skip ahead: jump to the last step, so the guide carries on instead of vanishing.
  function skipTour() {
    setMenuOpen(false);
    setView(flow === 'channel' ? 'catalog' : 'lifecycle');
    setTour(4);
  }
  function endTour() { setTour(null); setMinimised(false); }

  function onTargetClick() {
    if (tour === 1) { setMenuOpen(true); setTour(2); return; }
    if (flow === 'channel') {
      if (tour === 2) { setMenuOpen(false); setView('channels'); setTour(3); }
      else if (tour === 3) { setView('catalog'); setTour(4); }
    } else {
      if (tour === 2) { setMenuOpen(false); setView('general'); setTour(3); }
      else if (tour === 3) { setView('lifecycle'); setTour(4); }
    }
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

  const nextSuggestion = SUGGESTED_STAGES.find((s) => !stages.some((st) => st.id === s.id));
  const unsaved = stages.length !== savedStages.length;

  // New stages go just before the won stage, like respond.io.
  function addStage() {
    if (!nextSuggestion) return;
    setStages((list) => [...list.slice(0, -1), nextSuggestion, list[list.length - 1]]);
  }

  function saveStages() {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setSavedStages(stages);
      setTour(null);
      setLifecycleDone(true);
      setView('inbox');
      setActiveId('agent');
      setMessage('Lifecycle saved. Your stages are now in the Inbox. Next: set up an AI Agent.');
      setMinimised(false);
    }, 1000);
  }

  function openView(next) { if (!tour) { setMenuOpen(false); setView(next); } }

  const steps = [
    {
      id: 'channel',
      title: 'Connect a channel',
      description: 'Bring WhatsApp, Instagram and other chats into one inbox.',
      status: connected ? 'done' : 'todo',
      actionLabel: 'Connect channel',
      onAction: () => startTour('channel'),
      videoLabel: '1-min video',
    },
    {
      id: 'lifecycle',
      title: 'Set up Lifecycle stages',
      description: 'Track every customer from new lead to paying customer.',
      status: lifecycleDone ? 'done' : 'todo',
      actionLabel: 'Set up Lifecycle',
      onAction: () => startTour('lifecycle'),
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

  const step = tour ? TOURS[flow][tour] : null;

  // Workspace settings left menu, shared by the Channels, General info and Lifecycle pages.
  const workspaceNav = (current) => (
    <aside className="settings__nav" aria-label="Workspace settings">
      <p className="settings__group">Workspace settings</p>
      <NavItem variant="menu" icon={<Icon.Settings />} label="General info" state={current === 'general' ? 'active' : 'default'} onClick={() => openView('general')} />
      <NavItem variant="menu" icon={<Icon.Users />} label="Users" />
      <NavItem variant="menu" icon={<Icon.Channels />} label="Channels" state={current === 'channels' ? 'active' : 'default'} onClick={() => openView('channels')} />
      <NavItem
        ref={lifecycleItemRef}
        variant="menu"
        icon={<Icon.Contacts />}
        label="Lifecycle"
        state={current === 'lifecycle' ? 'active' : flow === 'lifecycle' && tour === 3 ? 'highlighted' : 'default'}
        onClick={() => openView('lifecycle')}
      />
      <NavItem variant="menu" icon={<Icon.Workflow />} label="Integrations" />
    </aside>
  );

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
              <NavItem
                ref={workspaceItemRef}
                variant="menu"
                icon={<Icon.Settings />}
                label="Workspace settings"
                hint="My New Workspace"
                state={flow === 'lifecycle' && tour === 2 ? 'highlighted' : 'default'}
                onClick={() => openView('general')}
              />
              <NavItem variant="menu" icon={<Icon.User />} label="Personal settings" />
              <p className="menu__label">Quick access</p>
              <NavItem
                ref={channelsItemRef}
                variant="menu"
                icon={<Icon.Channels />}
                label="Channels"
                state={flow === 'channel' && tour === 2 ? 'highlighted' : 'default'}
                onClick={() => openView('channels')}
              />
              <NavItem variant="menu" icon={<Icon.Users />} label="User settings" />
              <NavItem variant="menu" icon={<Icon.Billing />} label="Billing & usage" />
            </div>
          )}
          {tour && rect && coachRect && (
            <>
              <Spotlight
                rect={rect}
                shape={tour === 1 ? 'circle' : 'rounded'}
                onTargetClick={onTargetClick}
                label={step.title}
                passThrough={tour === 4}
              />
              <CoachMark title={step.title} body={step.body} step={tour} total={4} placement={step.placement} anchorRect={coachRect} onSkip={tour < 4 ? skipTour : undefined} onClose={endTour} />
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
      {view === 'inbox' && !lifecycleDone && (
        <div className="page page--center">
          <span className="empty-icon" aria-hidden="true"><Icon.Inbox width={28} height={28} /></span>
          <h1 className="page__title">{connected ? 'No conversations yet' : 'Your inbox is empty'}</h1>
          <p className="page__desc">
            {connected
              ? `${connected.name} is connected. New messages from customers will appear here.`
              : 'Messages from your customers will appear here once you connect a channel.'}
          </p>
        </div>
      )}

      {view === 'inbox' && lifecycleDone && (
        <div className="settings">
          <aside className="settings__nav" aria-label="Inbox">
            <p className="settings__group">Inbox</p>
            <NavItem variant="menu" icon={<Icon.Inbox />} label="All" state="active" />
            <NavItem variant="menu" icon={<Icon.User />} label="Mine" />
            <NavItem variant="menu" icon={<Icon.Users />} label="Unassigned" />
            <p className="settings__group">Lifecycle</p>
            {savedStages.map((s) => (
              <NavItem key={s.id} variant="menu" icon={<span aria-hidden="true">{s.emoji}</span>} label={s.name} />
            ))}
          </aside>
          <div className="page page--center">
            <span className="empty-icon" aria-hidden="true"><Icon.Inbox width={28} height={28} /></span>
            <h1 className="page__title">No conversations yet</h1>
            <p className="page__desc">New chats land here. Each contact gets a Lifecycle stage, so you can see who to follow up with.</p>
          </div>
        </div>
      )}

      {view === 'general' && (
        <div className="settings">
          {workspaceNav('general')}
          <div className="page">
            <h1 className="page__title">General info</h1>
            <p className="page__desc">Change general workspace settings, like its name and time zone.</p>
            <div className="empty"><p>Workspace name: My New Workspace · Time zone: Asia/Kuala_Lumpur (GMT+08:00)</p></div>
          </div>
        </div>
      )}

      {view === 'lifecycle' && (
        <div className="settings">
          {workspaceNav('lifecycle')}
          <div className="page">
            <h1 className="page__title">Lifecycle</h1>
            <p className="page__desc">Track and manage contacts through every stage of your sales process.</p>
            <div className="page" ref={stagesRef}>
              <div className="catalog__top">
                <p className="catalog__name">Lifecycle stages</p>
                <span className="shell__banner-actions">
                  <Button ref={addStageRef} variant="secondary" size="sm" icon={<Icon.Plus />} disabled={!nextSuggestion || saving} onClick={addStage}>
                    Add stage
                  </Button>
                  <Button size="sm" loading={saving} disabled={!unsaved} onClick={saveStages}>Save</Button>
                </span>
              </div>
              {stages.map((s, i) => {
                const isNew = !savedStages.some((st) => st.id === s.id);
                const tag = i === 0 ? 'Default stage' : i === stages.length - 1 ? 'Won stage' : null;
                return (
                  <div key={s.id} className="channel-card">
                    <span className="catalog__icon" aria-hidden="true">{s.emoji}</span>
                    <div>
                      <p className="catalog__name">{s.name}</p>
                      <p className="crumb">Stage {i + 1}{isNew ? ' · Not saved yet' : ''}</p>
                    </div>
                    {tag && <span className="catalog__tag">{tag}</span>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {view === 'channels' && (
        <div className="settings">
          {workspaceNav('channels')}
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
