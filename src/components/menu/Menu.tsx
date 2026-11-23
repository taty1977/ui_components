import { useEffect, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { createEscapeKeyHandler } from '../../utils/escapeKey';
import { createOutsidePointerDownHandler } from '../../utils/outsidePointerDown';
import { createRovingFocusKeyDownHandler } from '../../utils/rovingFocus';
import { resolveVariantTone, type ComponentTone, type ComponentVariant } from '../../types/variants';
import { toneClasses } from '../button/button.styles';
import Button from '../button/Button';

export interface MenuItem {
  label: ReactNode;
  onSelect?: () => void;
  icon?: ReactNode;
  disabled?: boolean;
  dividerBefore?: boolean;
}

export interface MenuProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  label?: string;
  items: MenuItem[];
  triggerIcon?: ReactNode;
  triggerAriaLabel?: string;
  variant?: ComponentVariant;
  tone?: ComponentTone;
  disabled?: boolean;
  menuClassName?: string;
}

const enabledMenuItemSelector = '[role="menuitem"]:not(:disabled)';

// Popup chrome per variant; the resolved accent supplies tone colors.
const menuVariantClasses: Record<ComponentVariant, (accent: ComponentTone) => string> = {
  default: () => 'border border-border-subtle bg-background-surface shadow-lg',
  primary: (accent) => toneClasses[accent].default,
  secondary: (accent) => toneClasses[accent].default,
  label: (accent) => toneClasses[accent].label,
  // The popup keeps a solid surface, overriding the outline tone's transparent background.
  outline: (accent) => cn('shadow-md', toneClasses[accent].outline, 'border bg-background-surface'),
  text: () => 'border-0 bg-background-surface shadow-md',
};

export default function Menu({
  label,
  items,
  triggerIcon,
  triggerAriaLabel,
  variant = 'default',
  tone = 'primary',
  disabled = false,
  className,
  menuClassName,
  ...props
}: MenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const accent = resolveVariantTone(variant, tone);

  useEffect(() => {
    if (!open) return;
    menuRef.current?.querySelector<HTMLButtonElement>(enabledMenuItemSelector)?.focus();
    const handlePointerDown = createOutsidePointerDownHandler(
      () => rootRef.current,
      () => setOpen(false),
    );
    const handleKeyDown = createEscapeKeyHandler(() => {
      setOpen(false);
      triggerRef.current?.focus();
    });
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleMenuKeyDown = createRovingFocusKeyDownHandler<HTMLDivElement>(() =>
    Array.from(menuRef.current?.querySelectorAll<HTMLButtonElement>(enabledMenuItemSelector) ?? []),
  );

  return (
    <div {...props} ref={rootRef} className={cn('relative inline-flex font-sans', className)}>
      <Button
        ref={triggerRef}
        variant={variant}
        tone={tone}
        disabled={disabled}
        aria-label={!label ? triggerAriaLabel || 'Open menu' : undefined}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="min-h-10 font-medium"
      >
        {label}
        {triggerIcon && (
          <span className="inline-flex size-4 items-center justify-center" aria-hidden="true">
            {triggerIcon}
          </span>
        )}
      </Button>
      {open && (
        <div
          ref={menuRef}
          role="menu"
          aria-label={label || triggerAriaLabel || 'Menu options'}
          onKeyDown={handleMenuKeyDown}
          className={cn(
            'absolute right-0 top-full z-50 mt-2 min-w-48 overflow-hidden rounded-md py-1',
            menuVariantClasses[variant](accent),
            menuClassName,
          )}
          data-variant={variant}
          data-tone={accent}
        >
          {items.map((item, index) => (
            <div key={index}>
              {item.dividerBefore && <div role="separator" className="my-1 border-t border-border-subtle" />}
              <button
                type="button"
                role="menuitem"
                disabled={item.disabled}
                onClick={() => {
                  item.onSelect?.();
                  setOpen(false);
                  triggerRef.current?.focus();
                }}
                className="flex min-h-10 w-full items-center gap-3 px-4 text-left text-15 text-text-primary transition-colors hover:bg-action-hover focus-visible:bg-action-hover focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-45"
              >
                {item.icon && (
                  <span className="inline-flex size-5 shrink-0 items-center justify-center" aria-hidden="true">
                    {item.icon}
                  </span>
                )}
                <span className="flex-1">{item.label}</span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
