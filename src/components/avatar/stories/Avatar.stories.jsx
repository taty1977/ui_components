import React from 'react';
import { fn } from 'storybook/test';
import { avatarSizes } from '../../../types/variants';
import Avatar from '../Avatar';

export default {
  title: 'Data Display/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  args: { name: 'Ana Gomez', size: 'md', status: 'online' },
  argTypes: {
    size: { control: 'select', options: avatarSizes },
    status: { control: 'select', options: ['none', 'online', 'offline'], mapping: { none: undefined } },
    imageUrl: { control: 'text', table: { category: 'Content' } },
    onClick: { control: false },
  },
};

export const Playground = {};
export const Sizes = {
  render: (args) => (
    <div className="flex items-end gap-4">
      {avatarSizes.map((size) => (
        <Avatar {...args} key={size} size={size} />
      ))}
    </div>
  ),
};
export const Interactive = { args: { onClick: fn(), 'aria-label': 'Open Ana profile' } };
