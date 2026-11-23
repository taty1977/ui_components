import { render, screen } from '@testing-library/react';
import { Backdrop } from '..';

test('shows overlay content only while open', () => {
  const { rerender } = render(<Backdrop open={false}>Loading</Backdrop>);
  expect(screen.queryByText('Loading')).not.toBeInTheDocument();
  rerender(<Backdrop open>Loading</Backdrop>);
  expect(screen.getByText('Loading')).toHaveClass('fixed', 'bg-backdrop-overlay');
});
