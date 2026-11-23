import { fireEvent, render, screen } from '@testing-library/react';
import { Tooltip } from '..';

describe('Tooltip', () => {
  test('describes the trigger on focus and preserves existing descriptions and handlers', () => {
    const onFocus = vi.fn();
    render(
      <>
        <span id="hint">Hint</span>
        <Tooltip title="Additional information" tone="info">
          <button aria-describedby="hint" onFocus={onFocus}>
            Help
          </button>
        </Tooltip>
      </>,
    );
    const trigger = screen.getByRole('button', { name: 'Help' });
    fireEvent.focus(trigger);
    const tooltip = screen.getByRole('tooltip');
    expect(trigger).toHaveAttribute('aria-describedby', `hint ${tooltip.id}`);
    expect(tooltip).toHaveClass('bg-palette-info-main');
    expect(onFocus).toHaveBeenCalledOnce();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    expect(trigger).toHaveAttribute('aria-describedby', 'hint');
    fireEvent.blur(trigger);
    fireEvent.focus(trigger);
    expect(screen.getByRole('tooltip')).toBeInTheDocument();
  });

  test('remains open while the pointer moves onto the tooltip and closes on leave', () => {
    render(
      <Tooltip title="Details">
        <button>Help</button>
      </Tooltip>,
    );
    const wrapper = screen.getByRole('button').parentElement!;
    fireEvent.mouseEnter(wrapper);
    expect(screen.getByRole('tooltip')).toBeInTheDocument();
    fireEvent.mouseLeave(wrapper);
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });
});
