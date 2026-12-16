import React from 'react';
import { fn } from 'storybook/test';
import { paletteTones } from '../../../themes/paletteTones';
import Pagination from '../Pagination';

export default {
  title: 'Navigation/Pagination',
  component: Pagination,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'A compact numbered pagination navigation with ellipsis, boundary controls, palette tones, and controlled or uncontrolled state.',
      },
    },
  },
  args: {
    count: 20,
    defaultPage: 5,
    tone: 'primary',
    disabled: false,
    onChange: fn(),
  },
  argTypes: {
    count: {
      control: 'number',
      description: 'Positive total number of pages.',
      table: { category: 'Content' },
    },
    defaultPage: {
      control: 'number',
      description: 'Initial page when page is uncontrolled.',
      table: { category: 'State' },
    },
    page: { control: 'number', table: { category: 'State' } },
    disabled: { control: 'boolean', table: { category: 'State' } },
    tone: { control: 'select', options: paletteTones, table: { category: 'Appearance' } },
    'aria-label': {
      control: 'text',
      description: 'Accessible name for the pagination navigation.',
      table: { category: 'Accessibility' },
    },
    getItemLabel: { control: false, table: { category: 'Accessibility' } },
    className: { control: 'text', table: { category: 'Layout' } },
    onChange: { control: false, table: { category: 'Events' } },
  },
};

export const Playground = {
  parameters: {
    docs: { description: { story: 'Adjust page count, initial page, tone, and disabled state.' } },
  },
};

export const Controlled = {
  args: { page: 10 },
  parameters: { controls: { exclude: ['defaultPage', 'page'] } },
  render: (args) => <Pagination {...args} />,
};

export const States = {
  parameters: { controls: { exclude: ['disabled', 'count', 'defaultPage'] } },
  render: (args) => (
    <div className="grid gap-4">
      <Pagination {...args} count={5} defaultPage={1} />
      <Pagination {...args} count={5} defaultPage={3} />
      <Pagination {...args} count={5} defaultPage={5} />
      <Pagination {...args} count={5} defaultPage={3} disabled />
    </div>
  ),
};

export const Tones = {
  parameters: { controls: { exclude: ['tone'] } },
  render: (args) => (
    <div className="grid gap-3">
      {paletteTones.map((tone) => (
        <Pagination {...args} key={tone} tone={tone} />
      ))}
    </div>
  ),
};
