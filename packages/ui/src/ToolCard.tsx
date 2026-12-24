import type { ReactNode } from 'react';
import { Badge } from './Badge';

export interface ToolCardProps {
  /** What people call it: "Drill", not "Impact driver 18V". */
  name: string;
  /** The job it is good for, in one line. */
  goodFor: string;
  /** The number on the yellow label, so people find it on the shelf. */
  number: string;
  /** The page of this tool. */
  href: string;
  /** Is it here now? */
  onShelf: boolean;
  /** When it is not here: the day it comes back. */
  backOn?: string;
  /** A drawing of the tool. */
  picture: ReactNode;
}

/**
 * One tool in a list, with what people need to choose it.
 *
 * **When to use:** people look for a tool or compare a few.
 *
 * **When not to use:** on the page of the tool itself.
 *
 * **Usage rules:** name, job, number and state, always in that order. No button inside: the whole card is the link. A tool that is out stays in the list, with the day it comes back.
 *
 * **Motion:** the drawing moves up a little with `--motion-quick` while someone points at the card. With reduced motion it stays still.
 *
 * **Accessibility:** a screen reader hears one link per card, with the name of the tool. The drawing is decoration.
 */
export function ToolCard({ name, goodFor, number, href, onShelf, backOn, picture }: ToolCardProps) {
  return (
    <article className="kl-card">
      <div className="kl-card-picture" aria-hidden="true">
        {picture}
      </div>
      <h3>
        <a href={href}>{name}</a>
      </h3>
      <p>{goodFor}</p>
      <div className="kl-card-foot">
        <span className="kl-tag">No. {number}</span>
        <Badge tone={onShelf ? 'good' : 'neutral'}>{onShelf ? 'On the shelf' : backOn ? `Back on ${backOn}` : 'Out now'}</Badge>
      </div>
    </article>
  );
}
