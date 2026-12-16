import React from 'react';
import { fn } from 'storybook/test';
import { paletteTones } from '../../../themes/paletteTones';
import Avatar from '../../avatar/Avatar';
import { List, ListItem, ListItemButton, ListItemText } from '../List';

export default {
  title: 'Data Display/List',
  component: List,
  tags: ['autodocs'],
  args: { dense: false },
  argTypes: {
    dense: {
      control: 'boolean',
      description: 'Reduces list item spacing.',
      table: { category: 'Layout' },
    },
    className: { control: 'text', table: { category: 'Layout' } },
  },
};

export const Playground = {
  render: (args) => (
    <List {...args} aria-label="Contacts" className="w-72">
      <ListItem divider>
        <Avatar name="Ana Gomez" size="sm" />
        <ListItemText primary="Ana Gomez" secondary="Online" />
      </ListItem>
      <ListItem>
        <Avatar name="Ben Lee" size="sm" />
        <ListItemText primary="Ben Lee" secondary="Offline" />
      </ListItem>
    </List>
  ),
};
export const Actions = {
  render: (args) => (
    <List {...args} aria-label="Folders" className="w-72">
      {paletteTones.map((tone) => (
        <ListItem key={tone} disableGutters>
          <ListItemButton tone={tone} selected onClick={fn()}>
            <ListItemText primary={`${tone} folder`} />
          </ListItemButton>
        </ListItem>
      ))}
    </List>
  ),
};
