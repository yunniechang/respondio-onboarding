/** @type { import('@storybook/react-vite').StorybookConfig } */
export default {
  stories: ['../stories/**/*.stories.@(js|jsx)', '../stories/**/*.mdx'],
  addons: ['@storybook/addon-docs'],
  framework: { name: '@storybook/react-vite', options: {} },
};
