import React from 'react';
import { fn } from 'storybook/test';
import { paletteTones } from '../../../themes/paletteTones';
import { componentAppearanceVariants } from '../../../types/variants';
import Alert from '../Alert';

export default {
  title: 'Feedback/Alert',
  component: Alert,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'A themed feedback message with severity icons, content, appearances, optional title, action, and dismiss control.',
      },
    },
  },
  args: {
    severity: 'success',
    variant: 'label',
    tone: undefined,
    closeLabel: 'Close',
    children: 'Your changes were saved.',
  },
  argTypes: {
    severity: {
      control: 'select',
      options: ['success', 'info', 'warning', 'error'],
      table: { category: 'Appearance' },
    },
    tone: {
      control: 'select',
      options: ['severity', ...paletteTones],
      mapping: { severity: undefined },
      table: { category: 'Appearance' },
    },
    variant: { control: 'select', options: componentAppearanceVariants, table: { category: 'Appearance' } },
    title: { control: 'text', table: { category: 'Content' } },
    children: { control: 'text', table: { category: 'Content' } },
    icon: { control: false, table: { category: 'Content' } },
    action: { control: false, table: { category: 'Content' } },
    closeLabel: { control: 'text', table: { category: 'Accessibility' } },
    className: { control: 'text', table: { category: 'Layout' } },
    role: { control: 'select', options: ['alert', 'status'], table: { category: 'Accessibility' } },
    onClose: { control: false, table: { category: 'Events' } },
  },
};

export const Playground = {
  parameters: {
    docs: {
      description: {
        story: 'Adjust alert severity, appearance, tone, title, content, and dismiss behavior.',
      },
    },
  },
};

export const Severities = {
  parameters: { controls: { exclude: ['severity'] } },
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

export const Variants = {
  parameters: { controls: { exclude: ['variant'] } },
  render: (args) => (
    <div className="grid gap-3">
      {componentAppearanceVariants.map((variant) => (
        <Alert {...args} key={variant} variant={variant} title={variant}>
          Alert using the {variant} appearance
        </Alert>
      ))}
    </div>
  ),
};

export const Dismissible = {
  args: { title: 'Saved', onClose: fn() },
  render: (args) => <Alert {...args} />,
};
