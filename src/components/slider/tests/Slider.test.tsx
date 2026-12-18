import { fireEvent, render, screen } from '@testing-library/react';
import Slider from '../Slider';

describe('Slider', () => {
  test('renders an accessible range input themed by tone', () => {
    const onChange = vi.fn();
    render(<Slider label="Volume" min={0} max={100} defaultValue={25} tone="success" onChange={onChange} />);
    const slider = screen.getByRole('slider', { name: 'Volume' });
    expect(slider).toHaveValue('25');
    expect(slider).toHaveStyle({ accentColor: 'var(--palette-success-graphic)' });
    fireEvent.change(slider, { target: { value: '60' } });
    expect(slider).toHaveValue('60');
    expect(onChange).toHaveBeenCalledOnce();
  });

  test('maps variants to tone shades like Button appearances', () => {
    render(<Slider label="Volume" variant="outline" defaultValue={10} />);
    const slider = screen.getByRole('slider', { name: 'Volume' });
    expect(slider).toHaveStyle({ accentColor: 'var(--palette-primary-graphic)' });
    expect(slider.closest('label')).toHaveAttribute('data-variant', 'outline');
  });

  test('renders decorative icons on both sides of the track', () => {
    render(
      <Slider
        label="Volume"
        defaultValue={10}
        iconLeft={<svg data-testid="icon-left" />}
        iconRight={<svg data-testid="icon-right" />}
      />,
    );
    const slider = screen.getByRole('slider', { name: 'Volume' });
    expect(screen.getByTestId('icon-left').parentElement).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByTestId('icon-right').parentElement).toHaveAttribute('aria-hidden', 'true');
    // Icons stay decorative: the accessible name still comes from the label alone.
    expect(slider).toHaveAccessibleName('Volume');
  });

  test('supports a vertical direction with top-anchored mark labels', () => {
    render(
      <Slider
        label="Volume"
        direction="vertical"
        defaultValue={50}
        marks={[{ value: 0, label: 'Min' }, { value: 100, label: 'Max' }]}
      />,
    );
    const slider = screen.getByRole('slider', { name: 'Volume' });
    expect(slider).toHaveAttribute('aria-orientation', 'vertical');
    expect(slider.closest('label')).toHaveAttribute('data-direction', 'vertical');
    expect(screen.getByText('Max')).toHaveStyle({ top: '0%' });
    expect(screen.getByText('Min')).toHaveStyle({ top: '100%' });
  });

  test('renders tick marks and positioned labels horizontally by default', () => {
    render(
      <Slider
        label="Quality"
        defaultValue={50}
        marks={[{ value: 0, label: '0%' }, { value: 50 }, { value: 100, label: '100%' }]}
      />,
    );
    const slider = screen.getByRole('slider', { name: 'Quality' });
    expect(slider).not.toHaveAttribute('aria-orientation');
    expect(document.querySelectorAll('[data-mark]')).toHaveLength(3);
    expect(screen.getByText('0%')).toHaveStyle({ left: '0%' });
    expect(screen.getByText('100%')).toHaveStyle({ left: '100%' });
  });

  test('derives one tick per step when marks is true', () => {
    render(<Slider label="Quality" min={0} max={10} step={5} marks defaultValue={5} />);
    expect(document.querySelectorAll('[data-mark]')).toHaveLength(3);
  });

  test('shows a live readout and aria-valuetext through getAriaValueText', () => {
    render(
      <Slider label="Volume" defaultValue={30} showValue getAriaValueText={(value) => `${value} percent`} />,
    );
    const slider = screen.getByRole('slider', { name: 'Volume' });
    expect(slider).toHaveAttribute('aria-valuetext', '30 percent');
    expect(screen.getByText('30 percent')).toBeInTheDocument();
    fireEvent.change(slider, { target: { value: '60' } });
    expect(slider).toHaveAttribute('aria-valuetext', '60 percent');
    expect(screen.getByText('60 percent')).toBeInTheDocument();
  });

  test('associates helper text with the range input', () => {
    render(<Slider label="Volume" helperText="Adjusts playback volume" defaultValue={10} />);
    expect(screen.getByRole('slider', { name: 'Volume' })).toHaveAccessibleDescription(
      'Adjusts playback volume',
    );
  });

  test('is inert while disabled', () => {
    render(<Slider label="Volume" disabled defaultValue={10} />);
    expect(screen.getByRole('slider', { name: 'Volume' })).toBeDisabled();
  });
});
