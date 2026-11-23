import { fireEvent, render, screen } from '@testing-library/react';
import { Avatar } from '..';

describe('Avatar', () => {
  test('matches mobile sizes, initials, status, and accessible names', () => {
    const onClick = vi.fn();
    const { rerender } = render(<Avatar name="Ana Gomez" size="lg" status="online" />);
    const avatar = screen.getByRole('img', { name: 'Ana Gomez' });
    expect(avatar).toHaveStyle({ width: '56px', height: '56px' });
    expect(screen.getByText('AG')).toBeInTheDocument();
    expect(avatar.querySelector('.bg-palette-success-main')).toBeInTheDocument();
    rerender(<Avatar name="Ana Gomez" onClick={onClick} />);
    fireEvent.click(screen.getByRole('button', { name: "Ana Gomez's profile" }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  test('falls back after an image error and retries when the source changes', () => {
    const { container, rerender } = render(<Avatar name="Ana" imageUrl="one.png" />);
    fireEvent.error(container.querySelector('img')!);
    expect(screen.getByText('A')).toBeInTheDocument();
    rerender(<Avatar name="Ana" imageUrl="two.png" />);
    expect(container.querySelector('img')).toHaveAttribute('src', 'two.png');
    rerender(<Avatar name="Ana" imageUrl="one.png" />);
    expect(container.querySelector('img')).toHaveAttribute('src', 'one.png');
  });

  test('uses the first and last name initials and keeps a single initial for mononyms', () => {
    const { rerender } = render(<Avatar name="  Ana   Maria Gomez  " />);
    expect(screen.getByText('AG')).toBeInTheDocument();

    rerender(<Avatar name="Prince" />);
    expect(screen.getByText('P')).toBeInTheDocument();
  });
});
