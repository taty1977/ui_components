import type { HTMLAttributes } from 'react';
import { cn } from '../../utils/cn';

export interface PaperProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'outline';
  elevation?: 0 | 1 | 2 | 3;
  square?: boolean;
}

const shadows = { 0: 'shadow-none', 1: 'shadow-sm', 2: 'shadow-md', 3: 'shadow-lg' };

export default function Paper({
  variant = 'default',
  elevation = 1,
  square = false,
  className,
  children,
  ...props
}: PaperProps) {
  return (
    <div
      {...props}
      className={cn(
        'bg-background-surface font-sans text-text-primary',
        !square && 'rounded-md',
        variant === 'outline' ? 'border border-border-subtle' : shadows[elevation],
        className,
      )}
    >
      {children}
    </div>
  );
}
