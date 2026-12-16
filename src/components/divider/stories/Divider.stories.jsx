import React from 'react';
import { paletteTones } from '../../../themes/paletteTones';
import Divider from '../Divider';

export default {
  title: 'Data Display/Divider',
  component: Divider,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'A horizontal or vertical separator. It supports inset and middle variants, optional labels, semantic elements, flex-item sizing, and palette tones.',
      },
    },
  },
  args: {
    orientation: 'horizontal',
    variant: 'fullWidth',
    tone: undefined,
    flexItem: false,
    textAlign: 'center',
  },
  argTypes: {
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
      table: { category: 'Layout' },
    },
    variant: { control: 'select', options: ['fullWidth', 'inset', 'middle'], table: { category: 'Layout' } },
    tone: {
      control: 'select',
      options: ['neutral', ...paletteTones],
      mapping: { neutral: undefined },
      table: { category: 'Appearance' },
    },
    flexItem: { control: 'boolean', table: { category: 'Layout' } },
    textAlign: { control: 'select', options: ['left', 'center', 'right'], table: { category: 'Layout' } },
    component: { control: 'select', options: ['hr', 'div', 'li'], table: { category: 'Advanced' } },
    children: { control: 'text', table: { category: 'Content' } },
    className: { control: 'text', table: { category: 'Layout' } },
  },
  render: (args) => (
    <div className="w-72">
      <p>First section</p>
      <Divider {...args} />
      <p>Second section</p>
    </div>
  ),
};

export const Playground = {
  parameters: {
    docs: { description: { story: 'Adjust divider orientation, spacing, tone, and semantic element.' } },
  },
};

export const WithLabel = {
  args: { children: 'OR' },
  render: (args) => (
    <div className="w-72">
      <p>Sign in</p>
      <Divider {...args} />
      <p>Continue with a provider</p>
    </div>
  ),
};

export const Variants = {
  parameters: { controls: { exclude: ['variant'] } },
  render: (args) => (
    <div className="grid w-72 gap-6">
      {['fullWidth', 'inset', 'middle'].map((variant) => (
        <div key={variant} className="grid gap-2">
          <span className="text-13 text-text-secondary">{variant}</span>
          <Divider {...args} variant={variant} />
        </div>
      ))}
    </div>
  ),
};

export const Tones = {
  parameters: { controls: { exclude: ['tone'] } },
  render: (args) => (
    <div className="grid w-72 gap-4">
      {paletteTones.map((tone) => (
        <Divider {...args} key={tone} tone={tone} />
      ))}
    </div>
  ),
};
export const Vertical = {
  render: (args) => (
    <div className="flex h-16 items-center gap-4">
      <span>First</span>
      <Divider {...args} orientation="vertical" flexItem />
      <span>Second</span>
    </div>
  ),
};
