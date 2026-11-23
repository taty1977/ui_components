import React from 'react';
import { paletteTones } from '../../../themes/paletteTones';
import Button from '../../button/Button';
import Tooltip from '../Tooltip';

export default {
  title: 'Data Display/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  args: { title: 'Additional information', placement: 'top' },
  argTypes: {
    placement: { control: 'select', options: ['top', 'bottom', 'left', 'right'] },
    tone: { control: 'select', options: paletteTones },
    className: { control: 'text', table: { category: 'Styling' } },
    children: { control: false },
  },
  render: (args) => (
    <div className="p-16">
      <Tooltip {...args}>
        <Button>Hover or focus</Button>
      </Tooltip>
    </div>
  ),
};

export const Playground = {};
export const Placements = {
  render: (args) => (
    <div className="flex flex-wrap gap-12 p-16">
      {['top', 'bottom', 'left', 'right'].map((placement) => (
        <Tooltip {...args} key={placement} placement={placement} title={placement}>
          <Button>{placement}</Button>
        </Tooltip>
      ))}
    </div>
  ),
};
