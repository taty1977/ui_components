import React from 'react';
import { fn } from 'storybook/test';
import { paletteTones } from '../../../themes/paletteTones';
import Pagination from '../Pagination';

export default {
  title: 'Navigation/Pagination',
  component: Pagination,
  tags: ['autodocs'],
  args: { count: 20, defaultPage: 5, onChange: fn() },
  argTypes: {
    tone: { control: 'select', options: paletteTones },
    page: { control: 'number', table: { category: 'State' } },
    disabled: { control: 'boolean', table: { category: 'State' } },
    getItemLabel: { control: false, table: { category: 'Accessibility' } },
    onChange: { control: false },
  },
};
export const Playground = {};
export const Tones = {
  render: (args) => (
    <div className="grid gap-3">
      {paletteTones.map((tone) => (
        <Pagination {...args} key={tone} tone={tone} />
      ))}
    </div>
  ),
};
