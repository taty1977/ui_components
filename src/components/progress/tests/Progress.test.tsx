import { render, screen } from '@testing-library/react';
import { CircularProgress, LinearProgress } from '..';

describe('progress indicators', () => {
  test('expose determinate values and indeterminate state', () => {
    const { rerender } = render(<LinearProgress aria-label="Uploading" value={25} tone="success" />);
    const progress = screen.getByRole('progressbar', { name: 'Uploading' });
    expect(progress).toHaveAttribute('aria-valuenow', '25');
    expect(progress.firstChild).toHaveStyle({ width: '25%' });
    expect(progress.firstChild).toHaveClass('bg-palette-success-graphic');
    rerender(<CircularProgress aria-label="Loading" />);
    const circular = screen.getByRole('progressbar', { name: 'Loading' });
    expect(circular).not.toHaveAttribute('aria-valuenow');
    expect(circular).toHaveClass('text-palette-primary-graphic');
  });

  test('reject invalid progress values', () => {
    expect(() => render(<CircularProgress value={101} />)).toThrow(RangeError);
  });
});
