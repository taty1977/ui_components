import React from 'react';
import { fn } from 'storybook/test';
import { ArrowRightIcon, PencilIcon, PlusIcon } from '@heroicons/react/24/solid';
import { paletteTones } from '../../../themes/paletteTones';
import { componentAppearanceVariants } from '../../../types/variants';
import Button from '../../button/Button';
import ButtonGroup from '../ButtonGroup';

const variants = componentAppearanceVariants;
const groupControlKeys = [
  'buttonVariant',
  'buttonTone',
  'buttonSize',
  'buttonShape',
  'buttonDisabled',
  'buttonLabels',
  'showIcons',
];
const getGroupArgs = (args) =>
  Object.fromEntries(Object.entries(args).filter(([key]) => !groupControlKeys.includes(key)));

const renderIconButtons = (args, overrides = {}) => {
  const {
    buttonVariant = 'outline',
    buttonTone = 'primary',
    buttonSize = 'md',
    buttonShape = 'rectangle',
    buttonDisabled = false,
    buttonLabels = ['Add', 'Edit', 'Continue'],
    showIcons = true,
  } = args;
  const {
    variant = buttonVariant,
    tone = buttonTone,
    size = buttonSize,
    shape = buttonShape,
    disabled = buttonDisabled,
    ariaLabel = args['aria-label'],
  } = overrides;
  const icons = showIcons
    ? [
        <PlusIcon className="size-4" aria-hidden="true" />,
        <PencilIcon className="size-4" aria-hidden="true" />,
        <ArrowRightIcon className="size-4" aria-hidden="true" />,
      ]
    : [];

  return (
    <ButtonGroup {...getGroupArgs(args)} aria-label={ariaLabel}>
      <Button
        variant={variant}
        tone={tone}
        size={size}
        shape={shape}
        disabled={disabled}
        iconLeft={icons[0]}
      >
        {buttonLabels[0]}
      </Button>
      <Button
        variant={variant}
        tone={tone}
        size={size}
        shape={shape}
        disabled={disabled}
        iconLeft={icons[1]}
      >
        {buttonLabels[1]}
      </Button>
      <Button
        variant={variant}
        tone={tone}
        size={size}
        shape={shape}
        disabled={disabled}
        iconRight={icons[2]}
      >
        {buttonLabels[2]}
      </Button>
    </ButtonGroup>
  );
};

export default {
  title: 'Inputs/Button Group',
  component: ButtonGroup,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Groups related buttons with shared rounded corners. Set orientation on the group; each child button controls its own variant, tone, size, and shape.',
      },
    },
  },
  args: {
    'aria-label': 'Actions',
    onClick: fn(),
    buttonVariant: 'outline',
    buttonTone: 'primary',
    buttonSize: 'md',
    buttonShape: 'rectangle',
    buttonDisabled: false,
    buttonLabels: ['Add', 'Edit', 'Continue'],
    showIcons: true,
  },
  argTypes: {
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
      table: { category: 'Layout' },
    },
    'aria-label': { control: 'text', table: { category: 'Accessibility' } },
    className: { control: 'text', table: { category: 'Layout' } },
    onClick: {
      control: false,
      description: 'Called when an enabled child button is activated.',
      table: { category: 'Events' },
    },
    buttonVariant: {
      control: 'select',
      options: variants,
      description: 'Story control: appearance applied to each child Button.',
      table: { category: 'Child Button Controls' },
    },
    buttonTone: {
      control: 'select',
      options: paletteTones,
      description: 'Story control: tone applied to each child Button.',
      table: { category: 'Child Button Controls' },
    },
    buttonSize: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Story control: size applied to each child Button.',
      table: { category: 'Child Button Controls' },
    },
    buttonShape: {
      control: 'select',
      options: ['rectangle', 'pill'],
      description: 'Story control: shape applied to each child Button.',
      table: { category: 'Child Button Controls' },
    },
    buttonDisabled: {
      control: 'boolean',
      description: 'Story control: disables every child Button.',
      table: { category: 'Child Button Controls' },
    },
    buttonLabels: {
      control: 'object',
      description: 'Story control: labels for the three child Buttons, in order.',
      table: { category: 'Child Button Controls' },
    },
    showIcons: {
      control: 'boolean',
      description: 'Story control: shows or hides the child Button icons.',
      table: { category: 'Child Button Controls' },
    },
    children: {
      control: false,
      description:
        'Provide Button components; use the story-only child controls to apply common button settings to the examples.',
      table: { category: 'Content' },
    },
  },
};

export const Playground = {
  render: (args) => renderIconButtons(args),
};

export const Variants = {
  render: (args) => (
    <div className="grid gap-4">
      {variants.map((variant) => (
        <section key={variant} className="grid justify-items-start gap-2">
          <h2 className="text-14 font-semibold capitalize text-text-primary">{variant}</h2>
          {renderIconButtons(args, { variant, ariaLabel: `${variant} actions` })}
        </section>
      ))}
    </div>
  ),
};

export const Tones = {
  render: (args) => (
    <div className="grid gap-4 sm:grid-cols-2">
      {paletteTones.map((tone) => (
        <section key={tone} className="grid justify-items-start gap-2">
          <h2 className="text-14 font-semibold capitalize text-text-primary">{tone}</h2>
          {renderIconButtons(args, { variant: 'outline', tone, ariaLabel: `${tone} actions` })}
        </section>
      ))}
    </div>
  ),
};

export const WithIcons = {
  render: (args) => (
    <div className="grid gap-4">
      {variants.map((variant) => (
        <section key={variant} className="grid justify-items-start gap-2">
          <h2 className="text-14 font-semibold capitalize text-text-primary">{variant}</h2>
          {renderIconButtons(args, { variant, tone: 'primary', ariaLabel: `${variant} icon actions` })}
        </section>
      ))}
    </div>
  ),
};

export const Sizes = {
  render: (args) => (
    <div className="grid gap-4">
      {['sm', 'md', 'lg'].map((size) => (
        <section key={size} className="grid justify-items-start gap-2">
          <h2 className="text-14 font-semibold uppercase text-text-primary">{size}</h2>
          {renderIconButtons(args, { variant: 'outline', size, ariaLabel: `${size} actions` })}
        </section>
      ))}
    </div>
  ),
};

export const Shapes = {
  render: (args) => (
    <div className="grid gap-4">
      {['rectangle', 'pill'].map((shape) => (
        <section key={shape} className="grid justify-items-start gap-2">
          <h2 className="text-14 font-semibold capitalize text-text-primary">{shape}</h2>
          {renderIconButtons(args, { variant: 'outline', shape, ariaLabel: `${shape} actions` })}
        </section>
      ))}
    </div>
  ),
};

export const States = {
  parameters: {
    controls: {
      exclude: [
        'buttonVariant',
        'buttonTone',
        'buttonSize',
        'buttonShape',
        'buttonDisabled',
        'buttonLabels',
        'showIcons',
      ],
    },
  },
  render: (args) => (
    <div className="grid gap-4">
      <section className="grid justify-items-start gap-2">
        <h2 className="text-14 font-semibold text-text-primary">Enabled</h2>
        <ButtonGroup {...getGroupArgs(args)} aria-label="Enabled actions">
          <Button variant="outline">Add</Button>
          <Button variant="outline">Edit</Button>
          <Button variant="outline">Continue</Button>
        </ButtonGroup>
      </section>
      <section className="grid justify-items-start gap-2">
        <h2 className="text-14 font-semibold text-text-primary">One disabled action</h2>
        <ButtonGroup {...getGroupArgs(args)} aria-label="Actions with one disabled">
          <Button variant="outline">Add</Button>
          <Button variant="outline" disabled>
            Edit
          </Button>
          <Button variant="outline">Continue</Button>
        </ButtonGroup>
      </section>
      <section className="grid justify-items-start gap-2">
        <h2 className="text-14 font-semibold text-text-primary">All disabled</h2>
        <ButtonGroup {...getGroupArgs(args)} aria-label="Disabled actions">
          <Button variant="outline" disabled>
            Add
          </Button>
          <Button variant="outline" disabled>
            Edit
          </Button>
          <Button variant="outline" disabled>
            Continue
          </Button>
        </ButtonGroup>
      </section>
    </div>
  ),
};

export const FullWidth = {
  render: (args) => (
    <div className="w-full max-w-xl">
      {renderIconButtons({ ...args, className: 'w-full [&>button]:flex-1' })}
    </div>
  ),
};

export const ColorTreatment = {
  name: 'Tone and Variant Comparison',
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story: 'Compare filled, outline, text, and semantic tinted button groups across the palette tones.',
      },
    },
  },
  render: (args) => (
    <div className="grid gap-4 [&_button]:transition-none">
      {paletteTones.map((tone) => (
        <section key={tone} className="grid gap-2">
          <h2 className="text-14 font-semibold capitalize text-text-primary">{tone}</h2>
          <div className="flex flex-wrap gap-3">
            {variants
              .filter((variant) => variant !== 'label' || ['error', 'warning', 'info', 'success'].includes(tone))
              .map((variant) => (
                <React.Fragment key={variant}>
                  {renderIconButtons(args, { variant, tone, ariaLabel: `${tone} ${variant} actions` })}
                </React.Fragment>
              ))}
          </div>
        </section>
      ))}
    </div>
  ),
};

export const Vertical = { ...Playground, args: { orientation: 'vertical' } };
