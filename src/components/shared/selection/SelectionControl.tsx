import { useId, type ComponentPropsWithRef, type ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import {
  componentVariantAppearances,
  resolveVariantTone,
  type ComponentSize,
  type ComponentTone,
  type ComponentVariant,
} from '../../../types/variants';
import { toneClasses } from '../../button/button.styles';
import { FieldMessage, resolveFieldMessage } from '../fields/FieldMessage';

export const selectionControlSizeClasses: Record<ComponentSize, string> = {
  default: 'size-5',
  sm: 'size-4',
  md: 'size-5',
  lg: 'size-6',
};

/** Check-glyph scale matched to the shared control sizes. */
export const selectionMarkSizeClasses: Record<ComponentSize, string> = {
  default: 'size-3.5',
  sm: 'size-3',
  md: 'size-3.5',
  lg: 'size-4',
};

/** Radio-dot scale matched to the shared control sizes. */
export const selectionDotSizeClasses: Record<ComponentSize, string> = {
  default: 'size-2',
  sm: 'size-1.5',
  md: 'size-2',
  lg: 'size-2.5',
};

export const selectionLabelSizeClasses: Record<ComponentSize, string> = {
  default: 'text-15',
  sm: 'text-13',
  md: 'text-15',
  lg: 'text-18',
};

interface SelectionControlProps {
  inputProps: ComponentPropsWithRef<'input'>;
  label?: ReactNode;
  helperText?: string;
  size: ComponentSize;
  variant?: ComponentVariant;
  tone: ComponentTone;
  className?: string;
  /** Frame sizing/layout; defaults to the shared square control sizes. */
  controlClassName?: string;
  inputClassName?: string;
  rounded: 'rounded-sm' | 'rounded-full';
  /** Rendered centered inside the tone-styled overlay while checked. */
  indicator?: ReactNode;
  /** Extra layers (e.g. the switch thumb) rendered after the overlay. */
  children?: ReactNode;
}

// Shared frame for checkbox-like controls; the checked overlay reuses Button's tone appearances.
export function SelectionControl({
  inputProps,
  label,
  helperText,
  size,
  variant,
  tone,
  className,
  controlClassName,
  inputClassName,
  rounded,
  indicator,
  children,
}: SelectionControlProps) {
  const generatedId = useId();
  const inputId = inputProps.id ?? generatedId;
  const accent = variant ? resolveVariantTone(variant, tone) : tone;
  const appearance = variant ? componentVariantAppearances[variant] : 'default';
  const disabled = inputProps.disabled;
  const { messageId, describedBy } = resolveFieldMessage({
    fieldId: inputId,
    helperText,
    describedBy: inputProps['aria-describedby'],
  });
  const control = (
    <label
      htmlFor={inputId}
      className={cn(
        'inline-flex items-center gap-2 font-sans text-text-primary',
        selectionLabelSizeClasses[size],
        disabled ? 'cursor-not-allowed opacity-45' : 'cursor-pointer',
        className,
      )}
      data-size={size}
      data-variant={variant}
      data-tone={accent}
    >
      <span className={cn('relative inline-flex shrink-0', controlClassName ?? selectionControlSizeClasses[size])}>
        <input
          {...inputProps}
          id={inputId}
          aria-describedby={describedBy}
          className={cn(
            'peer size-full cursor-[inherit] appearance-none border border-border-subtle bg-background-surface transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current',
            rounded,
            inputClassName,
          )}
        />
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-0 hidden items-center justify-center border border-transparent peer-checked:flex',
            rounded,
            toneClasses[accent][appearance],
          )}
        >
          {indicator}
        </span>
        {children}
      </span>
      {label}
    </label>
  );
  if (!helperText) return control;
  // FieldMessage renders a paragraph, which cannot nest inside the label.
  return (
    <div className="inline-flex flex-col">
      {control}
      <FieldMessage id={messageId} helperText={helperText} />
    </div>
  );
}
