import type { ReactNode } from 'react';

export interface NoticeProps {
  /** `error`: people need to do something. `good`: it worked. `info`: good to know. */
  tone?: 'info' | 'good' | 'error';
  /** The message in one short line. */
  title: string;
  /** What people can do now. */
  children?: ReactNode;
}

/**
 * A message about the whole page.
 *
 * **When to use:** something worked, went wrong, or changes what people can do on this page.
 *
 * **When not to use:** one field is wrong. Use `error` on that field. For something people only like to know, use normal text.
 *
 * **Usage rules:** one notice at a time, above the content. An error says what happened and how to go on. Never blame people.
 *
 * **Motion:** appears with `--motion-calm`. With reduced motion it is there at once.
 *
 * **Accessibility:** an error is read aloud at once, other messages when there is a pause.
 */
export function Notice({ tone = 'info', title, children }: NoticeProps) {
  return (
    <div className={`kl-notice kl-notice-${tone}`} role={tone === 'error' ? 'alert' : 'status'}>
      <strong>{title}</strong>
      {children && <div>{children}</div>}
    </div>
  );
}
