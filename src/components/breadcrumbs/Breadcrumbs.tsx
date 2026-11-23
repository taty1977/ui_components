import { Children, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../utils/cn';

export interface BreadcrumbsProps extends HTMLAttributes<HTMLElement> {
  separator?: ReactNode;
}

export default function Breadcrumbs({
  children,
  separator = '/',
  className,
  'aria-label': ariaLabel = 'Breadcrumb',
  ...props
}: BreadcrumbsProps) {
  const items = Children.toArray(children);
  return (
    <nav {...props} aria-label={ariaLabel} className={cn('font-sans text-15', className)}>
      <ol className="m-0 flex list-none flex-wrap items-center gap-2 p-0">
        {items.map((item, index) => (
          <li key={index} className="flex items-center gap-2">
            {index > 0 && (
              <span aria-hidden="true" className="text-text-secondary">
                {separator}
              </span>
            )}
            {item}
          </li>
        ))}
      </ol>
    </nav>
  );
}
