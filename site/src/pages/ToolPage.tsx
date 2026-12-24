import { Badge, Button, PageLayout, SummaryList, TextLink } from '@kettle-lane/ui';
import { useNavigate, useParams } from 'react-router';
import { findTool } from '../data/tools';
import { NotFound } from './NotFound';

export function ToolPage() {
  const tool = findTool(useParams().id);
  const navigate = useNavigate();
  if (!tool) return <NotFound />;

  return (
    <PageLayout kind="overview" before={<TextLink href="#/">All tools</TextLink>} title={tool.name} intro={<p>{tool.goodFor}</p>}>
      <div className="tool">
        <div className="tool-picture">{tool.picture}</div>
        <div className="stack">
          <Badge tone={tool.onShelf ? 'good' : 'neutral'}>{tool.onShelf ? 'On the shelf' : `Back on ${tool.backOn}`}</Badge>
          <p>{tool.about}</p>
          <SummaryList
            items={[
              { label: 'Number', value: tool.number },
              { label: 'You can keep it for', value: 'One week' },
              { label: 'Bring', value: tool.bring },
            ]}
          />
          <Button onClick={() => navigate(`/borrow/${tool.id}/day`)}>Choose a day</Button>
        </div>
      </div>
    </PageLayout>
  );
}
