import type { InputHTMLAttributes, ReactNode, Ref } from 'react';
import { CheckIcon } from '@heroicons/react/24/solid';
import type { ComponentSize, ComponentTone } from '../../types/variants';
import { SelectionControl, selectionMarkSizeClasses } from '../shared/selection/SelectionControl';

export type CheckboxTone = ComponentTone;
export type CheckboxSize = ComponentSize;

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  ref?: Ref<HTMLInputElement>;
  label?: ReactNode;
  helperText?: string;
  size?: CheckboxSize;
  tone?: CheckboxTone;
  inputClassName?: string;
}

export default function Checkbox({
  label,
  helperText,
  className,
  inputClassName,
  size = 'md',
  tone = 'primary',
  ...props
}: CheckboxProps) {
  return (
    <SelectionControl
      label={label}
      helperText={helperText}
      className={className}
      inputClassName={inputClassName}
      size={size}
      tone={tone}
      rounded="rounded-sm"
      indicator={<CheckIcon className={selectionMarkSizeClasses[size]} />}
      inputProps={{ ...props, type: 'checkbox' }}
    />
  );
}
