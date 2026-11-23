import type { InputHTMLAttributes, ReactNode, Ref } from 'react';
import { cn } from '../../utils/cn';
import type { ComponentSize, ComponentTone } from '../../types/variants';
import { SelectionControl, selectionDotSizeClasses } from '../shared/selection/SelectionControl';

export type RadioTone = ComponentTone;
export type RadioSize = ComponentSize;

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  ref?: Ref<HTMLInputElement>;
  label?: ReactNode;
  helperText?: string;
  size?: RadioSize;
  tone?: RadioTone;
  inputClassName?: string;
}

export default function Radio({
  label,
  helperText,
  className,
  inputClassName,
  size = 'md',
  tone = 'primary',
  ...props
}: RadioProps) {
  return (
    <SelectionControl
      label={label}
      helperText={helperText}
      className={className}
      inputClassName={inputClassName}
      size={size}
      tone={tone}
      rounded="rounded-full"
      // The dot inherits the overlay's tone text color.
      indicator={<span className={cn('rounded-full bg-current', selectionDotSizeClasses[size])} />}
      inputProps={{ ...props, type: 'radio' }}
    />
  );
}
