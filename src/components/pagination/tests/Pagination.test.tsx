import { fireEvent, render, screen, within } from '@testing-library/react';
import { Pagination } from '..';

describe('Pagination', () => {
  test('supports page selection, compact ranges, and boundary controls', () => {
    const onChange = vi.fn();
    render(<Pagination count={20} defaultPage={10} onChange={onChange} />);
    const nav = screen.getByRole('navigation', { name: 'Pagination' });
    expect(within(nav).getByRole('button', { name: 'Go to page 10' })).toHaveAttribute('aria-current', 'page');
    expect(within(nav).queryByRole('button', { name: 'Go to page 3' })).not.toBeInTheDocument();
    fireEvent.click(within(nav).getByRole('button', { name: 'Go to next page' }));
    expect(onChange).toHaveBeenCalledWith(11);
    expect(within(nav).getByRole('button', { name: 'Go to page 11' })).toHaveAttribute('aria-current', 'page');
  });

  test('controlled page stays unchanged until updated by the caller', () => {
    const onChange = vi.fn();
    const { rerender } = render(<Pagination count={3} page={1} onChange={onChange} />);
    expect(screen.getByRole('button', { name: 'Go to previous page' })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: 'Go to next page' }));
    expect(onChange).toHaveBeenCalledWith(2);
    expect(screen.getByRole('button', { name: 'Go to page 1' })).toHaveAttribute('aria-current', 'page');
    rerender(<Pagination count={3} page={3} onChange={onChange} />);
    expect(screen.getByRole('button', { name: 'Go to next page' })).toBeDisabled();
  });

  test('rejects invalid counts and controlled pages', () => {
    expect(() => render(<Pagination count={0} />)).toThrow(RangeError);
    expect(() => render(<Pagination count={3} page={4} />)).toThrow(RangeError);
  });
});
