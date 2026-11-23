import { paletteToneStyles } from '../../themes/paletteTones';
import type { OrientableProps } from '../../types/orientation';
import type { ComponentTone } from '../../types/variants';
import { cn } from '../../utils/cn';

export interface DividerProps extends OrientableProps<HTMLElement> {
  variant?: 'fullWidth' | 'inset' | 'middle';
  tone?: ComponentTone;
  flexItem?: boolean;
  textAlign?: 'left' | 'center' | 'right';
  component?: 'hr' | 'div' | 'li';
}

export default function Divider({
  orientation = 'horizontal',
  variant = 'fullWidth',
  tone,
  flexItem = false,
  textAlign = 'center',
  component,
  children,
  className,
  role,
  ...props
}: DividerProps) {
  const vertical = orientation === 'vertical';
  const Tag =
    children != null && component === 'hr' ? 'div' : (component ?? (vertical || children != null ? 'div' : 'hr'));
  const lineColor = tone ? paletteToneStyles[tone].mainBorder : 'border-border-subtle';
  const margin = vertical
    ? variant === 'middle'
      ? 'my-4'
      : variant === 'inset'
        ? 'mt-4'
        : ''
    : variant === 'middle'
      ? 'mx-4'
      : variant === 'inset'
        ? 'ml-16'
        : '';
  const line = cn(vertical ? 'border-l' : 'border-t', lineColor);

  return (
    <Tag
      {...props}
      role={role ?? (children != null ? 'presentation' : Tag === 'hr' ? undefined : 'separator')}
      aria-orientation={children == null && vertical ? 'vertical' : undefined}
      className={cn(
        'box-border border-0',
        margin,
        children != null ? cn('flex items-center gap-3', vertical && 'flex-col') : line,
        vertical && (flexItem ? 'self-stretch' : 'h-full'),
        className,
      )}
    >
      {children != null ? (
        <>
          <span aria-hidden="true" className={cn('flex-1', line, textAlign === 'left' && 'max-w-4')} />
          {children}
          <span aria-hidden="true" className={cn('flex-1', line, textAlign === 'right' && 'max-w-4')} />
        </>
      ) : undefined}
    </Tag>
  );
}
