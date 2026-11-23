import { cn } from '../../utils/cn';
import type { OrientableProps, Orientation } from '../../types/orientation';

export type ButtonGroupProps = OrientableProps<HTMLDivElement>;

const orientationClasses: Record<Orientation, string> = {
  horizontal: '[&>button:not(:first-child)]:rounded-l-none [&>button:not(:last-child)]:rounded-r-none',
  vertical: 'flex-col [&>button:not(:first-child)]:rounded-t-none [&>button:not(:last-child)]:rounded-b-none',
};

export default function ButtonGroup({
  orientation = 'horizontal',
  className,
  children,
  'aria-label': ariaLabel,
  ...props
}: ButtonGroupProps) {
  return (
    <div
      {...props}
      role="group"
      aria-label={ariaLabel}
      className={cn('inline-flex', orientationClasses[orientation], className)}
    >
      {children}
    </div>
  );
}
