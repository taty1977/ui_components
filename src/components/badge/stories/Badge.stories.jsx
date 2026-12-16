import React from 'react';
import { EnvelopeIcon } from '@heroicons/react/24/outline';
import { paletteTones } from '../../../themes/paletteTones';
import Badge from '../Badge';
import IconButton from '../../icon-button/IconButton';

export default {
  title: 'Data Display/Badge',
  component: Badge,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          "Badge content is visual-only and hidden from assistive technologies. Include the count or status in an interactive child's accessible name, as shown in the Playground.",
      },
    },
  },
  args: {
    badgeContent: 4,
    tone: 'primary',
    variant: 'standard',
    max: 99,
    showZero: false,
    invisible: false,
    anchorOrigin: { vertical: 'top', horizontal: 'right' },
    overlap: 'circular',
  },
  argTypes: {
    badgeContent: {
      control: 'text',
      description: 'Visual badge content. Keep the meaningful status in the child control accessible name.',
      table: { category: 'Content' },
    },
    tone: { control: 'select', options: paletteTones, table: { category: 'Appearance' } },
    variant: {
      control: 'select',
      options: ['standard', 'dot'],
      table: { category: 'Appearance' },
    },
    max: {
      control: 'number',
      description: 'Numeric values above this limit are displayed with a plus sign.',
      table: { category: 'Behavior' },
    },
    showZero: {
      control: 'boolean',
      description: 'Displays a zero value in the standard variant.',
      table: { category: 'Behavior' },
    },
    invisible: {
      control: 'boolean',
      description: 'Hides the badge while preserving the child.',
      table: { category: 'State' },
    },
    anchorOrigin: {
      control: 'object',
      table: { category: 'Layout' },
    },
    overlap: { control: 'select', options: ['rectangular', 'circular'], table: { category: 'Layout' } },
    className: { control: 'text', table: { category: 'Layout' } },
    children: { control: false, table: { disable: true } },
  },
  render: (args) => (
    <Badge {...args}>
      <IconButton
        aria-label={
          args.invisible ||
          (args.variant !== 'dot' && (args.badgeContent == null || (args.badgeContent === 0 && !args.showZero)))
            ? 'Inbox'
            : args.variant === 'dot'
              ? 'Inbox, unread messages'
              : `Inbox, ${args.badgeContent} unread messages`
        }
      >
        <EnvelopeIcon />
      </IconButton>
    </Badge>
  ),
};

export const Playground = {
  parameters: {
    docs: {
      description: {
        story: 'Adjust badge content, appearance, position, and visibility using the controls.',
      },
    },
  },
};

export const Count = {
  parameters: { controls: { exclude: ['badgeContent', 'variant', 'max', 'showZero'] } },
  render: (args) => (
    <div className="flex items-center gap-6">
      {[0, 4, 99, 120].map((count) => (
        <Badge {...args} key={count} badgeContent={count} showZero>
          <IconButton aria-label={`Inbox, ${count} unread messages`}>
            <EnvelopeIcon />
          </IconButton>
        </Badge>
      ))}
    </div>
  ),
};

export const Tones = {
  parameters: { controls: { exclude: ['tone'] } },
  render: (args) => (
    <div className="flex gap-6">
      {paletteTones.map((tone) => (
        <Badge {...args} key={tone} tone={tone}>
          <IconButton aria-label={`${tone} inbox, 4 unread messages`}>
            <EnvelopeIcon />
          </IconButton>
        </Badge>
      ))}
    </div>
  ),
};

export const Dot = {
  args: { variant: 'dot' },
  parameters: { controls: { exclude: ['variant', 'badgeContent', 'max', 'showZero'] } },
  render: (args) => (
    <Badge {...args}>
      <IconButton aria-label="Inbox, unread messages">
        <EnvelopeIcon />
      </IconButton>
    </Badge>
  ),
};
