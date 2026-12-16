import React from 'react';
import { paletteTones } from '../../../themes/paletteTones';
import Button from '../../button/Button';
import Tooltip from '../Tooltip';

export default {
  title: 'Data Display/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'A contextual label for an adjacent interactive element. The tooltip opens on hover or focus, can be dismissed with Escape, and preserves any existing aria-describedby value on the child.',
      },
    },
  },
  args: {
    title: 'Additional information',
    placement: 'top',
    tone: undefined,
  },
  argTypes: {
    title: {
      control: 'text',
      description: 'Tooltip content. Empty content keeps the tooltip closed.',
      table: { category: 'Content' },
    },
    placement: {
      control: 'select',
      options: ['top', 'bottom', 'left', 'right'],
      table: { category: 'Layout' },
    },
    tone: {
      control: 'select',
      options: ['neutral', ...paletteTones],
      mapping: { neutral: undefined },
      table: { category: 'Appearance' },
    },
    className: { control: 'text', table: { category: 'Layout' } },
    children: { control: false, table: { disable: true } },
  },
  render: (args) => (
    <div className="grid min-h-48 place-items-center">
      <Tooltip {...args}>
        <Button>Hover or focus</Button>
      </Tooltip>
    </div>
  ),
};

export const Playground = {
  parameters: {
    docs: {
      description: {
        story: 'Hover over or focus the trigger to preview tooltip content and placement.',
      },
    },
  },
};

export const Placements = {
  parameters: { controls: { exclude: ['placement', 'title'] } },
  render: (args) => (
    <div className="grid min-h-64 grid-cols-2 place-items-center gap-12">
      {['top', 'bottom', 'left', 'right'].map((placement) => (
        <Tooltip {...args} key={placement} placement={placement} title={placement}>
          <Button>{placement}</Button>
        </Tooltip>
      ))}
    </div>
  ),
};

export const Tones = {
  parameters: { controls: { exclude: ['tone'] } },
  render: (args) => (
    <div className="flex min-h-48 flex-wrap items-center justify-center gap-8">
      <Tooltip {...args} tone={undefined} title="Neutral tooltip">
        <Button>Neutral</Button>
      </Tooltip>
      {paletteTones.map((tone) => (
        <Tooltip {...args} key={tone} tone={tone} title={`${tone} tooltip`}>
          <Button tone={tone}>{tone}</Button>
        </Tooltip>
      ))}
    </div>
  ),
};
