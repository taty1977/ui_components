import { render, screen, within } from '@testing-library/react';
import { Breadcrumbs } from '..';

test('uses a named navigation landmark, ordered items, and decorative separators', () => {
  render(
    <Breadcrumbs separator=">">
      <a href="/">Home</a>
      <span aria-current="page">Settings</span>
    </Breadcrumbs>,
  );
  const nav = screen.getByRole('navigation', { name: 'Breadcrumb' });
  expect(within(nav).getAllByRole('listitem')).toHaveLength(2);
  expect(within(nav).getByText('>')).toHaveAttribute('aria-hidden', 'true');
  expect(within(nav).getByText('Settings')).toHaveAttribute('aria-current', 'page');
});
