import type { ReactNode } from 'react';

export interface BadgeProps {
  /** What the badge says about the tool. */
  tone?: 'good' | 'neutral';
  /** One to three words. */
  children: ReactNode;
}

/**
 * Shows in one to three words how something is doing now.
 *
 * **When to use:** the state helps to choose between tools, such as "On the shelf" or "Back on Saturday".
 *
 * **Usage rules:** one badge per card. The words say it, the colour only helps.
 *
 * **Accessibility:** a badge cannot be clicked and does not get focus.
 */
export function Badge({ tone = 'neutral', children }: BadgeProps) {
  return <span className={`kl-badge kl-badge-${tone}`}>{children}</span>;
}
