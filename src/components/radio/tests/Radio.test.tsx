import { fireEvent, render, screen } from '@testing-library/react';
import Radio from '../Radio';

describe('Radio', () => {
  test('selects a single option within a named group', () => {
    render(
      <>
        <Radio name="plan" value="monthly" label="Monthly" defaultChecked />
        <Radio name="plan" value="yearly" label="Yearly" />
      </>,
    );
    const monthly = screen.getByRole('radio', { name: 'Monthly' });
    const yearly = screen.getByRole('radio', { name: 'Yearly' });
    expect(monthly).toBeChecked();
    fireEvent.click(yearly);
    expect(yearly).toBeChecked();
    expect(monthly).not.toBeChecked();
  });

  test('exposes size and tone attributes without a variant', () => {
    render(<Radio label="Monthly" size="sm" tone="success" />);
    const wrapper = screen.getByRole('radio', { name: 'Monthly' }).closest('label');
    expect(wrapper).toHaveAttribute('data-size', 'sm');
    expect(wrapper).toHaveAttribute('data-tone', 'success');
    expect(wrapper).not.toHaveAttribute('data-variant');
    expect(wrapper?.querySelector('input + span')).toHaveClass(
      'bg-palette-success-main',
      'text-palette-success-contrast',
    );
  });

  test('disables the native input', () => {
    render(<Radio label="Monthly" disabled />);
    expect(screen.getByRole('radio', { name: 'Monthly' })).toBeDisabled();
  });
});
