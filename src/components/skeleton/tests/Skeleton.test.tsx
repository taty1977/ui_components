import { render } from '@testing-library/react';
import { Skeleton } from '..';

test('renders a decorative placeholder with requested dimensions and shape', () => {
  const { container } = render(<Skeleton variant="circular" width={42} height={42} animation={false} />);
  expect(container.firstChild).toHaveAttribute('aria-hidden', 'true');
  expect(container.firstChild).toHaveClass('rounded-full');
  expect(container.firstChild).toHaveStyle({ width: '42px', height: '42px' });
  expect(container.firstChild).not.toHaveClass('motion-safe:animate-pulse');
});
