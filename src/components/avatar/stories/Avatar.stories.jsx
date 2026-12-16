import React from 'react';
import { fn } from 'storybook/test';
import { avatarSizes } from '../../../types/variants';
import Avatar from '../Avatar';

export default {
  title: 'Data Display/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'An avatar for a person or account. It supports initials fallback, an optional image, sizes from small to extra-extra-large, status indicators, and button behavior through onClick.',
      },
    },
  },
  args: {
    name: 'Ana Gomez',
    size: 'md',
    status: 'online',
    imageUrl: '',
  },
  argTypes: {
    name: {
      control: 'text',
      description: 'Person or account name; initials are generated as the fallback.',
      table: { category: 'Content' },
    },
    imageUrl: {
      control: 'text',
      description: 'Optional image URL. Falls back to initials when unavailable.',
      table: { category: 'Content' },
    },
    size: {
      control: 'select',
      options: avatarSizes,
      table: { category: 'Layout' },
    },
    status: {
      control: 'select',
      options: ['none', 'online', 'offline'],
      mapping: { none: undefined },
      table: { category: 'State' },
    },
    className: { control: 'text', table: { category: 'Layout' } },
    'aria-label': {
      control: 'text',
      description: 'Optional accessible label; defaults to the name or profile label.',
      table: { category: 'Accessibility' },
    },
    onClick: {
      control: false,
      description: 'When provided, renders the avatar as a button.',
      table: { category: 'Events' },
    },
  },
};

export const Playground = {
  parameters: {
    docs: {
      description: { story: 'Adjust the avatar name, image, size, status, and accessibility label.' },
    },
  },
};

export const Sizes = {
  parameters: { controls: { exclude: ['size'] } },
  render: (args) => (
    <div className="flex items-end gap-4">
      {avatarSizes.map((size) => (
        <div key={size} className="grid justify-items-center gap-2">
          <Avatar {...args} size={size} />
          <span className="text-13 text-text-secondary">{size}</span>
        </div>
      ))}
    </div>
  ),
};

export const Status = {
  parameters: { controls: { exclude: ['status'] } },
  render: (args) => (
    <div className="flex items-center gap-6">
      <div className="grid justify-items-center gap-2">
        <Avatar {...args} status="online" />
        <span className="text-13 text-text-secondary">Online</span>
      </div>
      <div className="grid justify-items-center gap-2">
        <Avatar {...args} status="offline" />
        <span className="text-13 text-text-secondary">Offline</span>
      </div>
      <div className="grid justify-items-center gap-2">
        <Avatar {...args} status={undefined} />
        <span className="text-13 text-text-secondary">No status</span>
      </div>
    </div>
  ),
};

export const Fallback = {
  render: (args) => (
    <div className="flex items-center gap-6">
      <Avatar {...args} name="Ana Gomez" imageUrl="" />
      <Avatar {...args} name="Ben Lee" imageUrl="" />
      <Avatar {...args} name="User" imageUrl="" />
    </div>
  ),
};

export const Interactive = {
  args: {
    onClick: fn(),
    'aria-label': 'Open Ana profile',
  },
  render: (args) => <Avatar {...args} />,
};
