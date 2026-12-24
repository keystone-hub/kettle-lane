import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { Button, ChoiceGroup, Steps, TextField, ToolCard } from './index';

it('a busy button cannot be clicked twice', async () => {
  const onClick = vi.fn();
  const { rerender } = render(<Button onClick={onClick}>Reserve</Button>);
  await userEvent.click(screen.getByRole('button'));
  rerender(
    <Button busy onClick={onClick}>
      Reserve
    </Button>,
  );
  await userEvent.click(screen.getByRole('button'));
  expect(onClick).toHaveBeenCalledTimes(1);
});

it('a field is read together with its hint and error', () => {
  render(<TextField label="Email address" hint="For a reminder." error="The @ is missing." />);
  const field = screen.getByRole('textbox', { name: 'Email address' });
  expect(field.getAttribute('aria-invalid')).toBe('true');
  const description = field
    .getAttribute('aria-describedby')!
    .split(' ')
    .map((id) => document.getElementById(id)?.textContent);
  expect(description).toEqual(['For a reminder.', 'The @ is missing.']);
});

it('an answer that is not possible cannot be chosen', async () => {
  const onChange = vi.fn();
  render(
    <ChoiceGroup
      label="Which day?"
      value=""
      onChange={onChange}
      choices={[
        { value: 'wed', label: 'Wednesday', disabled: true },
        { value: 'sat', label: 'Saturday' },
      ]}
    />,
  );
  await userEvent.click(screen.getByLabelText('Wednesday'));
  await userEvent.click(screen.getByLabelText('Saturday'));
  expect(onChange.mock.calls).toEqual([['sat']]);
});

it('steps say where people are', () => {
  render(<Steps steps={['Day', 'Check']} current={2} />);
  expect(screen.getByText(/Step 2 of 2/).textContent).toBe('Step 2 of 2: Check');
});

it('a card is one link with the name of the tool', () => {
  render(<ToolCard name="Drill" goodFor="For holes." number="014" href="#" onShelf={false} backOn="Saturday" picture={null} />);
  expect(screen.getAllByRole('link').map((link) => link.textContent)).toEqual(['Drill']);
  expect(screen.getByText('Back on Saturday')).toBeTruthy();
});
