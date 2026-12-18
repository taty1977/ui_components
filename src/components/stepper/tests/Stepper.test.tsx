import { fireEvent, render, screen, within } from '@testing-library/react';
import { Stepper, StepperView } from '..';
import type { StepperStep } from '..';

const steps: StepperStep[] = [
  { title: 'Account', description: 'Credentials and profile' },
  { title: 'Verify', description: 'Confirm details', content: 'VERIFY-CONTENT' },
  { title: 'Done' },
];

describe('Stepper', () => {
  test('renders completed, active, and upcoming states', () => {
    render(<StepperView steps={steps} activeIndex={1} onSelect={vi.fn()} />);
    expect(screen.getByRole('list')).toBeInTheDocument();
    const completedStep = within(screen.getAllByRole('listitem')[0]);
    expect(completedStep.getByRole('button', { name: 'Step 1: Account' })).not.toHaveAttribute('aria-current');
    expect(completedStep.getByText('1')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Step 2: Verify' })).toHaveAttribute('aria-current', 'step');
  });

  test('uses contrasting foregrounds for filled and inactive step numbers', () => {
    render(<StepperView steps={steps} activeIndex={1} onSelect={vi.fn()} tone="warning" />);
    const completedCircle = within(screen.getAllByRole('listitem')[0]).getAllByRole('button')[0];
    const upcomingCircle = within(screen.getAllByRole('listitem')[2]).getAllByRole('button')[0];

    expect(completedCircle).toHaveClass('text-palette-warning-contrast');
    expect(upcomingCircle).toHaveClass('text-text-primary');
  });

  test('supports uncontrolled selection and controlled state', () => {
    const onStepPress = vi.fn();
    const { rerender } = render(<Stepper steps={steps} defaultStep={0} onStepPress={onStepPress} />);
    fireEvent.click(screen.getByRole('button', { name: 'Step 3: Done' }));
    expect(onStepPress).toHaveBeenCalledWith(2);
    expect(screen.getByRole('button', { name: 'Step 3: Done' })).toHaveAttribute('aria-current', 'step');

    rerender(<Stepper steps={steps} activeStep={1} onStepPress={onStepPress} />);
    fireEvent.click(screen.getByRole('button', { name: 'Step 3: Done' }));
    expect(onStepPress).toHaveBeenCalledWith(2);
    expect(screen.getByRole('button', { name: 'Step 2: Verify' })).toHaveAttribute('aria-current', 'step');
  });

  test('shows only active content and supports custom icons', () => {
    render(
      <StepperView
        steps={[
          { title: 'Account' },
          { title: 'Verify', icon: <span>CUSTOM</span>, content: <span>ACTIVE-CONTENT</span> },
          { title: 'Done' },
        ]}
        activeIndex={1}
        onSelect={vi.fn()}
        completedIcon={<span>DONE-ICON</span>}
      />,
    );
    expect(screen.getByText('DONE-ICON')).toBeInTheDocument();
    expect(screen.getByText('CUSTOM')).toBeInTheDocument();
    expect(screen.getByText('ACTIVE-CONTENT')).toBeInTheDocument();
  });

  test('rejects empty steps and invalid controlled indexes', () => {
    expect(() => render(<Stepper steps={[]} />)).toThrow(RangeError);
    expect(() => render(<Stepper steps={steps} activeStep={3} />)).toThrow(RangeError);
  });
});
