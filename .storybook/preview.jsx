import '../tokens/tokens.css';

/** @type { import('@storybook/react-vite').Preview } */
export default {
  // Every component gets an auto-generated Docs page: all its stories plus a props table.
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    backgrounds: { disable: true },
    controls: { expanded: true },
  },
  decorators: [
    (Story) => (
      <div style={{ background: 'var(--color-bg)', padding: 'var(--space-5)', borderRadius: 'var(--radius-md)' }}>
        <Story />
      </div>
    ),
  ],
};
