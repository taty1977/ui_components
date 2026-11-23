import { fireEvent, render, screen } from '@testing-library/react';
import Checkbox from '../Checkbox';

describe('Checkbox', () => {
  test('toggles through its label and exposes size and tone data attributes', () => {
    const onChange = vi.fn();
    render(<Checkbox label="Accept terms" size="lg" tone="info" onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'Accept terms' });
    expect(checkbox).not.toBeChecked();
    fireEvent.click(screen.getByText('Accept terms'));
    expect(checkbox).toBeChecked();
    expect(onChange).toHaveBeenCalledOnce();
    const wrapper = checkbox.closest('label');
    expect(wrapper).toHaveAttribute('data-size', 'lg');
    expect(wrapper).toHaveAttribute('data-tone', 'info');
    expect(wrapper).not.toHaveAttribute('data-variant');
  });

  test('uses a solid checked indicator in its selected tone', () => {
    render(<Checkbox label="Updates" defaultChecked tone="info" />);
    const wrapper = screen.getByRole('checkbox', { name: 'Updates' }).closest('label');
    expect(wrapper).toHaveAttribute('data-tone', 'info');
    expect(wrapper?.querySelector('input + span')).toHaveClass('bg-palette-info-main', 'text-palette-info-contrast');
  });

  test('associates helper text with the input', () => {
    render(<Checkbox label="Accept terms" helperText="Required to continue" />);
    const checkbox = screen.getByRole('checkbox', { name: 'Accept terms' });
    expect(checkbox).toHaveAccessibleDescription('Required to continue');
    expect(screen.getByText('Required to continue')).toBeInTheDocument();
  });

  test('disables the native input', () => {
    render(<Checkbox label="Accept terms" disabled />);
    const checkbox = screen.getByRole('checkbox', { name: 'Accept terms' });
    expect(checkbox).toBeDisabled();
    expect(checkbox).not.toBeChecked();
  });
});
