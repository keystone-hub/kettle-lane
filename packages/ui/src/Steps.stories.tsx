import type { Meta, StoryObj } from '@storybook/react-vite';
import { Steps } from './Steps';

const meta = {
  title: 'Navigation/Steps',
  component: Steps,
  args: { steps: ['Day', 'Your details', 'Check', 'Done'], current: 1 },
} satisfies Meta<typeof Steps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const First: Story = {};

export const Halfway: Story = { args: { current: 3 } };

export const Last: Story = { args: { current: 4 } };
