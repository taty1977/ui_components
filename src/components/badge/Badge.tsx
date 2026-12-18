import type { HTMLAttributes, ReactNode } from 'react';
import { paletteToneStyles } from '../../themes/paletteTones';
import type { ComponentTone } from '../../types/variants';
import { cn } from '../../utils/cn';

export interface BadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'content'> {
  children: ReactNode;
  /** Visual-only content; include its meaning in the child control's accessible name. */
  badgeContent?: ReactNode;
  tone?: ComponentTone;
  variant?: 'standard' | 'dot';
  max?: number;
  showZero?: boolean;
  invisible?: boolean;
  anchorOrigin?: { vertical: 'top' | 'bottom'; horizontal: 'left' | 'right' };
  overlap?: 'rectangular' | 'circular';
}

export default function Badge({
  children,
  badgeContent,
  tone = 'primary',
  variant = 'standard',
  max = 99,
  showZero = false,
  invisible = false,
  anchorOrigin = { vertical: 'top', horizontal: 'right' },
  overlap = 'rectangular',
  className,
  ...props
}: BadgeProps) {
  const hidden = invisible || (variant === 'standard' && (badgeContent == null || (badgeContent === 0 && !showZero)));
  const content = typeof badgeContent === 'number' && badgeContent > max ? `${max}+` : badgeContent;
  const position = overlap === 'circular' ? '20%' : '0%';
  const styles = paletteToneStyles[tone];

  return (
    <span {...props} className={cn('relative inline-flex shrink-0', className)}>
      {children}
      {!hidden && (
        <span
          aria-hidden="true"
          className={cn(
            'absolute z-10 inline-flex items-center justify-center rounded-full font-sans text-12 font-semibold leading-none ring-1 ring-background-surface',
            styles.default,
            styles.defaultText,
            variant === 'dot' ? 'size-2' : 'min-h-5 min-w-5 px-1',
          )}
          style={{
            [anchorOrigin.vertical]: position,
            [anchorOrigin.horizontal]: position,
            transform: `translate(${anchorOrigin.horizontal === 'right' ? '50%' : '-50%'}, ${anchorOrigin.vertical === 'top' ? '-50%' : '50%'})`,
          }}
        >
          {variant === 'standard' ? <span className="inline-block translate-y-px">{content}</span> : null}
        </span>
      )}
    </span>
  );
}
