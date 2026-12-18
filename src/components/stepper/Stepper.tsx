import { useState, type HTMLAttributes, type ReactNode } from 'react';
import { paletteToneStyles, type PaletteTone } from '../../themes/paletteTones';
import { cn } from '../../utils/cn';

export type StepperTone = PaletteTone;

export interface StepperStep {
  title: string;
  description?: string;
  icon?: ReactNode;
  content?: ReactNode;
}

export interface StepperProps extends Omit<HTMLAttributes<HTMLOListElement>, 'onChange' | 'onSelect'> {
  steps: StepperStep[];
  activeStep?: number;
  defaultStep?: number;
  onStepPress?: (index: number) => void;
  tone?: StepperTone;
  completedIcon?: ReactNode;
  getStepLabel?: (step: StepperStep, index: number) => string;
}

export interface StepperViewProps extends StepperProps {
  activeIndex: number;
  onSelect: (index: number) => void;
}

const INACTIVE_BG = 'bg-action-disabled';
const CIRCLE_TEXT_CLASS = 'text-13 font-semibold';

function validateStepIndex(name: 'activeStep' | 'defaultStep', index: number, stepCount: number) {
  if (!Number.isSafeInteger(index) || index < 0 || index >= stepCount) {
    throw new RangeError(`Stepper ${name} must be within the step count.`);
  }
}

export function StepperView({
  steps,
  tone = 'primary',
  completedIcon,
  getStepLabel,
  className,
  activeIndex,
  onSelect,
  ...props
}: StepperViewProps) {
  validateStepIndex('activeStep', activeIndex, steps.length);
  const styles = paletteToneStyles[tone];
  const defaultStepLabel = (step: StepperStep, index: number) => `Step ${index + 1}: ${step.title}`;

  return (
    <ol
      {...props}
      className={cn('m-0 list-none p-4 font-sans', className)}
      aria-label={props['aria-label'] ?? 'Progress'}
    >
      {steps.map((step, index) => {
        const isCompleted = index < activeIndex;
        const isActive = index === activeIndex;
        const isLast = index === steps.length - 1;
        const circleBg = isCompleted || isActive ? styles.default : INACTIVE_BG;
        const circleText = isCompleted || isActive ? styles.defaultText : 'text-text-primary';
        const lineClass = isCompleted ? styles.graphicBackground : INACTIVE_BG;
        const titleClass = isActive ? styles.text : isCompleted ? 'text-text-primary' : 'text-text-secondary';
        const label = (getStepLabel ?? defaultStepLabel)(step, index);
        const circleContent = isCompleted
          ? (completedIcon ?? <span className={CIRCLE_TEXT_CLASS}>{index + 1}</span>)
          : (step.icon ?? <span className={CIRCLE_TEXT_CLASS}>{index + 1}</span>);

        return (
          <li key={index} className="flex">
            <div className="mr-3 flex items-center flex-col">
              <button
                type="button"
                aria-label={`Select ${label.toLowerCase()}`}
                aria-current={isActive ? 'step' : undefined}
                onClick={() => onSelect(index)}
                className={cn(
                  'relative z-10 inline-flex size-8 shrink-0 items-center justify-center rounded-full outline-none',
                  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
                  circleText,
                  circleBg,
                )}
              >
                {circleContent}
              </button>
              {!isLast ? <span aria-hidden="true" className={cn('my-1 min-h-8 w-0.5 flex-1', lineClass)} /> : null}
            </div>
            <div className="min-w-0 flex-1 pb-6">
              <button
                type="button"
                aria-label={label}
                aria-current={isActive ? 'step' : undefined}
                onClick={() => onSelect(index)}
                className={cn(
                  'block w-full rounded-sm text-left outline-none',
                  step.description ? '' : 'min-h-8 flex items-center',
                  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
                )}
              >
                <span className={cn('block text-15 font-semibold', titleClass)}>{step.title}</span>
                {step.description ? (
                  <span className="mt-0.5 block text-13 text-text-secondary">{step.description}</span>
                ) : null}
              </button>
              {isActive && step.content ? <div className="mt-3">{step.content}</div> : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function Stepper({ steps, activeStep, defaultStep = 0, onStepPress, ...props }: StepperProps) {
  if (steps.length === 0) throw new RangeError('Stepper steps must contain at least one step.');
  const [internalStep, setInternalStep] = useState(defaultStep);
  validateStepIndex('defaultStep', activeStep ?? internalStep, steps.length);
  const activeIndex = activeStep ?? internalStep;

  const handleSelect = (index: number) => {
    if (activeStep === undefined) setInternalStep(index);
    onStepPress?.(index);
  };

  return <StepperView {...props} steps={steps} activeIndex={activeIndex} onSelect={handleSelect} />;
}

export default Stepper;
