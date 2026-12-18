import { render, screen } from '@testing-library/react';
import { Badge } from '..';
import { paletteTones } from '../../../themes/paletteTones';

describe('Badge', () => {
  test('keeps badge content decorative and relies on the child accessible name', () => {
    render(
      <Badge badgeContent={4}>
        <button aria-label="Inbox, 4 unread messages">Inbox</button>
      </Badge>,
    );

    expect(screen.getByRole('button', { name: 'Inbox, 4 unread messages' })).toBeInTheDocument();
    expect(screen.getByText('4')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByText('4')).toHaveClass('ring-1', 'ring-background-surface');
  });

  test('uses a subtle inward offset for circular overlap', () => {
    render(
      <Badge badgeContent={4} overlap="circular">
        <button aria-label="Inbox">Inbox</button>
      </Badge>,
    );

    expect(screen.getByText('4')).toHaveStyle({ top: '10%', right: '10%' });
  });

  test('hides zero by default, displays zero on request, and caps counts', () => {
    const { rerender } = render(
      <Badge badgeContent={0}>
        <button aria-label="Inbox">Inbox</button>
      </Badge>,
    );
    expect(screen.queryByText('0')).not.toBeInTheDocument();
    rerender(
      <Badge badgeContent={0} showZero>
        <button aria-label="Inbox">Inbox</button>
      </Badge>,
    );
    expect(screen.getByText('0')).toHaveAttribute('aria-hidden', 'true');
    rerender(
      <Badge badgeContent={100} max={99}>
        <button aria-label="Inbox">Inbox</button>
      </Badge>,
    );
    expect(screen.getByText('99+')).toBeInTheDocument();
    rerender(
      <Badge badgeContent={100} invisible>
        <button aria-label="Inbox">Inbox</button>
      </Badge>,
    );
    expect(screen.queryByText('99+')).not.toBeInTheDocument();
  });

  test.each(paletteTones)('uses the %s tone for dot badges', (tone) => {
    const { container } = render(
      <Badge tone={tone} variant="dot">
        <span>Account</span>
      </Badge>,
    );
    const solidTone = tone === 'primary' || tone === 'secondary' || tone === 'error';
    expect(container.querySelector('[aria-hidden="true"]')).toHaveClass(
      `bg-palette-${tone}-${solidTone ? 'solid' : 'main'}`,
      'size-2',
      'ring-1',
      'ring-background-surface',
    );
  });
});
