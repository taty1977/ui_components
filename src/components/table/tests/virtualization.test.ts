import { getVirtualRange } from '../virtualization';

describe('getVirtualRange', () => {
  test('bounds rendering to the viewport plus overscan for one million rows', () => {
    const range = getVirtualRange(1_000_000, 20_000_000, 120, 40, 2);

    expect(range).toEqual({
      startIndex: 499_998,
      endIndex: 500_005,
      topSpacerHeight: 19_999_920,
      bottomSpacerHeight: 19_999_800,
    });
    expect(range.endIndex - range.startIndex).toBeLessThanOrEqual(8);
  });

  test('clamps scroll positions to the first and last item', () => {
    expect(getVirtualRange(10, -20, 80, 40, 1)).toMatchObject({
      startIndex: 0,
      endIndex: 3,
      topSpacerHeight: 0,
      bottomSpacerHeight: 280,
    });
    expect(getVirtualRange(10, 10_000, 80, 40, 1)).toMatchObject({
      startIndex: 7,
      endIndex: 10,
      topSpacerHeight: 280,
      bottomSpacerHeight: 0,
    });
  });

  test.each([
    [-1, 0, 100, 40, 2],
    [10, Number.NaN, 100, 40, 2],
    [10, 0, 0, 40, 2],
    [10, 0, 100, Number.POSITIVE_INFINITY, 2],
    [10, 0, 100, 40, -1],
  ])('rejects invalid virtual ranges', (itemCount, scrollTop, height, rowHeight, overscan) => {
    expect(() => getVirtualRange(itemCount, scrollTop, height, rowHeight, overscan)).toThrow(RangeError);
  });
});
