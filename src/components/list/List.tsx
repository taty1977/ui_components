import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';
import { paletteToneStyles } from '../../themes/paletteTones';
import type { ComponentTone } from '../../types/variants';
import { cn } from '../../utils/cn';

export interface ListProps extends HTMLAttributes<HTMLUListElement> {
  dense?: boolean;
}

export function List({ dense = false, className, children, ...props }: ListProps) {
  return (
    <ul
      {...props}
      className={cn('m-0 list-none p-0 font-sans text-text-primary', dense && 'text-13 [&>li]:py-1', className)}
    >
      {children}
    </ul>
  );
}

export interface ListItemProps extends HTMLAttributes<HTMLLIElement> {
  dense?: boolean;
  disableGutters?: boolean;
  divider?: boolean;
}

export function ListItem({
  dense = false,
  disableGutters = false,
  divider = false,
  className,
  children,
  ...props
}: ListItemProps) {
  return (
    <li
      {...props}
      className={cn(
        'flex items-center gap-3',
        dense ? 'py-1' : 'py-2',
        !disableGutters && 'px-4',
        divider && 'border-b border-border-subtle',
        className,
      )}
    >
      {children}
    </li>
  );
}

export interface ListItemButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  tone?: ComponentTone;
}

export function ListItemButton({
  selected = false,
  tone = 'primary',
  type = 'button',
  className,
  children,
  ...props
}: ListItemButtonProps) {
  const styles = paletteToneStyles[tone];
  return (
    <button
      {...props}
      type={type}
      className={cn(
        'flex w-full items-center gap-3 rounded-md px-4 py-2 text-left transition-colors hover:bg-action-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-45',
        selected && cn(styles.label, styles.text),
        className,
      )}
    >
      {children}
    </button>
  );
}

export interface ListItemTextProps extends HTMLAttributes<HTMLDivElement> {
  primary?: ReactNode;
  secondary?: ReactNode;
}

export function ListItemText({ primary, secondary, children, className, ...props }: ListItemTextProps) {
  return (
    <div {...props} className={cn('min-w-0 flex-1', className)}>
      {primary != null && <div>{primary}</div>}
      {secondary != null && <div className="text-13 text-text-secondary">{secondary}</div>}
      {children}
    </div>
  );
}
