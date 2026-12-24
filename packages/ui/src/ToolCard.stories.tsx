import type { Meta, StoryObj } from '@storybook/react-vite';
import { ToolCard } from './ToolCard';

const drill = (
  <svg viewBox="0 0 120 80" height="100%" fill="currentColor">
    <path d="M22 18h52a8 8 0 0 1 8 8v10a8 8 0 0 1-8 8H58l5 22H42l-7-22H22a8 8 0 0 1-8-8V26a8 8 0 0 1 8-8Z" />
    <path d="M82 25h10v12H82zM92 29h22v4H92z" />
  </svg>
);

const meta = {
  title: 'Information/ToolCard',
  component: ToolCard,
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 340 }}>
        <Story />
      </div>
    ),
  ],
  args: { name: 'Drill', goodFor: 'For holes in wood, brick and concrete.', number: '014', href: '#', onShelf: true, picture: drill },
} satisfies Meta<typeof ToolCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OnTheShelf: Story = {};

export const Out: Story = { args: { onShelf: false, backOn: 'Saturday' } };
