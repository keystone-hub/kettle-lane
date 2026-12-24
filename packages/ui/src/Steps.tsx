export interface StepsProps {
  /** The names of the steps, in order. Two to five. */
  steps: string[];
  /** The step people are at now. The first one is 1. */
  current: number;
}

/**
 * Shows where people are in a task with a few steps.
 *
 * **When to use:** a task has two to five pages in a fixed order.
 *
 * **When not to use:** people can visit the pages in any order. Use links.
 *
 * **Usage rules:** one or two words per step. The last step is the confirmation.
 *
 * **Behaviour:** the steps cannot be clicked. People go back with the back button, or with "Change" in the summary.
 *
 * **Accessibility:** a screen reader hears "Step 2 of 4" and the name of the step.
 */
export function Steps({ steps, current }: StepsProps) {
  return (
    <div className="kl-steps">
      <p>
        Step {current} of {steps.length}: <strong>{steps[current - 1]}</strong>
      </p>
      <ol aria-hidden="true">
        {steps.map((step, index) => (
          <li key={step} data-state={index + 1 < current ? 'done' : index + 1 === current ? 'now' : 'later'} />
        ))}
      </ol>
    </div>
  );
}
