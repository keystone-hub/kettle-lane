import type { ButtonHTMLAttributes, ReactNode } from 'react';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'style'> {
  /** How much the button stands out. */
  variant?: 'primary' | 'secondary' | 'quiet';
  /** The button is working. It keeps its width and cannot be clicked twice. */
  busy?: boolean;
  /** A verb first, then what happens: "Choose a day". */
  children: ReactNode;
}

/**
 * Does something on this page, or takes people to the next step.
 *
 * **When to use:** someone sends, saves, chooses or goes on to the next step.
 *
 * **When not to use:** to go to another page without doing anything. Use `TextLink`.
 *
 * **Usage rules:** one primary button per page. Start with a verb and say what happens. Never "Submit", "OK" or "Click here".
 *
 * **Behaviour:** `busy` shows that the button is working and stops a second click. Do not disable a button to show that a form is not complete: let people click, and show what is missing.
 *
 * **Motion:** the colour changes with `--motion-quick`. With reduced motion it changes at once.
 *
 * **Accessibility:** at least 48 pixels high. The focus ring is always visible.
 */
export function Button({ variant = 'primary', busy = false, type = 'button', children, onClick, ...rest }: ButtonProps) {
  return (
    <button
      {...rest}
      type={type}
      className={`kl-button kl-button-${variant}`}
      aria-disabled={busy || undefined}
      onClick={(event) => (busy ? event.preventDefault() : onClick?.(event))}
    >
      {busy && <span className="kl-spinner" aria-hidden="true" />}
      {children}
    </button>
  );
}
