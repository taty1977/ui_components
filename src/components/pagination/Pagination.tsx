import { useState, type HTMLAttributes } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import { paletteToneStyles } from '../../themes/paletteTones';
import type { ComponentTone } from '../../types/variants';
import { cn } from '../../utils/cn';

export interface PaginationProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange'> {
  count: number;
  page?: number;
  defaultPage?: number;
  onChange?: (page: number) => void;
  tone?: ComponentTone;
  disabled?: boolean;
  getItemLabel?: (item: 'previous' | 'next' | number) => string;
}

function pages(count: number, page: number): (number | 'start-ellipsis' | 'end-ellipsis')[] {
  const visible = new Set([1, count, page - 1, page, page + 1]);
  const result: (number | 'start-ellipsis' | 'end-ellipsis')[] = [];
  let previous = 0;
  for (const current of [...visible].filter((value) => value >= 1 && value <= count).sort((a, b) => a - b)) {
    if (previous && current - previous === 2) result.push(previous + 1);
    if (previous && current - previous > 2) result.push(previous === 1 ? 'start-ellipsis' : 'end-ellipsis');
    result.push(current);
    previous = current;
  }
  return result;
}

const defaultLabel = (item: 'previous' | 'next' | number) =>
  typeof item === 'number' ? `Go to page ${item}` : `Go to ${item} page`;

export default function Pagination({
  count,
  page,
  defaultPage = 1,
  onChange,
  tone = 'primary',
  disabled = false,
  getItemLabel = defaultLabel,
  className,
  'aria-label': ariaLabel = 'Pagination',
  ...props
}: PaginationProps) {
  const [uncontrolledPage, setUncontrolledPage] = useState(defaultPage);
  if (!Number.isSafeInteger(count) || count < 1) throw new RangeError('Pagination count must be a positive integer.');
  const current = page ?? Math.min(uncontrolledPage, count);
  if (!Number.isSafeInteger(current) || current < 1 || current > count)
    throw new RangeError('Pagination page must be within the page count.');
  const styles = paletteToneStyles[tone];
  const change = (next: number) => {
    if (page === undefined) setUncontrolledPage(next);
    onChange?.(next);
  };
  const buttonClass =
    'inline-flex size-9 items-center justify-center rounded-full font-sans text-13 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-45';
  return (
    <nav {...props} aria-label={ariaLabel} className={className}>
      <ul className="m-0 flex list-none items-center gap-1 p-0">
        <li>
          <button
            type="button"
            aria-label={getItemLabel('previous')}
            disabled={disabled || current === 1}
            className={cn(buttonClass, 'enabled:hover:bg-action-hover')}
            onClick={() => change(current - 1)}
          >
            <ChevronLeftIcon aria-hidden="true" className="size-4" />
          </button>
        </li>
        {pages(count, current).map((item) => (
          <li key={item}>
            {typeof item === 'number' ? (
              <button
                type="button"
                aria-label={getItemLabel(item)}
                aria-current={item === current ? 'page' : undefined}
                disabled={disabled}
                onClick={() => change(item)}
                className={cn(
                  buttonClass,
                  item === current
                    ? cn(styles.default, styles.defaultText, 'enabled:hover:opacity-90')
                    : 'enabled:hover:bg-action-hover',
                )}
              >
                {item}
              </button>
            ) : (
              <span aria-hidden="true" className="inline-flex size-9 items-center justify-center">
                ...
              </span>
            )}
          </li>
        ))}
        <li>
          <button
            type="button"
            aria-label={getItemLabel('next')}
            disabled={disabled || current === count}
            className={cn(buttonClass, 'enabled:hover:bg-action-hover')}
            onClick={() => change(current + 1)}
          >
            <ChevronRightIcon aria-hidden="true" className="size-4" />
          </button>
        </li>
      </ul>
    </nav>
  );
}
