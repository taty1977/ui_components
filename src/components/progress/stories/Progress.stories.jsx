import React from 'react';
import { paletteTones } from '../../../themes/paletteTones';
import { CircularProgress, LinearProgress } from '../Progress';

export default {
  title: 'Feedback/Progress',
  component: LinearProgress,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Linear and circular progress indicators for determinate values from 0 to 100. An omitted value indicates an indeterminate loading state.',
      },
    },
  },
  args: {
    tone: 'primary',
    value: 65,
    'aria-label': 'Loading',
  },
  argTypes: {
    tone: { control: 'select', options: paletteTones, table: { category: 'Appearance' } },
    value: {
      control: { type: 'range', min: 0, max: 100 },
      description: 'Determinate progress value. Leave unset for indeterminate loading.',
      table: { category: 'State' },
    },
    'aria-label': {
      control: 'text',
      description: 'Accessible name for the progress indicator.',
      table: { category: 'Accessibility' },
    },
    className: { control: 'text', table: { category: 'Layout' } },
  },
};

export const Playground = {
  render: (args) => <LinearProgress {...args} />,
  parameters: {
    docs: { description: { story: 'Adjust determinate progress and the indicator tone.' } },
  },
};

export const Determinate = {
  parameters: { controls: { exclude: ['value'] } },
  render: (args) => (
    <div className="grid w-80 gap-4">
      {[25, 50, 75, 100].map((value) => (
        <LinearProgress {...args} key={value} value={value} aria-label={`${value}% complete`} />
      ))}
    </div>
  ),
};

export const Indeterminate = {
  args: { value: undefined },
  render: (args) => (
    <div className="grid w-80 gap-6">
      <LinearProgress {...args} aria-label="Loading linearly" />
      <div className="flex items-center gap-4">
        <CircularProgress {...args} aria-label="Loading circularly" />
        <CircularProgress {...args} size={64} aria-label="Loading circularly at large size" />
      </div>
    </div>
  ),
};

export const Circular = {
  render: (args) => (
    <div className="flex items-center gap-6">
      <CircularProgress {...args} value={25} aria-label="25% complete" />
      <CircularProgress {...args} value={50} aria-label="50% complete" />
      <CircularProgress {...args} value={75} aria-label="75% complete" />
    </div>
  ),
};

export const Tones = {
  parameters: { controls: { exclude: ['tone'] } },
  render: (args) => (
    <div className="grid gap-4">
      {paletteTones.map((tone) => (
        <LinearProgress {...args} key={tone} tone={tone} value={65} />
      ))}
    </div>
  ),
};
