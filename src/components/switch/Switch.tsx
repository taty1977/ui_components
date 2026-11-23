import type { InputHTMLAttributes, ReactNode, Ref } from 'react';
import { cn } from '../../utils/cn';
import type { ComponentSize, ComponentTone, ComponentVariant } from '../../types/variants';
import { SelectionControl } from '../shared/selection/SelectionControl';

export type SwitchVariant = ComponentVariant;
export type SwitchTone = ComponentTone;
export type SwitchSize = ComponentSize;

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type' | 'role'> {
  ref?: Ref<HTMLInputElement>;
  label?: ReactNode;
  helperText?: string;
  size?: SwitchSize;
  variant?: SwitchVariant;
  tone?: SwitchTone;
  inputClassName?: string;
}

const trackSizeClasses: Record<ComponentSize, string> = {
  default: 'h-6 w-11',
  sm: 'h-5 w-9',
  md: 'h-6 w-11',
  lg: 'h-7 w-[52px]',
};
const thumbSizeClasses: Record<ComponentSize, string> = {
  default: 'size-5 peer-checked:translate-x-5',
  sm: 'size-4 peer-checked:translate-x-4',
  md: 'size-5 peer-checked:translate-x-5',
  lg: 'size-6 peer-checked:translate-x-6',
};

export default function Switch({
  label,
  helperText,
  className,
  inputClassName,
  size = 'md',
  variant = 'default',
  tone = 'primary',
  ...props
}: SwitchProps) {
  return (
    <SelectionControl
      label={label}
      helperText={helperText}
      className={className}
      size={size}
      variant={variant}
      tone={tone}
      rounded="rounded-full"
      controlClassName={trackSizeClasses[size]}
      inputClassName={cn('bg-action-hover', inputClassName)}
      inputProps={{ ...props, type: 'checkbox', role: 'switch' }}
    >
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute left-0.5 top-1/2 -translate-y-1/2 rounded-full border border-border-subtle bg-background-surface shadow-sm transition-transform motion-reduce:transition-none',
          thumbSizeClasses[size],
        )}
      />
    </SelectionControl>
  );
}
