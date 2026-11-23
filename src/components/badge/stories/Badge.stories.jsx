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
    docs: {
      description: {
        component:
          "Badge content is visual-only and hidden from assistive technologies. Include the count or status in an interactive child's accessible name, as shown in the Playground.",
      },
    },
  },
  args: { badgeContent: 4, tone: 'primary', variant: 'standard', overlap: 'circular' },
  argTypes: {
    tone: { control: 'select', options: paletteTones },
    variant: { control: 'select', options: ['standard', 'dot'] },
    max: { control: 'number', table: { category: 'Behavior' } },
    showZero: { control: 'boolean', table: { category: 'Behavior' } },
    invisible: { control: 'boolean', table: { category: 'Behavior' } },
    anchorOrigin: { control: 'object', table: { category: 'Layout' } },
    overlap: { control: 'select', options: ['rectangular', 'circular'], table: { category: 'Layout' } },
    children: { control: false },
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

export const Playground = {};
export const Tones = {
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
export const Dot = { args: { variant: 'dot' } };
