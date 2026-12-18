import { fireEvent, render, screen } from '@testing-library/react';
import { Chip } from '..';
import { paletteTones } from '../../../themes/paletteTones';

describe('Chip', () => {
  test.each(paletteTones)('renders %s with Button appearances', (tone) => {
    const { container, rerender } = render(<Chip label="React" tone={tone} />);
    const solidTone = tone === 'primary' || tone === 'secondary' || tone === 'error';
    expect(container.firstChild).toHaveClass(`bg-palette-${tone}-${solidTone ? 'solid' : 'main'}`);
    rerender(<Chip label="React" tone={tone} variant="label" />);
    expect(container.firstChild).toHaveClass(`bg-palette-${tone}-opacity-light`);
    rerender(<Chip label="React" tone={tone} variant="outline" />);
    expect(container.firstChild).toHaveClass(`border-palette-${tone}-graphic`);
    rerender(<Chip label="React" tone={tone} variant="text" />);
    expect(container.firstChild).toHaveClass(`text-palette-${tone}-button-text`);
  });

  test('supports separate click and delete controls without nesting buttons', () => {
    const onClick = vi.fn();
    const onDelete = vi.fn();
    const { rerender } = render(<Chip label="React" onClick={onClick} onDelete={onDelete} />);
    const action = screen.getByRole('button', { name: 'React' });
    fireEvent.click(action);
    fireEvent.keyUp(action, { key: 'Delete' });
    fireEvent.click(screen.getByRole('button', { name: 'Remove React' }));
    expect(onClick).toHaveBeenCalledOnce();
    expect(onDelete).toHaveBeenCalledTimes(2);
    expect(action.querySelector('button')).toBeNull();
    rerender(<Chip label="React" onClick={onClick} onDelete={onDelete} disabled />);
    expect(screen.getByRole('button', { name: 'React' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Remove React' })).toBeDisabled();
  });
});
