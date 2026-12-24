import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './Badge';

const meta = {
  title: 'Information/Badge',
  component: Badge,
  args: { children: 'On the shelf' },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Good: Story = { args: { tone: 'good' } };

export const Neutral: Story = { args: { tone: 'neutral', children: 'Back on Saturday' } };
