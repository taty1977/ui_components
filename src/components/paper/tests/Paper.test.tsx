import { render, screen } from '@testing-library/react';
import { Paper } from '..';

test('applies elevation or an outline to the themed surface', () => {
  const { rerender } = render(<Paper elevation={2}>Content</Paper>);
  expect(screen.getByText('Content')).toHaveClass('bg-background-surface', 'shadow-md');
  rerender(
    <Paper variant="outline" square>
      Content
    </Paper>,
  );
  expect(screen.getByText('Content')).toHaveClass('border', 'border-border-subtle');
  expect(screen.getByText('Content')).not.toHaveClass('shadow-md', 'rounded-md');
});
