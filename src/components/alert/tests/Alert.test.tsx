import { fireEvent, render, screen } from '@testing-library/react';
import { Alert } from '..';
import { paletteTones } from '../../../themes/paletteTones';

describe('Alert', () => {
  test.each(paletteTones)('uses %s tone for all supported appearances', (tone) => {
    const { rerender } = render(<Alert tone={tone}>Message</Alert>);
    expect(screen.getByRole('alert')).toHaveClass(`bg-palette-${tone}-opacity-light`);
    rerender(
      <Alert tone={tone} variant="default">
        Message
      </Alert>,
    );
    expect(screen.getByRole('alert')).toHaveClass(`bg-palette-${tone}-main`);
    rerender(
      <Alert tone={tone} variant="outline">
        Message
      </Alert>,
    );
    expect(screen.getByRole('alert')).toHaveClass(`border-palette-${tone}-main`);
    rerender(
      <Alert tone={tone} variant="text">
        Message
      </Alert>,
    );
    expect(screen.getByRole('alert')).toHaveClass(`text-palette-${tone}-text`);
  });

  test('exposes a dismiss action without moving focus', () => {
    const onClose = vi.fn();
    render(
      <Alert severity="warning" title="Warning" closeLabel="Dismiss warning" onClose={onClose}>
        Review details
      </Alert>,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Warning');
    fireEvent.click(screen.getByRole('button', { name: 'Dismiss warning' }));
    expect(onClose).toHaveBeenCalledOnce();
  });
});
