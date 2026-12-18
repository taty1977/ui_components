import { render, screen } from '@testing-library/react';
import { Divider } from '..';

describe('Divider', () => {
  test('uses native horizontal and accessible vertical separators', () => {
    const { rerender } = render(<Divider />);
    expect(screen.getByRole('separator').tagName).toBe('HR');
    rerender(<Divider orientation="vertical" flexItem tone="error" />);
    expect(screen.getByRole('separator')).toHaveAttribute('aria-orientation', 'vertical');
    expect(screen.getByRole('separator')).toHaveClass('self-stretch', 'border-palette-error-graphic');
  });

  test('renders labeled and list dividers without invalid markup', () => {
    const { rerender } = render(<Divider>Or</Divider>);
    expect(screen.getByText('Or')).toHaveAttribute('role', 'presentation');
    rerender(
      <ul>
        <Divider component="li" />
      </ul>,
    );
    expect(screen.getByRole('separator').tagName).toBe('LI');
  });
});
