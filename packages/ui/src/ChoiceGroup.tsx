import { useId } from 'react';

export interface Choice {
  value: string;
  label: string;
  /** One short line that helps to choose. */
  hint?: string;
  /** Not possible now. Say why in the hint. */
  disabled?: boolean;
}

export interface ChoiceGroupProps {
  /** The question. */
  label: string;
  /** Two to six answers, in the order people expect. */
  choices: Choice[];
  /** The answer that is chosen, or an empty text. */
  value: string;
  onChange: (value: string) => void;
  /** What is wrong and how to solve it. */
  error?: string;
}

/**
 * One question with a few answers, all in view.
 *
 * **When to use:** people choose one of two to six answers.
 *
 * **When not to use:** people type their own answer. Use `TextField`.
 *
 * **Usage rules:** choose nothing for people, unless one answer is right for almost everyone. Leave an answer that is not possible now in the list, and say why.
 *
 * **Behaviour:** choosing does not go to the next page by itself. A `Button` does that.
 *
 * **Accessibility:** the arrow keys move between answers. The whole row can be clicked.
 */
export function ChoiceGroup({ label, choices, value, onChange, error }: ChoiceGroupProps) {
  const id = useId();

  return (
    <fieldset className="kl-choices" aria-describedby={error ? `${id}-error` : undefined}>
      <legend>{label}</legend>
      {error && (
        <p id={`${id}-error`} className="kl-error">
          {error}
        </p>
      )}
      {choices.map((choice) => (
        <label key={choice.value} className="kl-choice">
          <input
            type="radio"
            name={id}
            value={choice.value}
            checked={choice.value === value}
            disabled={choice.disabled}
            onChange={() => onChange(choice.value)}
          />
          <span>
            <span className="kl-choice-label">{choice.label}</span>
            {choice.hint && <span className="kl-hint">{choice.hint}</span>}
          </span>
        </label>
      ))}
    </fieldset>
  );
}
