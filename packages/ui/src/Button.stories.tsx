import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';

const meta = {
  title: 'Actions/Button',
  component: Button,
  args: { children: 'Choose a day' },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The one main action of a page. */
export const Primary: Story = { args: { variant: 'primary' } };

/** Another action next to the main one. */
export const Secondary: Story = { args: { variant: 'secondary', children: 'Choose another tool' } };

/** An action that few people need. */
export const Quiet: Story = { args: { variant: 'quiet', children: 'Clear the search' } };

/** The button is working. */
export const Busy: Story = { args: { busy: true, children: 'Reserving the drill' } };
