export interface TableVirtualization {
  height: number;
  rowHeight: number;
  overscan?: number;
}

export interface VirtualRange {
  startIndex: number;
  endIndex: number;
  topSpacerHeight: number;
  bottomSpacerHeight: number;
}

export function getVirtualRange(
  itemCount: number,
  scrollTop: number,
  viewportHeight: number,
  rowHeight: number,
  overscan = 4,
): VirtualRange {
  if (!Number.isInteger(itemCount) || itemCount < 0) {
    throw new RangeError('itemCount must be a non-negative integer.');
  }
  if (!Number.isFinite(viewportHeight) || viewportHeight <= 0) {
    throw new RangeError('viewportHeight must be a finite positive number.');
  }
  if (!Number.isFinite(scrollTop)) {
    throw new RangeError('scrollTop must be a finite number.');
  }
  if (!Number.isFinite(rowHeight) || rowHeight <= 0) {
    throw new RangeError('rowHeight must be a finite positive number.');
  }
  if (!Number.isFinite(overscan) || overscan < 0) {
    throw new RangeError('overscan must be a finite non-negative number.');
  }

  const totalHeight = itemCount * rowHeight;
  if (!Number.isFinite(totalHeight)) {
    throw new RangeError('itemCount multiplied by rowHeight must be finite.');
  }
  const maxScrollTop = Math.max(0, totalHeight - viewportHeight);
  const boundedScrollTop = Math.min(Math.max(0, scrollTop), maxScrollTop);
  const startIndex = Math.max(0, Math.floor(boundedScrollTop / rowHeight) - Math.floor(overscan));
  const endIndex = Math.min(
    itemCount,
    Math.ceil((boundedScrollTop + viewportHeight) / rowHeight) + Math.floor(overscan),
  );

  return {
    startIndex,
    endIndex,
    topSpacerHeight: startIndex * rowHeight,
    bottomSpacerHeight: (itemCount - endIndex) * rowHeight,
  };
}
