import type { ReactNode } from 'react';

export interface SummaryItem {
  label: string;
  value: ReactNode;
  /** Where people can change this answer. */
  changeHref?: string;
}

export interface SummaryListProps {
  items: SummaryItem[];
}

/**
 * Everything someone chose, to check it once more.
 *
 * **When to use:** before people send something, and after it worked.
 *
 * **When not to use:** to compare tools. Use `ToolCard`.
 *
 * **Usage rules:** use the same words as in the steps before. Before sending, every answer can be changed.
 *
 * **Accessibility:** every "Change" link also says what it changes.
 */
export function SummaryList({ items }: SummaryListProps) {
  return (
    <dl className="kl-summary">
      {items.map((item) => (
        <div key={item.label}>
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
          {item.changeHref && (
            <dd className="kl-summary-change">
              <a className="kl-link" href={item.changeHref}>
                Change<span className="kl-sr"> {item.label.toLowerCase()}</span>
              </a>
            </dd>
          )}
        </div>
      ))}
    </dl>
  );
}
