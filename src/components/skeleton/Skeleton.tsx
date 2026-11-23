import type { HTMLAttributes } from 'react';
import { cn } from '../../utils/cn';

export interface SkeletonProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'text' | 'circular' | 'rectangular' | 'rounded';
  animation?: 'pulse' | false;
  width?: number | string;
  height?: number | string;
}

export default function Skeleton({
  variant = 'text',
  animation = 'pulse',
  width,
  height,
  style,
  className,
  ...props
}: SkeletonProps) {
  return (
    <span
      {...props}
      aria-hidden="true"
      className={cn(
        'block bg-action-selected',
        variant === 'text' && 'h-4 rounded',
        variant === 'circular' && 'rounded-full',
        variant === 'rounded' && 'rounded-md',
        animation === 'pulse' && 'motion-safe:animate-pulse',
        className,
      )}
      style={{ ...style, width: width ?? style?.width, height: height ?? style?.height }}
    />
  );
}
