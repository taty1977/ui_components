import { fireEvent, render, screen } from '@testing-library/react';
import Switch from '../Switch';

describe('Switch', () => {
  test('renders an accessible switch that toggles through its label', () => {
    const onChange = vi.fn();
    render(<Switch label="Notifications" variant="primary" onChange={onChange} />);
    const control = screen.getByRole('switch', { name: 'Notifications' });
    expect(control).not.toBeChecked();
    fireEvent.click(screen.getByText('Notifications'));
    expect(control).toBeChecked();
    expect(onChange).toHaveBeenCalledOnce();
    const wrapper = control.closest('label');
    expect(wrapper).toHaveAttribute('data-variant', 'primary');
    expect(wrapper).toHaveAttribute('data-tone', 'primary');
  });

  test('supports controlled checked state', () => {
    const { rerender } = render(<Switch label="Notifications" checked={false} onChange={vi.fn()} />);
    const control = screen.getByRole('switch', { name: 'Notifications' });
    expect(control).not.toBeChecked();
    rerender(<Switch label="Notifications" checked onChange={vi.fn()} />);
    expect(control).toBeChecked();
  });

  test('disables the native input', () => {
    render(<Switch label="Notifications" disabled />);
    expect(screen.getByRole('switch', { name: 'Notifications' })).toBeDisabled();
  });
});
