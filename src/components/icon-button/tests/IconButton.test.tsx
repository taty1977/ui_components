import { fireEvent, render, screen } from '@testing-library/react';
import IconButton from '../IconButton';

describe('IconButton', () => {
  test('renders an accessible icon button with the requested size and shape', () => {
    const onClick = vi.fn();
    render(
      <IconButton aria-label="More actions" onClick={onClick} size="lg" shape="square">
        <span>More</span>
      </IconButton>,
    );

    const button = screen.getByRole('button', { name: 'More actions' });
    expect(button).toHaveAttribute('data-size', 'lg');
    expect(button).toHaveAttribute('data-shape', 'square');
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });

  test('supports the default size', () => {
    render(
      <IconButton aria-label="More actions" size="default">
        <span>More</span>
      </IconButton>,
    );

    const button = screen.getByRole('button', { name: 'More actions' });
    expect(button).toHaveAttribute('data-size', 'default');
    expect(button).toHaveClass('size-10');
  });

  test.each(['default', 'label', 'outline', 'text'] as const)('supports the %s variant and tone', (variant) => {
    render(
      <IconButton aria-label="Settings" variant={variant} tone="info">
        <span>Icon</span>
      </IconButton>,
    );

    const button = screen.getByRole('button', { name: 'Settings' });
    expect(button).toHaveAttribute('data-variant', variant);
    expect(button).toHaveAttribute('data-tone', 'info');
  });
});
