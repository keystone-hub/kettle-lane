import { useId, type InputHTMLAttributes } from 'react';

export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'className' | 'style' | 'id'> {
  /** Always visible above the field. */
  label: string;
  /** Help that people need before they type. */
  hint?: string;
  /** What is wrong and how to solve it. */
  error?: string;
  /** Adds "(optional)" to the label. Fields without it are required. */
  optional?: boolean;
}

/**
 * One line that people fill in.
 *
 * **When to use:** the answer is short and only this person knows it, such as a name or an email address.
 *
 * **When not to use:** there are six answers or fewer. Use `ChoiceGroup`.
 *
 * **Usage rules:** every field has a label. Mark what is optional, not what is required. Never put an example inside the field: it disappears while someone types. Use `hint`.
 *
 * **Behaviour:** check a field after someone goes on, not while they type. The error disappears when the answer is right.
 *
 * **Accessibility:** the hint and the error are read aloud together with the label. Set `autoComplete` for personal details.
 */
export function TextField({ label, hint, error, optional = false, ...rest }: TextFieldProps) {
  const id = useId();
  const described = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ');

  return (
    <div className="kl-field">
      <label htmlFor={id}>
        {label}
        {optional && <span className="kl-quiet"> (optional)</span>}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="kl-hint">
          {hint}
        </p>
      )}
      <input type="text" {...rest} id={id} aria-invalid={error ? true : undefined} aria-describedby={described || undefined} />
      {error && (
        <p id={`${id}-error`} className="kl-error">
          {error}
        </p>
      )}
    </div>
  );
}
