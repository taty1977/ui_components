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
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'A compact label for categories, filters, or selections. Chips support appearances, tones, sizes, an optional leading icon, click actions, and removable actions.',
      },
    },
  },
  args: { label: 'React', variant: 'default', tone: 'primary', size: 'md', disabled: false },
  argTypes: {
    label: {
      control: 'text',
      table: { category: 'Content' },
    },
    variant: { control: 'select', options: variants, table: { category: 'Appearance' } },
    tone: { control: 'select', options: paletteTones, table: { category: 'Appearance' } },
    size: { control: 'select', options: ['sm', 'md'], table: { category: 'Layout' } },
    icon: { control: false, table: { category: 'Content' } },
    deleteLabel: { control: 'text', table: { category: 'Accessibility' } },
    disabled: { control: 'boolean', table: { category: 'State' } },
    className: { control: 'text', table: { category: 'Layout' } },
    onClick: { control: false, table: { category: 'Events' } },
    onDelete: { control: false, table: { category: 'Events' } },
  },
};

export const Playground = {
  parameters: {
    docs: { description: { story: 'Adjust chip content, appearance, tone, size, and state.' } },
  },
};

export const Variants = {
  parameters: { controls: { exclude: ['variant'] } },
  render: (args) => (
    <div className="flex flex-wrap gap-3">
      {variants.map((variant) => (
        <Chip {...args} key={variant} variant={variant} label={variant} />
      ))}
    </div>
  ),
};
export const Tones = {
  parameters: { controls: { exclude: ['tone'] } },
  render: (args) => (
    <div className="flex flex-wrap gap-3">
      {paletteTones.map((tone) => (
        <Chip {...args} key={tone} tone={tone} label={tone} />
      ))}
    </div>
  ),
};

export const Sizes = {
  parameters: { controls: { exclude: ['size'] } },
  render: (args) => (
    <div className="flex items-center gap-3">
      <Chip {...args} size="sm" label="Small" />
      <Chip {...args} size="md" label="Medium" />
    </div>
  ),
};

export const Actions = {
  args: { onClick: fn(), onDelete: fn(), deleteLabel: 'Remove React' },
  render: (args) => <Chip {...args} />,
};
