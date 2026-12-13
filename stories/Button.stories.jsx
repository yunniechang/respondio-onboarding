import { Button } from '../components/Button/Button.jsx';
import { Icon } from '../components/icons.jsx';

const usage = `
**Button** triggers an action.

- **Primary**: the main action in an area. One per area.
- **Secondary**: other actions next to it.
- **Ghost**: optional, low-emphasis actions.

**Don't use** for navigation, such as sidebar or menu links, or without a text label.

**Labels** are short, sentence case, and start with a verb: "Save changes", not "Changes".

**In code**, Button also takes normal button attributes, such as \`onClick\`, \`type\` and \`aria-label\`.
`;

export default {
  title: 'Components/Button',
  component: Button,
  parameters: { docs: { description: { component: usage } } },
  args: { children: 'Save changes', variant: 'primary', size: 'md', loading: false, disabled: false },
  argTypes: {
    children: { description: 'The label.', table: { type: { summary: 'text' } } },
    variant: {
      control: 'inline-radio', options: ['primary', 'secondary', 'ghost'],
      description: 'Visual weight. See Usage.',
      table: { type: { summary: 'primary | secondary | ghost' }, defaultValue: { summary: 'primary' } },
    },
    size: {
      control: 'inline-radio', options: ['md', 'sm'],
      description: 'md is the default. sm is for tight spaces like cards and tooltips.',
      table: { type: { summary: 'md | sm' }, defaultValue: { summary: 'md' } },
    },
    icon: {
      control: 'inline-radio', options: ['none', 'plus', 'play'],
      mapping: { none: undefined, plus: <Icon.Plus />, play: <Icon.Play /> },
      description: 'Icon shown before the label. Use one from icons.jsx.',
      table: { type: { summary: 'icon' }, defaultValue: { summary: 'none' } },
    },
    loading: {
      control: 'boolean', description: 'Shows a spinner and blocks clicks while the action runs.',
      table: { type: { summary: 'true | false' }, defaultValue: { summary: 'false' } },
    },
    disabled: {
      control: 'boolean', description: 'Greyed out and cannot be clicked.',
      table: { type: { summary: 'true | false' }, defaultValue: { summary: 'false' } },
    },
  },
};

export const Primary = {};
export const Secondary = { args: { variant: 'secondary', children: 'Cancel' } };
export const Ghost = { args: { variant: 'ghost', children: 'Learn more' } };
export const WithIcon = { args: { icon: 'plus', children: 'Add item' } };
export const Small = { args: { size: 'sm', variant: 'secondary', children: 'Edit' } };
export const Loading = { args: { loading: true, children: 'Saving' } };
export const Disabled = { args: { disabled: true } };
export const Hover = {
  parameters: { docs: { description: { story: 'Move your pointer over the button to see the hover colour.' } } },
};
