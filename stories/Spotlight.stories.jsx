import { useRef, useState } from 'react';
import { Spotlight, useTargetRect } from '../components/Spotlight/Spotlight.jsx';
import { CoachMark } from '../components/CoachMark/CoachMark.jsx';
import { Button } from '../components/Button/Button.jsx';
import { Icon } from '../components/icons.jsx';

const usage = `
**Spotlight** dims the screen and leaves a hole around one element, so the user knows exactly where to click.

- Use it with **CoachMark**, which explains what to do.
- Get the element's position with \`useTargetRect(ref)\` and pass it as **rect**.
- By default the whole hole is one click target. Clicking the dimmed area makes the highlight pulse, as a nudge.
- Use **passThrough** when the user must choose between several controls inside the hole, such as a row of cards.
- **shape**: rounded for buttons and cards, circle for round icons.

**Don't use** for tips that don't need a click (use CoachMark on its own), or more than one at a time.

The examples below each open in their own frame, because Spotlight covers the whole screen.
`;

export default {
  title: 'Components/Spotlight',
  component: Spotlight,
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: usage }, story: { inline: false, iframeHeight: 320 } },
  },
  argTypes: {
    rect: { control: false, description: 'Position of the element to highlight, from useTargetRect(ref).', table: { type: { summary: 'position' } } },
    shape: { control: false, description: 'Shape of the hole.', table: { type: { summary: 'rounded | circle' }, defaultValue: { summary: 'rounded' } } },
    padding: { control: false, description: 'Space between the element and the edge of the hole, in pixels.', table: { type: { summary: 'number' }, defaultValue: { summary: '6' } } },
    onTargetClick: { control: false, description: 'Runs when the highlighted element is clicked.', table: { type: { summary: 'function' } } },
    label: { control: false, description: 'Name read out by screen readers for the click target.', table: { type: { summary: 'text' }, defaultValue: { summary: 'Highlighted element' } } },
    passThrough: { control: false, description: 'Lets clicks reach the real controls inside the hole.', table: { type: { summary: 'true | false' }, defaultValue: { summary: 'false' } } },
    inline: { control: false, description: 'Keeps it inside its parent instead of covering the whole screen.', table: { type: { summary: 'true | false' }, defaultValue: { summary: 'false' } } },
  },
};

function Demo({ shape = 'rounded', withCoach = false, target = 'button' }) {
  const ref = useRef(null);
  const [on, setOn] = useState(true);
  const rect = useTargetRect(ref, on);
  return (
    <div style={{ minHeight: 'calc(100vh - 2 * var(--space-5))', display: 'grid', placeItems: 'center', gap: 'var(--space-4)' }}>
      <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center' }}>
        <Button variant="secondary">Not highlighted</Button>
        {target === 'icon'
          ? <span ref={ref} aria-label="Settings" style={{ display: 'grid', placeItems: 'center', width: 'var(--control-height-md)', height: 'var(--control-height-md)', borderRadius: 'var(--radius-full)', background: 'var(--color-surface-raised)', color: 'var(--color-text-muted)' }}><Icon.Settings /></span>
          : <Button ref={ref} icon={<Icon.Plus />}>Add item</Button>}
        <Button variant="secondary">Not highlighted</Button>
      </div>
      {!on && <Button variant="ghost" onClick={() => setOn(true)}>Show again</Button>}
      {on && rect && (
        <>
          <Spotlight rect={rect} shape={shape} onTargetClick={() => setOn(false)} />
          {withCoach && <CoachMark title="Add an item" body="Click the button to continue." step={2} total={4} placement="bottom" anchorRect={rect} onSkip={() => setOn(false)} />}
        </>
      )}
    </div>
  );
}

/** Click the highlighted button to continue. Click the dimmed area to see the nudge. */
export const Rounded = { render: () => <Demo /> };

/** For round targets, like an icon in a sidebar. */
export const Circle = { render: () => <Demo shape="circle" target="icon" /> };

/** The real buttons inside the hole stay clickable. */
export const PassThrough = {
  render: () => {
    const ref = useRef(null);
    const rect = useTargetRect(ref, true);
    const [picked, setPicked] = useState(null);
    return (
      <div style={{ minHeight: 'calc(100vh - 2 * var(--space-5))', display: 'grid', placeItems: 'center' }}>
        <div ref={ref} style={{ display: 'flex', gap: 'var(--space-3)' }}>
          {['Email', 'Chat', 'SMS'].map((n) => (
            <Button key={n} variant={picked === n ? 'primary' : 'secondary'} onClick={() => setPicked(n)}>{n}</Button>
          ))}
        </div>
        {rect && <Spotlight rect={rect} padding={12} passThrough />}
      </div>
    );
  },
};

/** Spotlight and CoachMark together, as used in a walkthrough. */
export const WithCoachMark = { render: () => <Demo withCoach /> };
