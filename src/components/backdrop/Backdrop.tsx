import type { HTMLAttributes } from 'react';
import { cn } from '../../utils/cn';

export interface BackdropProps extends HTMLAttributes<HTMLDivElement> {
  open: boolean;
}

export default function Backdrop({ open, children, className, ...props }: BackdropProps) {
  if (!open) return null;
  return (
    <div
      {...props}
      className={cn('fixed inset-0 z-40 flex items-center justify-center bg-backdrop-overlay', className)}
    >
      {children}
    </div>
  );
}
