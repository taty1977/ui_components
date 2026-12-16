import React from 'react';
import Skeleton from '../Skeleton';

export default {
  title: 'Feedback/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'A placeholder surface for loading content. It supports text, circular, rectangular, and rounded shapes with optional pulse animation.',
      },
    },
  },
  args: {
    variant: 'rounded',
    animation: 'pulse',
    width: 240,
    height: 100,
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['text', 'circular', 'rectangular', 'rounded'],
      table: { category: 'Appearance' },
    },
    animation: {
      control: 'select',
      options: ['pulse', 'none'],
      mapping: { none: false },
      table: { category: 'Behavior' },
    },
    width: {
      control: 'text',
      description: 'CSS width or pixel number.',
      table: { category: 'Layout' },
    },
    height: {
      control: 'text',
      description: 'CSS height or pixel number.',
      table: { category: 'Layout' },
    },
    className: { control: 'text', table: { category: 'Layout' } },
  },
};

export const Playground = {
  parameters: {
    docs: { description: { story: 'Adjust skeleton shape, dimensions, and pulse animation.' } },
  },
};

export const Shapes = {
  parameters: { controls: { exclude: ['variant', 'width', 'height'] } },
  render: (args) => (
    <div className="grid gap-3">
      <Skeleton {...args} variant="text" width={240} height={undefined} />
      <Skeleton {...args} variant="circular" width={48} height={48} />
      <Skeleton {...args} variant="rectangular" width={240} height={80} />
      <Skeleton {...args} variant="rounded" width={240} height={80} />
    </div>
  ),
};

export const LoadingCard = {
  parameters: { controls: { exclude: ['variant', 'width', 'height', 'animation'] } },
  render: (args) => (
    <div className="w-72 rounded-md border border-border-subtle p-4">
      <div className="flex items-center gap-3">
        <Skeleton {...args} variant="circular" width={48} height={48} />
        <div className="grid flex-1 gap-2">
          <Skeleton {...args} variant="text" width="75%" height={16} />
          <Skeleton {...args} variant="text" width="50%" height={16} />
        </div>
      </div>
      <Skeleton {...args} variant="rounded" width="100%" height={96} className="mt-4" />
    </div>
  ),
};
