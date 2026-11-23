import React from 'react';
import { fn } from 'storybook/test';
import { paletteTones } from '../../../themes/paletteTones';
import { componentAppearanceVariants } from '../../../types/variants';
import Chip from '../Chip';

const variants = componentAppearanceVariants;
export default {
  title: 'Data Display/Chip',
  component: Chip,
  tags: ['autodocs'],
  args: { label: 'React', variant: 'default', tone: 'primary', size: 'md' },
  argTypes: {
    variant: { control: 'select', options: variants },
    tone: { control: 'select', options: paletteTones },
    size: { control: 'select', options: ['sm', 'md'] },
    icon: { control: false, table: { category: 'Content' } },
    deleteLabel: { control: 'text', table: { category: 'Accessibility' } },
    disabled: { control: 'boolean', table: { category: 'State' } },
    onClick: { control: false },
    onDelete: { control: false },
  },
};

export const Playground = {};
export const Variants = {
  render: (args) => (
    <div className="flex flex-wrap gap-3">
      {variants.map((variant) => (
        <Chip {...args} key={variant} variant={variant} label={variant} />
      ))}
    </div>
  ),
};
export const Tones = {
  render: (args) => (
    <div className="flex flex-wrap gap-3">
      {paletteTones.map((tone) => (
        <Chip {...args} key={tone} tone={tone} label={tone} />
      ))}
    </div>
  ),
};
export const Actions = { args: { onClick: fn(), onDelete: fn() } };
