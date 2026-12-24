import { PageLayout, TextLink } from '@kettle-lane/ui';

export function NotFound() {
  return (
    <PageLayout kind="task" title="We can’t find this page">
      <p>
        The link may be old. <TextLink href="#/">Look at all tools</TextLink>
      </p>
    </PageLayout>
  );
}
