import { render, screen, within } from '@testing-library/react';
import { ButtonGroup } from '..';
import { Button } from '../../button';

test('groups native buttons with an accessible label', () => {
  render(
    <ButtonGroup aria-label="Formatting">
      <Button>Bold</Button>
      <Button>Italic</Button>
    </ButtonGroup>,
  );
  expect(within(screen.getByRole('group', { name: 'Formatting' })).getAllByRole('button')).toHaveLength(2);
});
