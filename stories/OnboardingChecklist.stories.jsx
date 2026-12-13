import { useState } from 'react';
import { OnboardingChecklist } from '../components/OnboardingChecklist/OnboardingChecklist.jsx';

const usage = `
**OnboardingChecklist** is a floating "Get started" card that lists setup steps and follows the user on every page.

- One step is open at a time. It shows a short description, a primary action, and an optional video link.
- Done steps get a green tick. Progress shows as a bar and "X of Y".
- It minimises to a small pill. Click the pill to open it again.
- There is no "close forever" button, so users can always find their way back.
- Use **message** for a short confirmation after a step is done.

**Don't use** for more than about 5 steps, for things that aren't setup tasks, or more than one checklist on screen.

**Writing**: step titles start with a verb ("Invite teammates"). The action label says what completes the step.
`;

const base = [
  { id: 'channel', title: 'Connect a channel', description: 'Bring WhatsApp, Instagram and other chats into one inbox.', status: 'todo', actionLabel: 'Connect channel', videoLabel: '1-min video' },
  { id: 'lifecycle', title: 'Set up Lifecycle stages', description: 'Track every customer from new lead to paying customer.', status: 'todo', actionLabel: 'Set up Lifecycle', videoLabel: '1-min video' },
  { id: 'agent', title: 'Set up an AI Agent', description: 'Reply instantly, 24/7, and hand chats to your team when needed.', status: 'todo', actionLabel: 'Set up AI Agent', videoLabel: '1-min video' },
  { id: 'invite', title: 'Invite teammates', description: 'Share the inbox so no customer message waits.', status: 'todo', actionLabel: 'Invite teammates' },
];
const withDone = (n) => base.map((s, i) => (i < n ? { ...s, status: 'done' } : s));

export default {
  title: 'Components/OnboardingChecklist',
  component: OnboardingChecklist,
  parameters: { docs: { description: { component: usage } } },
  args: { steps: base, activeId: 'channel', position: 'static' },
  argTypes: {
    title: { description: 'Heading of the card and the pill.', table: { type: { summary: 'text' }, defaultValue: { summary: 'Get started' } } },
    steps: {
      control: false,
      description: 'The steps, in order. Each has: id, title, description, status (todo or done), actionLabel and onAction, and optionally videoLabel and onVideo.',
      table: { type: { summary: 'list of steps' } },
    },
    activeId: { control: 'text', description: 'id of the open step. Usually the first one not done.', table: { type: { summary: 'text' }, defaultValue: { summary: 'none' } } },
    onSelectStep: { control: false, description: 'Runs when a step is clicked, with its id.', table: { type: { summary: 'function' } } },
    minimised: { control: 'boolean', description: 'Shows only the pill.', table: { type: { summary: 'true | false' }, defaultValue: { summary: 'false' } } },
    onToggle: { control: false, description: 'Runs when the chevron or pill is clicked.', table: { type: { summary: 'function' } } },
    message: { control: 'text', description: 'Short confirmation shown at the top.', table: { type: { summary: 'text' }, defaultValue: { summary: 'none' } } },
    position: {
      control: 'inline-radio', options: ['fixed', 'static'],
      description: 'fixed sits in the bottom-right corner of the screen. static sits in place, as in these examples.',
      table: { type: { summary: 'fixed | static' }, defaultValue: { summary: 'fixed' } },
    },
  },
};

/** Nothing done yet. The first step is open. */
export const Default = {};

/** Some steps done, the next one open, with a confirmation message. */
export const InProgress = { args: { steps: withDone(1), activeId: 'lifecycle', message: 'Instagram connected. Next: set up Lifecycle.' } };

/** Every step done. */
export const Completed = { args: { steps: withDone(4), activeId: null, message: "You're all set up." } };

/** Shrunk to a pill that shows progress. */
export const Minimised = { args: { steps: withDone(1), minimised: true } };

/** Try it: click steps to open them, and the chevron or pill to minimise and reopen. */
export const Interactive = {
  render: () => {
    const [active, setActive] = useState('channel');
    const [min, setMin] = useState(false);
    return <OnboardingChecklist steps={base} activeId={active} onSelectStep={setActive} minimised={min} onToggle={() => setMin((m) => !m)} position="static" />;
  },
};
