import React from 'react';
import Breadcrumbs from '../Breadcrumbs';
import Link from '../../link/Link';

export default {
  title: 'Navigation/Breadcrumbs',
  component: Breadcrumbs,
  tags: ['autodocs'],
  argTypes: { separator: { control: 'text', table: { category: 'Appearance' } } },
};
export const Playground = {
  render: (args) => (
    <Breadcrumbs {...args}>
      <Link href="#home">Home</Link>
      <Link href="#products">Products</Link>
      <span aria-current="page">Details</span>
    </Breadcrumbs>
  ),
};
export const CustomSeparator = { ...Playground, args: { separator: '>' } };
