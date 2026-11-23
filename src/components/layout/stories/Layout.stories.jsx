import React from 'react';
import { Container, Stack } from '../Layout';
import Paper from '../../paper/Paper';

export default {
  title: 'Layout/Container and Stack',
  component: Stack,
  tags: ['autodocs'],
  argTypes: {
    direction: { control: 'select', options: ['row', 'column'], table: { category: 'Layout' } },
    spacing: { control: 'text', table: { category: 'Layout' } },
  },
};
export const Playground = {
  render: (args) => (
    <Container maxWidth="sm">
      <Stack {...args}>
        {['One', 'Two', 'Three'].map((item) => (
          <Paper key={item} className="p-4">
            {item}
          </Paper>
        ))}
      </Stack>
    </Container>
  ),
};
export const Row = { ...Playground, args: { direction: 'row', spacing: 16 } };
