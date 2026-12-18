import {
  isValidElement,
  useId,
  useState,
  type CSSProperties,
  type ReactNode,
  type Key,
  type TableHTMLAttributes,
} from 'react';
import { cn } from '../../utils/cn';
import type { Breakpoint } from '../../utils/breakpoints';
import { mapPaletteTones, toneVar } from '../../themes/paletteTones';
import {
  componentVariantAppearances,
  resolveVariantTone,
  type ComponentTone,
  type ComponentVariant,
} from '../../types/variants';
import { type InputSize, type InputVariant } from '../shared/fields/field.styles';
import { toneClasses as buttonToneClasses } from '../shared/toneClasses';
import { TablePaginationControls } from './TablePaginationControls';
import { getVirtualRange, type TableVirtualization } from './virtualization';
export type TableAlign = 'left' | 'center' | 'right';
export type TableFontWeight = 'normal' | 'semiBold';
export type TableVariant = ComponentVariant | InputVariant;
export interface TableColumn<T> {
  key: string;
  header: ReactNode;
  align?: TableAlign;
  fontWeight?: TableFontWeight;
  render?: (row: T, rowIndex: number) => ReactNode;
  sortIcon?: ReactNode;
}
export interface TablePagination {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
  pageStatus?: ReactNode;
  previousIcon?: ReactNode;
  nextIcon?: ReactNode;
}
export interface TableProps<T> extends TableHTMLAttributes<HTMLTableElement> {
  columns: TableColumn<T>[];
  data: T[];
  getRowKey?: (row: T, rowIndex: number) => Key;
  pagination?: TablePagination;
  emptyMessage?: ReactNode;
  variant?: TableVariant;
  tone?: ComponentTone;
  size?: InputSize | 'default';
  stickyFirstColumn?: boolean;
  stickyLastColumn?: boolean;
  stickyHeader?: boolean;
  showColumnBorders?: boolean;
  striped?: boolean;
  breakpoint?: Breakpoint;
  virtualization?: TableVirtualization;
}
const alignClasses = { left: 'text-left', center: 'text-center', right: 'text-right' };
const appearanceClasses = {
  default: 'rounded-md',
  label: 'rounded-md',
  outline: 'rounded-md border',
  text: 'rounded-md',
};
const toneBorderClasses = mapPaletteTones((s) => s.outline);

function stickySurfaceStyle(surface: string): CSSProperties {
  return {
    backgroundColor: `var(--table-cell-overlay, ${surface})`,
  };
}

function sortIcon(icon: ReactNode) {
  if (!icon) return null;
  if (isValidElement<{ onClick?: unknown }>(icon) && typeof icon.props.onClick === 'function') return icon;
  return (
    <span className="inline-flex size-4 shrink-0 items-center justify-center" aria-hidden="true">
      {icon}
    </span>
  );
}

export default function Table<T>({
  className,
  columns,
  data,
  getRowKey,
  pagination,
  emptyMessage = 'No results found.',
  variant = 'outline',
  tone = 'primary',
  size = 'default',
  stickyFirstColumn = false,
  stickyLastColumn = false,
  stickyHeader = false,
  showColumnBorders = false,
  striped = false,
  breakpoint,
  virtualization,
  ...props
}: TableProps<T>) {
  const tableId = useId().replace(/:/g, '');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isScrolledHorizontally, setIsScrolledHorizontally] = useState(false);
  const [virtualScrollTop, setVirtualScrollTop] = useState(0);
  const tableName = props['aria-label'] ?? 'Data table';
  const accent = resolveVariantTone(variant, tone);
  const usesSolidFill = accent === 'primary' || accent === 'secondary' || accent === 'error';
  const hasHeader = columns.some((column) => column.header != null && column.header !== '');
  const appearance = hasHeader ? componentVariantAppearances[variant] : 'label';
  const headerClasses = buttonToneClasses[accent][appearance];
  const sticky = breakpoint !== 'mobile';
  const tableSurface = 'bg-background-surface';
  const isStickyFirstColumn = (index: number) => sticky && stickyFirstColumn && index === 0;
  const isStickyLastColumn = (index: number) => sticky && stickyLastColumn && index === columns.length - 1;
  const isStickyColumn = (index: number) => isStickyFirstColumn(index) || isStickyLastColumn(index);
  const headerOverlays = {
    label: toneVar(accent, 'surface'),
    default: toneVar(accent, usesSolidFill ? 'solid' : 'main'),
    outline: 'var(--background-surface)',
    text: 'var(--background-surface)',
  };
  const headerSurface = stickySurfaceStyle(headerOverlays[appearance]);
  const bodySurface = stickySurfaceStyle('var(--background-surface)');
  const stripedSurface = stickySurfaceStyle('var(--action-hover-surface)');
  const virtualRange = virtualization
    ? getVirtualRange(
        data.length,
        virtualScrollTop,
        virtualization.height,
        virtualization.rowHeight,
        virtualization.overscan,
      )
    : undefined;
  const visibleRows = virtualRange ? data.slice(virtualRange.startIndex, virtualRange.endIndex) : data;
  const stickySurface = (index: number, header: boolean, rowIndex = 0): CSSProperties | undefined => {
    if (!isStickyColumn(index) && !(header && stickyHeader)) return undefined;
    const shadows = [
      isStickyFirstColumn(index) && (hasHeader || isScrolledHorizontally) && '6px 0 6px -6px var(--action-focus)',
      isStickyLastColumn(index) && '-6px 0 6px -6px var(--action-focus)',
    ].filter(Boolean);
    return {
      ...(header ? headerSurface : striped && rowIndex % 2 === 1 ? stripedSurface : bodySurface),
      boxShadow: shadows.length ? shadows.join(', ') : undefined,
    };
  };
  const cellClasses = (column: TableColumn<T>, index: number) =>
    cn(
      'border-table-divider',
      size === 'small' ? 'px-4 py-3 text-13' : 'px-4 py-4 text-[0.875rem] leading-[1.43]',
      alignClasses[column.align ?? 'left'],
      showColumnBorders &&
        index > 0 &&
        !(sticky && stickyFirstColumn && index === 1) &&
        !(sticky && stickyLastColumn && index === columns.length - 1) &&
        'border-l',
      isStickyFirstColumn(index) && 'sticky left-0 z-10',
      !hasHeader && isStickyFirstColumn(index) && !isScrolledHorizontally && 'border-r border-table-divider',
      isStickyLastColumn(index) && 'sticky right-0 z-10',
    );
  return (
    <div
      className={cn(
        'w-full rounded-lg border border-table-divider bg-background-surface p-4 font-sans shadow-sm',
        className,
      )}
      data-variant={hasHeader ? variant : 'label'}
      data-tone={accent}
      data-size={size}
    >
      <div className="relative isolate">
        <div
          tabIndex={0}
          role="region"
          aria-label={`Scrollable ${tableName} ${tableId}`}
          onScroll={(event) => {
            setIsScrolled(event.currentTarget.scrollTop > 0);
            setIsScrolledHorizontally(event.currentTarget.scrollLeft > 0);
            if (virtualization) {
              const nextScrollTop = event.currentTarget.scrollTop;
              const nextRange = getVirtualRange(
                data.length,
                nextScrollTop,
                virtualization.height,
                virtualization.rowHeight,
                virtualization.overscan,
              );
              setVirtualScrollTop((currentScrollTop) => {
                const currentRange = getVirtualRange(
                  data.length,
                  currentScrollTop,
                  virtualization.height,
                  virtualization.rowHeight,
                  virtualization.overscan,
                );
                return currentRange.startIndex === nextRange.startIndex && currentRange.endIndex === nextRange.endIndex
                  ? currentScrollTop
                  : nextScrollTop;
              });
            }
          }}
          style={virtualization ? { height: virtualization.height, maxHeight: virtualization.height } : undefined}
          className={cn(
            'overflow-x-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-current',
            virtualization && 'overflow-y-auto',
            stickyHeader && 'max-h-80 overflow-auto',
            appearanceClasses[appearance],
            toneBorderClasses[accent],
          )}
        >
          <table
            {...props}
            aria-label={tableName}
            aria-rowcount={virtualization ? data.length + (hasHeader ? 1 : 0) : undefined}
            className={cn('w-max min-w-full border-separate border-spacing-0 text-text-primary', tableSurface)}
          >
            {hasHeader && (
              <thead>
                <tr aria-rowindex={virtualization ? 1 : undefined}>
                  {columns.map((column, index) => (
                    <th
                      key={column.key}
                      scope="col"
                      style={{
                        ...stickySurface(index, true),
                        borderColor:
                          appearance === 'default'
                            ? toneVar(accent, usesSolidFill ? 'solid-contrast' : 'contrast')
                            : undefined,
                      }}
                      className={cn(
                        cellClasses(column, index),
                        'z-10 border-b border-table-divider font-medium text-text-primary',
                        headerClasses,
                        appearance === 'outline' && 'border-x-0 border-t-0 border-b',
                        isStickyColumn(index) && 'z-20',
                        stickyHeader && 'sticky top-0 z-20',
                        stickyHeader && appearance !== 'label' && 'border-b-0',
                        stickyHeader && isStickyColumn(index) && 'z-30',
                        'first:rounded-tl-md last:rounded-tr-md',
                      )}
                    >
                      <span className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-1">
                        {column.header}
                        {sortIcon(column.sortIcon)}
                      </span>
                      {stickyHeader && (
                        <span
                          aria-hidden="true"
                          className={cn(
                            'pointer-events-none absolute inset-x-0 -bottom-1.5 h-1.5 bg-gradient-to-b from-action-focus to-transparent',
                            appearance === 'label' && !isScrolled && 'hidden',
                          )}
                        />
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {data.length ? (
                <>
                  {virtualRange && virtualRange.topSpacerHeight > 0 && (
                    <tr aria-hidden="true">
                      <td
                        colSpan={Math.max(columns.length, 1)}
                        style={{
                          height: virtualRange.topSpacerHeight,
                          padding: 0,
                          border: 0,
                          lineHeight: 0,
                        }}
                      />
                    </tr>
                  )}
                  {visibleRows.map((row, visibleIndex) => {
                    const rowIndex = (virtualRange?.startIndex ?? 0) + visibleIndex;
                    return (
                      <tr
                        key={getRowKey?.(row, rowIndex) ?? rowIndex}
                        className="group"
                        aria-rowindex={virtualization ? rowIndex + (hasHeader ? 2 : 1) : undefined}
                      >
                        {columns.map((column, index) => {
                          const rowHeader = !hasHeader && index === 0;
                          const Tag = rowHeader ? 'th' : 'td';
                          const weight =
                            column.fontWeight ??
                            ((!hasHeader || (sticky && stickyFirstColumn)) && index === 0 ? 'semiBold' : 'normal');
                          const surfaceClasses = rowHeader
                            ? headerClasses
                            : cn(tableSurface, striped && rowIndex % 2 === 1 && 'bg-action-hover');
                          const cellStyle: CSSProperties = {
                            ...stickySurface(index, rowHeader, rowIndex),
                            ...(virtualization
                              ? {
                                  height: virtualization.rowHeight,
                                  boxSizing: 'border-box',
                                  paddingTop: 0,
                                  paddingBottom: 0,
                                }
                              : {}),
                          };
                          return (
                            <Tag
                              key={column.key}
                              scope={rowHeader ? 'row' : undefined}
                              style={cellStyle}
                              className={cn(
                                cellClasses(column, index),
                                'border-b border-table-divider align-middle',
                                surfaceClasses,
                                !rowHeader && 'group-hover:bg-action-hover',
                                !rowHeader &&
                                  isStickyColumn(index) &&
                                  'group-hover:[--table-cell-overlay:var(--action-hover-surface)]',
                                weight === 'semiBold' ? 'font-semibold' : 'font-regular',
                                rowIndex === data.length - 1 && 'border-b-0',
                                !hasHeader && rowIndex === 0 && index === 0 && 'rounded-tl-md',
                                !hasHeader && rowIndex === 0 && index === columns.length - 1 && 'rounded-tr-md',
                                rowHeader && rowIndex === data.length - 1 && 'rounded-bl-md',
                              )}
                            >
                              {virtualization ? (
                                <div
                                  style={{
                                    height: Math.max(0, virtualization.rowHeight - 1),
                                    overflow: 'hidden',
                                    display: 'flex',
                                    alignItems: 'center',
                                  }}
                                >
                                  {column.render
                                    ? column.render(row, rowIndex)
                                    : String(row[column.key as keyof T] ?? '')}
                                </div>
                              ) : column.render ? (
                                column.render(row, rowIndex)
                              ) : (
                                String(row[column.key as keyof T] ?? '')
                              )}
                            </Tag>
                          );
                        })}
                      </tr>
                    );
                  })}
                  {virtualRange && virtualRange.bottomSpacerHeight > 0 && (
                    <tr aria-hidden="true">
                      <td
                        colSpan={Math.max(columns.length, 1)}
                        style={{
                          height: virtualRange.bottomSpacerHeight,
                          padding: 0,
                          border: 0,
                          lineHeight: 0,
                        }}
                      />
                    </tr>
                  )}
                </>
              ) : (
                <tr>
                  <td
                    colSpan={Math.max(columns.length, 1)}
                    className={cn(
                      'text-center',
                      size === 'small' ? 'px-4 py-6 text-13' : 'px-4 py-8 text-[0.875rem] leading-[1.43]',
                    )}
                  >
                    {emptyMessage}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      {pagination && (
        <TablePaginationControls
          pagination={pagination}
          size={size === 'default' ? 'normal' : size}
          tone={accent}
          ariaLabel={`Pagination for ${tableName} ${tableId}`}
        />
      )}
    </div>
  );
}
