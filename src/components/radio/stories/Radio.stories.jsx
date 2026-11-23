import React from 'react';
import { fn } from 'storybook/test';
import { paletteTones } from '../../../themes/paletteTones';
import Radio from '../Radio';

export default {
  title: 'Inputs/Radio',
  component: Radio,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'A labeled radio button with a solid checked indicator in the selected palette tone. Group options with a shared name so the browser enforces single selection.',
      },
    },
  },
  args: {
    label: 'Monthly',
    helperText: '',
    name: 'plan',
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
    name: { control: 'text', table: { category: 'Content' } },
    className: { control: 'text', table: { category: 'Layout' } },
    inputClassName: { control: 'text', table: { category: 'Layout' } },
    defaultChecked: { control: 'boolean', table: { category: 'Content' } },
    ref: { control: false, table: { disable: true } },
    onChange: { control: false, table: { category: 'Events' } },
  },
};

export const Playground = {};

export const Group = {
  render: (args) => (
    <div className="flex flex-col gap-3">
      {['Monthly', 'Yearly', 'Lifetime'].map((plan) => (
        <Radio key={plan} {...args} name="plan-group" value={plan} label={plan} defaultChecked={plan === 'Monthly'} />
      ))}
    </div>
  ),
};

export const Tones = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-6">
      {paletteTones.map((tone) => (
        <Radio key={tone} {...args} name={tone} defaultChecked tone={tone} label={tone} />
      ))}
    </div>
  ),
};
