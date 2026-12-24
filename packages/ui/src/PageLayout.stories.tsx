import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';
import { Notice } from './Notice';
import { PageLayout } from './PageLayout';
import { Steps } from './Steps';
import { TextField } from './TextField';

const meta = {
  title: 'Templates/PageLayout',
  component: PageLayout,
  parameters: { layout: 'fullscreen' },
  args: { kind: 'task', title: 'Who is borrowing it?', children: null },
} satisfies Meta<typeof PageLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

/** People look around and choose. */
export const Overview: Story = {
  args: {
    kind: 'overview',
    title: 'Borrow it from the neighbourhood',
    intro: <p>Find the tool for your job, choose a day and pick it up.</p>,
    children: <p>The tools go here.</p>,
  },
};

/** People do one thing. */
export const Task: Story = {
  args: {
    kind: 'task',
    before: <Steps steps={['Day', 'Your details', 'Check', 'Done']} current={2} />,
    children: (
      <>
        <TextField label="Your name" />
        <div>
          <Button>Check your reservation</Button>
        </div>
      </>
    ),
  },
};

/** Something about the whole page is wrong. */
export const TaskWithMessage: Story = {
  args: { ...Task.args, message: <Notice tone="error" title="Your name is missing">Fill it in to go on.</Notice> },
};
