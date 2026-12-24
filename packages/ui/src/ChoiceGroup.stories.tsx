import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { ChoiceGroup } from './ChoiceGroup';

const meta = {
  title: 'Forms/ChoiceGroup',
  component: ChoiceGroup,
  args: {
    label: 'When do you pick it up?',
    choices: [
      { value: 'wed', label: 'Wednesday 13 January', hint: 'From 16:00 to 20:00' },
      { value: 'sat', label: 'Saturday 16 January', hint: 'From 10:00 to 14:00' },
    ],
    value: '',
    onChange: () => {},
  },
  render: function Render(args) {
    const [value, setValue] = useState(args.value);
    return <ChoiceGroup {...args} value={value} onChange={setValue} />;
  },
} satisfies Meta<typeof ChoiceGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Chosen: Story = { args: { value: 'sat' } };

export const WithError: Story = { args: { error: 'Choose the day you pick it up.' } };

export const NotPossibleNow: Story = {
  args: {
    choices: [
      { value: 'wed', label: 'Wednesday 13 January', hint: 'Someone else has it then', disabled: true },
      { value: 'sat', label: 'Saturday 16 January', hint: 'From 10:00 to 14:00' },
    ],
  },
};
