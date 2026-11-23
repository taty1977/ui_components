import {
  cloneElement,
  useEffect,
  useId,
  useState,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from 'react';
import { paletteToneStyles } from '../../themes/paletteTones';
import type { ComponentTone } from '../../types/variants';
import { cn } from '../../utils/cn';

export interface TooltipProps {
  children: ReactElement<HTMLAttributes<HTMLElement>>;
  title: ReactNode;
  placement?: 'top' | 'bottom' | 'left' | 'right';
  tone?: ComponentTone;
  className?: string;
}

const placementClasses = {
  top: 'bottom-full left-1/2 -translate-x-1/2 pb-2',
  bottom: 'top-full left-1/2 -translate-x-1/2 pt-2',
  left: 'right-full top-1/2 -translate-y-1/2 pr-2',
  right: 'left-full top-1/2 -translate-y-1/2 pl-2',
};

export default function Tooltip({ children, title, placement = 'top', tone, className }: TooltipProps) {
  const id = useId();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const open = !dismissed && (hovered || focused) && title != null && title !== '';

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDismissed(true);
    };
    document.addEventListener('keydown', dismiss);
    return () => document.removeEventListener('keydown', dismiss);
  }, [open]);

  const describedBy =
    [children.props['aria-describedby'], open ? id : undefined].filter(Boolean).join(' ') || undefined;
  const styles = tone ? paletteToneStyles[tone] : undefined;
  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => {
        setHovered(true);
        if (!focused) setDismissed(false);
      }}
      onMouseLeave={() => {
        setHovered(false);
        if (!focused) setDismissed(false);
      }}
      onFocus={() => {
        setFocused(true);
        if (!hovered) setDismissed(false);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setFocused(false);
          if (!hovered) setDismissed(false);
        }
      }}
    >
      {cloneElement(children, { 'aria-describedby': describedBy })}
      {open && (
        <span className={cn('absolute z-50', placementClasses[placement])}>
          <span
            id={id}
            role="tooltip"
            className={cn(
              'block w-max max-w-60 rounded-md px-2 py-1 font-sans text-12 shadow-md',
              styles ? cn(styles.default, styles.defaultText) : 'bg-text-primary text-background-surface',
              className,
            )}
          >
            {title}
          </span>
        </span>
      )}
    </span>
  );
}
