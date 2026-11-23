import type { ButtonHTMLAttributes, HTMLAttributes } from 'react';
import { cn } from '../../utils/cn';
import AvatarFallback from './AvatarFallback';
import ImageWithFallback from '../shared/media/ImageWithFallback';
import type { AvatarSize } from '../../types/variants';

export type { AvatarSize } from '../../types/variants';
export type AvatarStatus = 'online' | 'offline';

export interface AvatarProps extends Omit<HTMLAttributes<HTMLElement>, 'onClick'> {
  name?: string;
  imageUrl?: string;
  size?: AvatarSize;
  status?: AvatarStatus;
  onClick?: ButtonHTMLAttributes<HTMLButtonElement>['onClick'];
}

const sizePixels: Record<AvatarSize, number> = { sm: 32, md: 42, lg: 56, xl: 72, xxl: 96 };

export default function Avatar({
  name = 'User',
  imageUrl,
  size = 'md',
  status,
  onClick,
  className,
  style,
  'aria-label': ariaLabel,
  ...props
}: AvatarProps) {
  const px = sizePixels[size];
  const label = ariaLabel ?? (onClick ? `${name}'s profile` : name);
  const content = (
    <>
      <ImageWithFallback
        src={imageUrl}
        alt=""
        className="size-full rounded-full object-cover"
        fallback={<AvatarFallback name={name} sizePx={px} />}
      />
      {status && (
        <span
          aria-hidden="true"
          className={cn(
            'absolute bottom-0 right-0 rounded-full border-2 border-background-surface',
            status === 'online' ? 'bg-palette-success-main' : 'bg-gray-100',
          )}
          style={{ width: Math.round(px * 0.3), height: Math.round(px * 0.3) }}
        />
      )}
    </>
  );
  const rootClass = cn(
    'relative inline-flex shrink-0 rounded-full',
    onClick && 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
    className,
  );
  const rootStyle = { ...style, width: px, height: px };

  return onClick ? (
    <button {...props} type="button" aria-label={label} onClick={onClick} className={rootClass} style={rootStyle}>
      {content}
    </button>
  ) : (
    <span {...props} role="img" aria-label={label} className={rootClass} style={rootStyle}>
      {content}
    </span>
  );
}
