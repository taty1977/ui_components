import React from 'react';
import Skeleton from '../Skeleton';

export default {
  title: 'Feedback/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  args: { variant: 'rounded', width: 240, height: 100 },
  argTypes: {
    variant: { control: 'select', options: ['text', 'circular', 'rectangular', 'rounded'] },
    animation: { control: 'select', options: ['pulse', 'none'], mapping: { none: false } },
  },
};

export const Playground = {};
export const Shapes = {
  render: () => (
    <div className="grid gap-3">
      <Skeleton variant="text" width={240} />
      <Skeleton variant="circular" width={48} height={48} />
      <Skeleton variant="rectangular" width={240} height={80} />
      <Skeleton variant="rounded" width={240} height={80} />
    </div>
  ),
};
