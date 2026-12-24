import type { AnchorHTMLAttributes, ReactNode } from 'react';

export interface TextLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'style'> {
  /** Where the link goes. */
  href: string;
  /** Says where people end up: "Opening hours". */
  children: ReactNode;
}

/**
 * Takes people to another page.
 *
 * **When to use:** someone goes somewhere, and nothing is saved or sent.
 *
 * **When not to use:** to do something. Use `Button`.
 *
 * **Usage rules:** the words say where you end up, also without the text around them. Never "here" or "read more".
 *
 * **Accessibility:** always underlined, so colour is not the only difference.
 */
export function TextLink({ children, ...rest }: TextLinkProps) {
  return (
    <a {...rest} className="kl-link">
      {children}
    </a>
  );
}
