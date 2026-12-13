import { CoachMark } from '../components/CoachMark/CoachMark.jsx';

const noop = () => {};

const usage = `
**CoachMark** explains one step of a guided walkthrough, next to the element it points at.

- Use it with **Spotlight**: Spotlight highlights the element, CoachMark says what to do.
- The user moves on by clicking the highlighted element itself. There is no Next button.
- Show **Skip ahead** when there is a later step to jump to. Leave it out on the last step.
- **✕** ends the walkthrough.
- On screens under 600px it becomes a full-width card at the top or bottom.

**Don't use** for general help text or errors (it always points at something), or more than one at a time.

**Writing**: a short title that says what to do or where things are, then one or two short sentences.
`;

export default {
  title: 'Components/CoachMark',
  component: CoachMark,
  parameters: { docs: { description: { component: usage } } },
  args: {
    title: 'Find your reports here',
    body: 'Click Reports to see how your team is doing.',
    step: 1,
    total: 4,
    placement: 'right',
    onSkip: noop,
    onClose: noop,
  },
  argTypes: {
    title: { description: 'What to do, or where things are.', table: { type: { summary: 'text' } } },
    body: { description: 'One or two short sentences.', table: { type: { summary: 'text' }, defaultValue: { summary: 'none' } } },
    step: { control: 'number', description: 'This step\'s number. Leave out to hide the counter and dots.', table: { type: { summary: 'number' }, defaultValue: { summary: 'none' } } },
    total: { control: 'number', description: 'Number of steps in the walkthrough.', table: { type: { summary: 'number' }, defaultValue: { summary: 'none' } } },
    placement: {
      control: 'inline-radio', options: ['right', 'bottom', 'left', 'top'],
      description: 'Which side of the element it sits on. The arrow points back at the element.',
      table: { type: { summary: 'right | bottom | left | top' }, defaultValue: { summary: 'right' } },
    },
    anchorRect: { control: false, description: 'Position of the highlighted element, from useTargetRect. Leave out to show it in place.', table: { type: { summary: 'position' }, defaultValue: { summary: 'none' } } },
    skipLabel: { description: 'Text of the skip button.', table: { type: { summary: 'text' }, defaultValue: { summary: 'Skip ahead' } } },
    onSkip: { control: false, description: 'Runs when Skip ahead is clicked. Leave out to hide Skip ahead.', table: { type: { summary: 'function' }, defaultValue: { summary: 'none' } } },
    onClose: { control: false, description: 'Runs when ✕ is clicked. Leave out to hide ✕.', table: { type: { summary: 'function' }, defaultValue: { summary: 'none' } } },
  },
};

/** Step counter, progress dots, Skip ahead and ✕. */
export const Default = {};

/** No onSkip, so Skip ahead is hidden. Use on the last step. */
export const WithoutSkip = {
  args: { step: 4, placement: 'bottom', title: 'Open a report', body: 'Pick any report to see the details.', onSkip: undefined },
};

/** No step or total, so the counter and dots are hidden. Use for a single tip. */
export const WithoutStepCounter = {
  args: { step: undefined, total: undefined, onSkip: undefined, placement: 'top', title: 'Help is always here', body: 'Click this icon any time to find guides or contact support.' },
};

/** The arrow always points back at the highlighted element. */
export const Placements = {
  render: (args) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, auto)', gap: 'var(--space-6)' }}>
      {['right', 'left', 'bottom', 'top'].map((p) => (
        <CoachMark key={p} {...args} placement={p} title={`placement: ${p}`} body="The arrow points at the highlighted element." />
      ))}
    </div>
  ),
};
