import React from 'react';
import { fn } from 'storybook/test';
import { CheckCircleIcon, UserIcon } from '@heroicons/react/24/solid';
import { paletteTones } from '../../../themes/paletteTones';
import Input from '../../input/Input';
import Stepper from '../Stepper';

const demoSteps = [
  { title: 'Account', description: 'Credentials and profile' },
  { title: 'Email', description: 'Where should we write back?', content: <Input label="Email" type="email" size="small" /> },
  { title: 'Done', description: 'Review and finish' },
];

export default {
  title: 'Navigation/Stepper',
  component: Stepper,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'A vertical stepper for ordered workflows. Completed steps keep their number by default; custom completed icons are also supported. It supports controlled or uncontrolled active steps, descriptions, active content, custom step icons, and palette tones.',
      },
    },
  },
  args: {
    steps: demoSteps,
    defaultStep: 1,
    tone: 'primary',
    onStepPress: fn(),
  },
  argTypes: {
    steps: {
      control: 'object',
      description: 'Step definitions with title, optional description, icon, and active content.',
      table: { category: 'Content' },
    },
    activeStep: { control: 'number', table: { category: 'State' } },
    defaultStep: { control: 'number', table: { category: 'State' } },
    tone: { control: 'select', options: paletteTones, table: { category: 'Appearance' } },
    className: { control: 'text', table: { category: 'Layout' } },
    'aria-label': {
      control: 'text',
      description: 'Accessible name for the ordered step list.',
      table: { category: 'Accessibility' },
    },
    onStepPress: { control: false, table: { category: 'Events' } },
    completedIcon: { control: false, table: { category: 'Icons' } },
    getStepLabel: { control: false, table: { category: 'Accessibility' } },
  },
};

export const Playground = {
  parameters: {
    docs: { description: { story: 'Adjust the active step, tone, and step definitions.' } },
  },
};

export const Controlled = {
  args: { activeStep: 1 },
  parameters: { controls: { exclude: ['defaultStep', 'activeStep'] } },
  render: (args) => <Stepper {...args} />,
};

export const Tones = {
  parameters: { controls: { exclude: ['tone'] } },
  render: (args) => (
    <div className="grid gap-6">
      {paletteTones.map((tone) => (
        <Stepper key={tone} {...args} tone={tone} />
      ))}
    </div>
  ),
};

export const CustomIcons = {
  render: (args) => (
    <Stepper
      {...args}
      completedIcon={<CheckCircleIcon aria-hidden="true" className="size-5" />}
      steps={[
        { title: 'Account', icon: <UserIcon aria-hidden="true" className="size-4" /> },
        { title: 'Email', icon: <span className="text-13 font-semibold">@</span> },
        { title: 'Done' },
      ]}
    />
  ),
};
