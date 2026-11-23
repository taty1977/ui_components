import { XMarkIcon } from '@heroicons/react/24/outline';
import type { HTMLAttributes, ReactNode } from 'react';
import {
  componentVariantAppearances,
  resolveVariantTone,
  type ComponentTone,
  type ComponentVariant,
} from '../../types/variants';
import { cn } from '../../utils/cn';
import { toneClasses } from '../button/button.styles';

export interface ChipProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'onClick'> {
  label: string;
  variant?: ComponentVariant;
  tone?: ComponentTone;
  size?: 'sm' | 'md';
  icon?: ReactNode;
  onClick?: () => void;
  onDelete?: () => void;
  deleteLabel?: string;
  disabled?: boolean;
}

export default function Chip({
  label,
  variant = 'default',
  tone = 'primary',
  size = 'md',
  icon,
  onClick,
  onDelete,
  deleteLabel,
  disabled = false,
  className,
  ...props
}: ChipProps) {
  const accent = resolveVariantTone(variant, tone);
  const content = (
    <>
      {icon && (
        <span aria-hidden="true" className="inline-flex size-4 shrink-0">
          {icon}
        </span>
      )}
      <span>{label}</span>
    </>
  );
  const controlClass =
    'inline-flex items-center gap-1.5 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed';

  return (
    <span
      {...props}
      className={cn(
        'inline-flex items-center gap-1 rounded-full font-sans font-semibold',
        size === 'sm' ? 'min-h-6 px-2 text-12' : 'min-h-8 px-3 text-13',
        toneClasses[accent][componentVariantAppearances[variant]],
        !disabled && (onClick || onDelete) && 'transition-opacity hover:opacity-85',
        disabled && 'opacity-45',
        className,
      )}
      data-tone={accent}
      data-variant={variant}
    >
      {onClick ? (
        <button
          type="button"
          disabled={disabled}
          onClick={onClick}
          onKeyUp={(event) => {
            if (onDelete && (event.key === 'Delete' || event.key === 'Backspace')) {
              event.preventDefault();
              onDelete();
            }
          }}
          className={controlClass}
        >
          {content}
        </button>
      ) : (
        <span className="inline-flex items-center gap-1.5">{content}</span>
      )}
      {onDelete && (
        <button
          type="button"
          disabled={disabled}
          aria-label={deleteLabel ?? `Remove ${label}`}
          onClick={onDelete}
          className={cn(controlClass, 'justify-center')}
        >
          <XMarkIcon aria-hidden="true" className="size-4" />
        </button>
      )}
    </span>
  );
}
