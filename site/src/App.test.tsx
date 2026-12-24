import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { expect, it } from 'vitest';
import { App } from './App';

const open = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );

const title = () => screen.getByRole('heading', { level: 1 }).textContent;

/** The one button inside the page. */
const next = () => screen.getByRole('button');

it('finds a tool by the job', async () => {
  open('/');
  await userEvent.type(screen.getByRole('searchbox'), 'curtains');
  expect(screen.getByRole('link', { name: 'Sewing machine' })).toBeTruthy();
  expect(screen.queryByRole('link', { name: 'Drill' })).toBeNull();
});

it('borrows a drill, from the tool to the confirmation', async () => {
  const user = userEvent.setup();
  open('/tools/drill');

  await user.click(next());
  expect(title()).toBe('When do you pick up the drill?');

  await user.click(next());
  expect(screen.getByText('Choose the day you pick it up.')).toBeTruthy();
  await user.click(screen.getAllByRole('radio')[1]);
  await user.click(next());
  expect(title()).toBe('Who is borrowing it?');

  await user.click(next());
  expect(screen.getByRole('alert').textContent).toContain('Two answers need another look');
  await user.type(screen.getByLabelText('Your name'), 'Sam Example');
  await user.type(screen.getByLabelText('Email address'), 'sam@example.com');
  await user.click(next());
  expect(title()).toBe('Is this right?');
  expect(screen.getByText('Sam Example')).toBeTruthy();

  await user.click(next());
  expect(await screen.findByText('The drill is reserved for you', {}, { timeout: 3000 })).toBeTruthy();
  expect(title()).toMatch(/^See you on (Wednesday|Saturday)/);
});

it('a tool that is out cannot be picked up on the first day', () => {
  open('/borrow/ladder/day');
  expect(screen.getAllByRole('radio').map((radio) => (radio as HTMLInputElement).disabled)).toEqual([true, false, false, false]);
});

it('goes back to the first question when someone skips a step', () => {
  open('/borrow/drill/check');
  expect(title()).toBe('When do you pick up the drill?');
});

it('says so when a page does not exist', () => {
  open('/nothing-here');
  expect(title()).toBe('We can’t find this page');
});
