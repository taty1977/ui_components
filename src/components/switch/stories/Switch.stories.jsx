import React from 'react';
import { fn } from 'storybook/test';
import { paletteTones } from '../../../themes/paletteTones';
import { componentVariants } from '../../../types/variants';
import Switch from '../Switch';

const variants = componentVariants;

export default {
  title: 'Inputs/Switch',
  component: Switch,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'A labeled switch backed by a native checkbox with role="switch". The checked track follows Button variants and palette tones.',
      },
    },
  },
  args: {
    label: 'Notifications',
    helperText: '',
    size: 'md',
    variant: 'default',
    tone: 'primary',
    disabled: false,
    onChange: fn(),
  },
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'], table: { category: 'Layout' } },
    variant: { control: 'select', options: variants, table: { category: 'Appearance' } },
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

export const Variants = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-6">
      {variants.map((variant) => (
        <Switch key={variant} {...args} defaultChecked variant={variant} label={variant} />
      ))}
    </div>
  ),
};

export const Sizes = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-6">
      {['sm', 'md', 'lg'].map((size) => (
        <Switch key={size} {...args} defaultChecked size={size} label={size} />
      ))}
    </div>
  ),
};

export const Tones = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-6">
      {paletteTones.map((tone) => (
        <Switch key={tone} {...args} defaultChecked tone={tone} label={tone} />
      ))}
    </div>
  ),
};
