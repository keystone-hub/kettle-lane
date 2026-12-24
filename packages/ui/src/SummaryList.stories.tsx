import type { Meta, StoryObj } from '@storybook/react-vite';
import { SummaryList } from './SummaryList';

const meta = {
  title: 'Information/SummaryList',
  component: SummaryList,
  args: {
    items: [
      { label: 'Tool', value: 'Drill, no. 014' },
      { label: 'Pick up', value: 'Saturday 16 January, 10:00 to 14:00' },
    ],
  },
} satisfies Meta<typeof SummaryList>;

export default meta;
type Story = StoryObj<typeof meta>;

/** After sending: nothing can be changed here any more. */
export const Default: Story = {};

/** Before sending: every answer can be changed. */
export const WithChange: Story = {
  args: {
    items: [
      { label: 'Tool', value: 'Drill, no. 014', changeHref: '#' },
      { label: 'Pick up', value: 'Saturday 16 January, 10:00 to 14:00', changeHref: '#' },
    ],
  },
};
