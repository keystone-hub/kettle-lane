import type { Preview } from '@storybook/react-vite';
import '../src/styles.css';

const preview: Preview = {
  tags: ['autodocs'],
  globalTypes: {
    theme: {
      description: 'Theme',
      toolbar: {
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    (Story, { globals, parameters }) => (
      <div
        data-theme={globals.theme}
        style={{
          padding: parameters.layout === 'fullscreen' ? 0 : 'var(--space-6)',
          background: 'var(--color-background)',
          color: 'var(--color-text)',
        }}
      >
        <Story />
      </div>
    ),
  ],
};

export default preview;
