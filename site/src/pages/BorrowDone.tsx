import { Notice, PageLayout, Steps, SummaryList, TextLink } from '@kettle-lane/ui';
import { Navigate, useParams } from 'react-router';
import { bringBack, findDay } from '../data/days';
import { useReservation } from '../data/reservation';
import { findTool } from '../data/tools';
import { NotFound } from './NotFound';
import { STEPS } from './steps';

export function BorrowDone() {
  const { id = '' } = useParams();
  const tool = findTool(id);
  const [reservation] = useReservation(id);
  if (!tool) return <NotFound />;
  if (!reservation.day || !reservation.name || !reservation.email) return <Navigate to={`/borrow/${id}/day`} replace />;

  const day = findDay(reservation.day);

  return (
    <PageLayout
      kind="task"
      before={<Steps steps={STEPS} current={4} />}
      title={`See you on ${day.label}`}
      message={
        <Notice tone="good" title={`The ${tool.name.toLowerCase()} is reserved for you`}>
          We put it ready behind the counter.
        </Notice>
      }
    >
      <SummaryList
        items={[
          { label: 'Pick up', value: `${day.label}, ${day.hours}` },
          { label: 'Where', value: '1 Kettle Lane, behind the bakery' },
          { label: 'Bring', value: tool.bring },
          { label: 'Bring back', value: bringBack(reservation.day).label },
        ]}
      />
      <p>
        <TextLink href="#/">Look at other tools</TextLink>
      </p>
    </PageLayout>
  );
}
