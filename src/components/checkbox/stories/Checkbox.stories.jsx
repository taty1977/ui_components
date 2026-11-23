import React from 'react';
import { fn } from 'storybook/test';
import { paletteTones } from '../../../themes/paletteTones';
import Checkbox from '../Checkbox';

export default {
  title: 'Inputs/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'A labeled checkbox with a solid checked indicator in the selected palette tone. Clicking the label toggles the native input, so forms and assistive technology work out of the box.',
      },
    },
  },
  args: {
    label: 'Accept terms',
    helperText: '',
    size: 'md',
    tone: 'primary',
    disabled: false,
    onChange: fn(),
  },
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'], table: { category: 'Layout' } },
    tone: { control: 'select', options: paletteTones, table: { category: 'Appearance' } },
    disabled: { control: 'boolean', table: { category: 'State' } },
    label: { control: 'text', table: { category: 'Content' } },
    helperText: { control: 'text', table: { category: 'Content' } },
    className: { control: 'text', table: { category: 'Layout' } },
    inputClassName: { control: 'text', table: { category: 'Layout' } },
    defaultChecked: { control: 'boolean', table: { category: 'Content' } },
    ref: { control: false, table: { disable: true } },
    onChange: { control: false, table: { category: 'Events' } },
  },
};

export const Playground = {};

export const Sizes = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-6">
      {['sm', 'md', 'lg'].map((size) => (
        <Checkbox key={size} {...args} defaultChecked size={size} label={size} />
      ))}
    </div>
  ),
};

export const Tones = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-6">
      {paletteTones.map((tone) => (
        <Checkbox key={tone} {...args} defaultChecked tone={tone} label={tone} />
      ))}
    </div>
  ),
};
