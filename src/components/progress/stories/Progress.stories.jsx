import React from 'react';
import { paletteTones } from '../../../themes/paletteTones';
import { CircularProgress, LinearProgress } from '../Progress';

export default {
  title: 'Feedback/Progress',
  component: LinearProgress,
  tags: ['autodocs'],
  args: { tone: 'primary', 'aria-label': 'Loading' },
  argTypes: {
    tone: { control: 'select', options: paletteTones },
    value: { control: { type: 'range', min: 0, max: 100 }, table: { category: 'State' } },
  },
};

export const Playground = {};
export const Determinate = { args: { value: 65 } };
export const Circular = { render: (args) => <CircularProgress {...args} /> };
export const Tones = {
  render: (args) => (
    <div className="grid gap-4">
      {paletteTones.map((tone) => (
        <LinearProgress {...args} key={tone} tone={tone} value={65} />
      ))}
    </div>
  ),
};
