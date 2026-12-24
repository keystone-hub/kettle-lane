import { Button, PageLayout, Steps, SummaryList } from '@kettle-lane/ui';
import { useEffect, useRef, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router';
import { bringBack, findDay } from '../data/days';
import { useReservation } from '../data/reservation';
import { findTool } from '../data/tools';
import { NotFound } from './NotFound';
import { STEPS } from './steps';

export function BorrowCheck() {
  const { id = '' } = useParams();
  const tool = findTool(id);
  const navigate = useNavigate();
  const [reservation] = useReservation(id);
  const [busy, setBusy] = useState(false);
  const timer = useRef<number>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  if (!tool) return <NotFound />;
  if (!reservation.day || !reservation.name || !reservation.email) return <Navigate to={`/borrow/${id}/details`} replace />;

  const day = findDay(reservation.day);

  // There is no real library behind this site, so nothing is sent.
  const reserve = () => {
    setBusy(true);
    timer.current = window.setTimeout(() => navigate(`/borrow/${id}/done`), 700);
  };

  return (
    <PageLayout kind="task" before={<Steps steps={STEPS} current={3} />} title="Is this right?">
      <SummaryList
        items={[
          { label: 'Tool', value: `${tool.name}, no. ${tool.number}`, changeHref: '#/' },
          { label: 'Pick up', value: `${day.label}, ${day.hours}`, changeHref: `#/borrow/${id}/day` },
          { label: 'Bring back', value: bringBack(reservation.day).label },
          { label: 'Name', value: reservation.name, changeHref: `#/borrow/${id}/details` },
          { label: 'Email address', value: reservation.email, changeHref: `#/borrow/${id}/details` },
          { label: 'Phone number', value: reservation.phone || 'Not filled in', changeHref: `#/borrow/${id}/details` },
        ]}
      />
      <div>
        <Button busy={busy} onClick={reserve}>
          Submit
        </Button>
      </div>
    </PageLayout>
  );
}
