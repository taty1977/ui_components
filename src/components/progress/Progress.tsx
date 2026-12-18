import type { HTMLAttributes } from 'react';
import { paletteToneStyles } from '../../themes/paletteTones';
import type { ComponentTone } from '../../types/variants';
import { cn } from '../../utils/cn';

interface ProgressBaseProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: ComponentTone;
  value?: number;
}

function validateValue(value: number | undefined) {
  if (value !== undefined && (!Number.isFinite(value) || value < 0 || value > 100)) {
    throw new RangeError('Progress value must be between 0 and 100.');
  }
}

export type LinearProgressProps = ProgressBaseProps;
export function LinearProgress({ value, tone = 'primary', className, ...props }: LinearProgressProps) {
  validateValue(value);
  const styles = paletteToneStyles[tone];
  return (
    <span
      {...props}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
      className={cn('relative block h-1 w-full overflow-hidden rounded-full', styles.label, className)}
    >
      <span
        aria-hidden="true"
        className={cn(
          'block h-full rounded-full',
          styles.graphicBackground,
          value === undefined && 'motion-safe:animate-pulse',
        )}
        style={{ width: value === undefined ? '50%' : `${value}%` }}
      />
    </span>
  );
}

export interface CircularProgressProps extends ProgressBaseProps {
  size?: number;
}

export function CircularProgress({
  value,
  tone = 'primary',
  size = 40,
  className,
  style,
  ...props
}: CircularProgressProps) {
  validateValue(value);
  const styles = paletteToneStyles[tone];
  return (
    <span
      {...props}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
      className={cn('inline-flex', styles.graphicText, value === undefined && 'motion-safe:animate-spin', className)}
      style={{ ...style, width: size, height: size }}
    >
      <svg viewBox="0 0 40 40" className="size-full -rotate-90" aria-hidden="true">
        <circle
          cx="20"
          cy="20"
          r="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeDasharray={`${(value ?? 75) * 1.13097} 113.097`}
        />
      </svg>
    </span>
  );
}
