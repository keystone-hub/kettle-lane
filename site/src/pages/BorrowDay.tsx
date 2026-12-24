import { Button, ChoiceGroup, PageLayout, Steps } from '@kettle-lane/ui';
import { useState, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router';
import { openDays } from '../data/days';
import { useReservation } from '../data/reservation';
import { findTool } from '../data/tools';
import { NotFound } from './NotFound';
import { STEPS } from './steps';

export function BorrowDay() {
  const { id = '' } = useParams();
  const tool = findTool(id);
  const navigate = useNavigate();
  const [reservation, save] = useReservation(id);
  const [error, setError] = useState('');
  if (!tool) return <NotFound />;

  // A tool that is out can be picked up from the second open day.
  const choices = openDays(new Date()).map((day, index) => {
    const taken = !tool.onShelf && index === 0;
    return { value: day.value, label: day.label, hint: taken ? 'Someone else still has it then' : `From ${day.hours}`, disabled: taken };
  });

  const next = (event: FormEvent) => {
    event.preventDefault();
    if (!choices.some((choice) => choice.value === reservation.day && !choice.disabled)) {
      setError('Choose the day you pick it up.');
      return;
    }
    navigate(`/borrow/${id}/details`);
  };

  return (
    <PageLayout
      kind="task"
      before={<Steps steps={STEPS} current={1} />}
      title={`When do you pick up the ${tool.name.toLowerCase()}?`}
      intro={<p>You bring it back a week later, on the same day.</p>}
    >
      <form className="stack" onSubmit={next} noValidate>
        <ChoiceGroup
          label="Days we are open"
          choices={choices}
          value={reservation.day}
          onChange={(day) => {
            save({ day });
            setError('');
          }}
          error={error}
        />
        <Button type="submit">Fill in your details</Button>
      </form>
    </PageLayout>
  );
}
