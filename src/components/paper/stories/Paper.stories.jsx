import React from 'react';
import Paper from '../Paper';

export default {
  title: 'Surface/Paper',
  component: Paper,
  tags: ['autodocs'],
  args: { children: 'A themed surface', className: 'p-6', elevation: 1 },
  argTypes: {
    variant: { control: 'select', options: ['default', 'outline'] },
    elevation: { control: 'select', options: [0, 1, 2, 3] },
    square: { control: 'boolean', table: { category: 'Appearance' } },
  },
};

export const Playground = {};
export const Elevations = {
  render: (args) => (
    <div className="flex flex-wrap gap-4">
      {[0, 1, 2, 3].map((elevation) => (
        <Paper {...args} key={elevation} elevation={elevation}>
          Elevation {elevation}
        </Paper>
      ))}
    </div>
  ),
};
