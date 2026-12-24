import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextField } from './TextField';

const meta = {
  title: 'Forms/TextField',
  component: TextField,
  args: { label: 'Your name' },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithHint: Story = {
  args: { label: 'Email address', type: 'email', hint: 'We send you a reminder on the day before.' },
};

export const Optional: Story = { args: { label: 'Phone number', type: 'tel', optional: true } };

export const WithError: Story = {
  args: {
    label: 'Email address',
    type: 'email',
    defaultValue: 'sam.example.com',
    error: 'The @ is missing. An email address looks like name@example.com.',
  },
};
