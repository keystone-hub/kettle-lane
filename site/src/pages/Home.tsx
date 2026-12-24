import { Button, PageLayout, TextField, ToolCard } from '@kettle-lane/ui';
import { useState } from 'react';
import { tools } from '../data/tools';

export function Home() {
  const [search, setSearch] = useState('');
  const words = search.trim().toLowerCase();
  const found = tools.filter((tool) => `${tool.name} ${tool.goodFor}`.toLowerCase().includes(words));

  return (
    <PageLayout
      kind="overview"
      title="Borrow it from the neighbourhood"
      intro={<p>Find the tool for your job, choose a day and pick it up. It is free, for a week.</p>}
    >
      <div className="search">
        <TextField label="What is your job?" hint="For example: door, curtains or patio" type="search" value={search} onChange={(event) => setSearch(event.target.value)} />
      </div>
      <h2 aria-live="polite">{words ? `${found.length} ${found.length === 1 ? 'tool' : 'tools'} for “${search.trim()}”` : 'All tools'}</h2>
      {found.length > 0 ? (
        <div className="tools">
          {found.map((tool) => (
            <ToolCard key={tool.id} {...tool} href={`#/tools/${tool.id}`} />
          ))}
        </div>
      ) : (
        <div className="stack">
          <p>We don’t have that one yet. Try another word, or look at all tools.</p>
          <Button variant="secondary" onClick={() => setSearch('')}>
            Show all tools
          </Button>
        </div>
      )}
    </PageLayout>
  );
}
