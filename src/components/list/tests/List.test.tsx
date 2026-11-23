import { fireEvent, render, screen } from '@testing-library/react';
import { List, ListItem, ListItemButton, ListItemText } from '..';

test('renders a semantic list with a selectable action and secondary text', () => {
  const onClick = vi.fn();
  render(
    <List aria-label="Folders">
      <ListItem disableGutters>
        <ListItemButton selected tone="success" onClick={onClick}>
          <ListItemText primary="Photos" secondary="Jan 9" />
        </ListItemButton>
      </ListItem>
    </List>,
  );
  expect(screen.getByRole('list', { name: 'Folders' })).toContainElement(screen.getByRole('listitem'));
  const button = screen.getByRole('button', { name: 'Photos Jan 9' });
  expect(button).toHaveClass('bg-palette-success-opacity-light');
  fireEvent.click(button);
  expect(onClick).toHaveBeenCalledOnce();
});
