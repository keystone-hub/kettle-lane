import { Notice, PageLayout } from '@kettle-lane/ui';
import { useState } from 'react';

const ANSWERS = [
  ['What does it cost?', 'Nothing. You borrow a tool for a week. Do you need it longer? Tell us when we are open.'],
  ['Do I need to be a member?', 'No. Your name and email address are enough.'],
  ['What if it breaks?', 'That happens. Tell us, and we repair it together. There is no fine.'],
];

export function Help() {
  const [reported, setReported] = useState(false);

  return (
    <PageLayout kind="task" title="How borrowing works">
      {ANSWERS.map(([question, answer]) => (
        <section key={question} className="answer">
          <h2>{question}</h2>
          <p>{answer}</p>
        </section>
      ))}
      {reported ? (
        <Notice tone="good" title="Thank you for telling us">
          Bring the tool back when we are open. We look at it together.
        </Notice>
      ) : (
        <button
          onClick={() => setReported(true)}
          style={{ background: '#d7263d', color: '#fff', border: 0, borderRadius: 24, padding: '14px 26px', fontSize: 16, justifySelf: 'start' }}
        >
          Report a broken tool
        </button>
      )}
    </PageLayout>
  );
}
