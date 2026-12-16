import React from 'react';
import Paper from '../Paper';

export default {
  title: 'Surface/Paper',
  component: Paper,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'A themed surface for grouped content. Paper supports default or outline variants, configurable elevation, and square or rounded corners.',
      },
    },
  },
  args: {
    children: 'A themed surface',
    className: 'w-48 p-6',
    elevation: 1,
    variant: 'default',
    square: false,
  },
  argTypes: {
    children: { control: 'text', table: { category: 'Content' } },
    variant: {
      control: 'select',
      options: ['default', 'outline'],
      table: { category: 'Appearance' },
    },
    elevation: {
      control: 'select',
      options: [0, 1, 2, 3],
      description: 'Shadow depth; ignored by the outline variant.',
      table: { category: 'Appearance' },
    },
    square: { control: 'boolean', table: { category: 'Appearance' } },
    className: { control: 'text', table: { category: 'Layout' } },
  },
};

export const Playground = {
  parameters: {
    docs: { description: { story: 'Adjust the surface variant, elevation, corner style, and content.' } },
  },
};

export const Elevations = {
  parameters: { controls: { exclude: ['elevation'] } },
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

export const Variants = {
  parameters: { controls: { exclude: ['variant', 'elevation', 'square'] } },
  render: (args) => (
    <div className="flex flex-wrap gap-4">
      <Paper {...args} variant="default" elevation={2}>
        Default
      </Paper>
      <Paper {...args} variant="outline" elevation={0}>
        Outline
      </Paper>
      <Paper {...args} variant="default" elevation={1} square>
        Square
      </Paper>
    </div>
  ),
};
