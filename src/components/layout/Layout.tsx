import type { HTMLAttributes } from 'react';
import { cn } from '../../utils/cn';

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | false;
  disableGutters?: boolean;
}

const widths = { sm: 'max-w-screen-sm', md: 'max-w-screen-md', lg: 'max-w-screen-lg', xl: 'max-w-screen-xl' };

export function Container({ maxWidth = 'lg', disableGutters = false, className, children, ...props }: ContainerProps) {
  return (
    <div
      {...props}
      className={cn('mx-auto w-full', maxWidth && widths[maxWidth], !disableGutters && 'px-4 sm:px-6', className)}
    >
      {children}
    </div>
  );
}

export interface StackProps extends HTMLAttributes<HTMLDivElement> {
  direction?: 'row' | 'column';
  spacing?: number | string;
}

export function Stack({ direction = 'column', spacing = 8, style, className, children, ...props }: StackProps) {
  return (
    <div
      {...props}
      className={cn('flex', direction === 'column' ? 'flex-col' : 'flex-row', className)}
      style={{ ...style, gap: spacing }}
    >
      {children}
    </div>
  );
}
