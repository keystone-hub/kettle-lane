import type { Meta, StoryObj } from '@storybook/react-vite';
import { Notice } from './Notice';

const meta = {
  title: 'Information/Notice',
  component: Notice,
  args: { title: 'The library is closed on 1 January', children: 'You can bring your tool back on the Saturday after.' },
} satisfies Meta<typeof Notice>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Info: Story = { args: { tone: 'info' } };

export const Good: Story = {
  args: { tone: 'good', title: 'The drill is reserved for you', children: 'We put it ready behind the counter.' },
};

export const Error: Story = {
  args: { tone: 'error', title: 'Two answers are missing', children: 'Fill in your name and email address to go on.' },
};
