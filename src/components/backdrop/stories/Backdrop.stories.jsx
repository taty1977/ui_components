import React from 'react';
import Backdrop from '../Backdrop';
import { CircularProgress } from '../../progress';

export default {
  title: 'Feedback/Backdrop',
  component: Backdrop,
  tags: ['autodocs'],
  args: { open: true, className: 'absolute' },
  argTypes: {
    open: {
      control: 'boolean',
      description: 'Controls whether the backdrop is visible.',
      table: { category: 'State' },
    },
    className: { control: 'text', table: { category: 'Layout' } },
    children: { control: false, table: { category: 'Content' } },
  },
  render: (args) => (
    <div className="relative h-48 rounded-md bg-background-surface">
      <Backdrop {...args}>
        <CircularProgress aria-label="Loading" />
      </Backdrop>
    </div>
  ),
};
export const Playground = {};
