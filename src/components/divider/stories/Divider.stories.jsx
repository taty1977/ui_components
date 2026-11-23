import React from 'react';
import { paletteTones } from '../../../themes/paletteTones';
import Divider from '../Divider';

export default {
  title: 'Data Display/Divider',
  component: Divider,
  tags: ['autodocs'],
  args: { orientation: 'horizontal', variant: 'fullWidth' },
  argTypes: {
    orientation: { control: 'select', options: ['horizontal', 'vertical'] },
    variant: { control: 'select', options: ['fullWidth', 'inset', 'middle'] },
    tone: { control: 'select', options: paletteTones },
    flexItem: { control: 'boolean', table: { category: 'Layout' } },
    textAlign: { control: 'select', options: ['left', 'center', 'right'], table: { category: 'Appearance' } },
    component: { control: 'select', options: ['hr', 'div', 'li'], table: { category: 'Accessibility' } },
  },
  render: (args) => (
    <div className="w-72">
      <p>First section</p>
      <Divider {...args} />
      <p>Second section</p>
    </div>
  ),
};

export const Playground = {};
export const WithLabel = { args: { children: 'OR' } };
export const Vertical = {
  render: (args) => (
    <div className="flex h-16 items-center gap-4">
      <span>First</span>
      <Divider {...args} orientation="vertical" flexItem />
      <span>Second</span>
    </div>
  ),
};
