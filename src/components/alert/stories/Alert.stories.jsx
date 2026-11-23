import React from 'react';
import { fn } from 'storybook/test';
import { paletteTones } from '../../../themes/paletteTones';
import { componentAppearanceVariants } from '../../../types/variants';
import Alert from '../Alert';

export default {
  title: 'Feedback/Alert',
  component: Alert,
  tags: ['autodocs'],
  args: { severity: 'success', variant: 'label', children: 'Your changes were saved.' },
  argTypes: {
    severity: { control: 'select', options: ['success', 'info', 'warning', 'error'] },
    tone: { control: 'select', options: paletteTones },
    variant: { control: 'select', options: componentAppearanceVariants },
    onClose: { control: false },
    title: { control: 'text', table: { category: 'Content' } },
    icon: { control: false, table: { category: 'Content' } },
    action: { control: false, table: { category: 'Content' } },
    closeLabel: { control: 'text', table: { category: 'Accessibility' } },
  },
};

export const Playground = {};
export const Severities = {
  render: (args) => (
    <div className="grid gap-3">
      {['success', 'info', 'warning', 'error'].map((severity) => (
        <Alert {...args} key={severity} severity={severity}>
          {severity} message
        </Alert>
      ))}
    </div>
  ),
};
export const Dismissible = { args: { title: 'Saved', onClose: fn() } };
