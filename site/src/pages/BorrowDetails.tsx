import { Button, Notice, PageLayout, Steps, TextField } from '@kettle-lane/ui';
import { useState, type FormEvent } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router';
import { useReservation, type Reservation } from '../data/reservation';
import { findTool } from '../data/tools';
import { NotFound } from './NotFound';
import { STEPS } from './steps';

const check = ({ name, email }: Reservation) => ({
  name: name.trim() ? '' : 'Fill in your name, so we know who picks it up.',
  email: /^\S+@\S+\.\S+$/.test(email.trim()) ? '' : 'Fill in your email address. It looks like name@example.com.',
});

export function BorrowDetails() {
  const { id = '' } = useParams();
  const tool = findTool(id);
  const navigate = useNavigate();
  const [reservation, save] = useReservation(id);
  const [checked, setChecked] = useState(false);
  if (!tool) return <NotFound />;
  if (!reservation.day) return <Navigate to={`/borrow/${id}/day`} replace />;

  const errors = check(reservation);
  const missing = Object.values(errors).filter(Boolean).length;

  const next = (event: FormEvent) => {
    event.preventDefault();
    if (missing) setChecked(true);
    else navigate(`/borrow/${id}/check`);
  };

  return (
    <PageLayout
      kind="task"
      before={<Steps steps={STEPS} current={2} />}
      title="Who is borrowing it?"
      intro={<p>We only use this for your reservation.</p>}
      message={
        checked && missing > 0 ? (
          <Notice tone="error" title={missing === 1 ? 'One answer needs another look' : 'Two answers need another look'}>
            You see below what is missing.
          </Notice>
        ) : undefined
      }
    >
      <form className="stack" onSubmit={next} noValidate>
        <TextField
          label="Your name"
          autoComplete="name"
          value={reservation.name}
          onChange={(event) => save({ name: event.target.value })}
          error={checked ? errors.name : ''}
        />
        <TextField
          label="Email address"
          hint="We send you a reminder on the day before."
          type="email"
          autoComplete="email"
          value={reservation.email}
          onChange={(event) => save({ email: event.target.value })}
          error={checked ? errors.email : ''}
        />
        <TextField
          label="Phone number"
          hint="Only if something changes on the day itself."
          type="tel"
          autoComplete="tel"
          optional
          value={reservation.phone}
          onChange={(event) => save({ phone: event.target.value })}
        />
        <Button type="submit">Check your reservation</Button>
      </form>
    </PageLayout>
  );
}
