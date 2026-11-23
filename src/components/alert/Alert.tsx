import type { HTMLAttributes, ReactNode } from 'react';
import {
  CheckCircleIcon,
  ExclamationCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import { paletteToneStyles } from '../../themes/paletteTones';
import type { ComponentAppearance, ComponentTone } from '../../types/variants';
import { cn } from '../../utils/cn';
export type AlertSeverity = 'success' | 'info' | 'warning' | 'error';
export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  severity?: AlertSeverity;
  tone?: ComponentTone;
  variant?: ComponentAppearance;
  title?: ReactNode;
  icon?: ReactNode | false;
  action?: ReactNode;
  onClose?: () => void;
  closeLabel?: string;
}

const icons = {
  success: CheckCircleIcon,
  info: InformationCircleIcon,
  warning: ExclamationTriangleIcon,
  error: ExclamationCircleIcon,
};

export default function Alert({
  severity = 'success',
  tone = severity,
  variant = 'label',
  title,
  icon,
  action,
  onClose,
  closeLabel = 'Close',
  role = 'alert',
  children,
  className,
  ...props
}: AlertProps) {
  const styles = paletteToneStyles[tone];
  const Icon = icons[severity];
  const appearanceClasses: Record<ComponentAppearance, string> = {
    default: cn(styles.default, styles.defaultText),
    label: cn(styles.label, styles.text),
    outline: cn('border bg-background-surface', styles.mainBorder, styles.text),
    text: styles.text,
  };

  return (
    <div
      {...props}
      role={role}
      className={cn(
        'flex items-start gap-3 rounded-md px-4 py-3 font-sans text-15',
        appearanceClasses[variant],
        className,
      )}
    >
      {icon !== false && (
        <span aria-hidden="true" className="inline-flex size-5 shrink-0">
          {icon ?? <Icon />}
        </span>
      )}
      <div className="min-w-0 flex-1">
        {title != null && <div className="font-semibold">{title}</div>}
        {children}
      </div>
      {action ??
        (onClose && (
          <button
            type="button"
            aria-label={closeLabel}
            onClick={onClose}
            className="inline-flex size-6 shrink-0 items-center justify-center rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-current"
          >
            <XMarkIcon aria-hidden="true" className="size-5" />
          </button>
        ))}
    </div>
  );
}
