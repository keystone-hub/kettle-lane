import type { ReactNode } from 'react';

export interface PageLayoutProps {
  /** `overview`: people look around and choose. `task`: people do one thing. */
  kind: 'overview' | 'task';
  /** The one main title of the page. */
  title: string;
  /** One or two sentences below the title. */
  intro?: ReactNode;
  /** Above the title: `Steps`, or a link back. */
  before?: ReactNode;
  /** A message about the whole page: `Notice`. */
  message?: ReactNode;
  /** The content of the page. */
  children: ReactNode;
}

/**
 * The template of a page. Every page starts with one.
 *
 * **When to use:** choose `overview` when people look around and compare. Choose `task` when they do one thing, such as filling in a form or reading one answer.
 *
 * **When not to use:** never put one page layout inside another.
 *
 * **Usage rules:** the order is always the same: before, title, intro, message, content. One page, one question. Two questions means two pages.
 *
 * **Accessibility:** the title is the only `h1`. It gets focus when people go to a new page, so a screen reader reads it.
 */
export function PageLayout({ kind, title, intro, before, message, children }: PageLayoutProps) {
  return (
    <main id="content" tabIndex={-1} className={`kl-page kl-page-${kind}`}>
      {before}
      <h1 tabIndex={-1}>{title}</h1>
      {intro && <div className="kl-intro">{intro}</div>}
      {message}
      {children}
    </main>
  );
}
