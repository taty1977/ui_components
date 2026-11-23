import React from 'react';
import { expect, fireEvent, fn, within } from 'storybook/test';
import { SpeakerWaveIcon, SpeakerXMarkIcon } from '@heroicons/react/24/outline';
import { paletteTones } from '../../../themes/paletteTones';
import { componentVariants } from '../../../types/variants';
import Slider from '../Slider';

const variants = componentVariants;
const sizes = ['sm', 'md', 'lg'];

async function checkSlider({ canvasElement, args }) {
  const canvas = within(canvasElement);
  const slider = canvas.getByRole('slider', { name: args.label });
  await expect(slider).toHaveValue(String(args.defaultValue));
  const next = String(Number(args.defaultValue) + Number(args.step ?? 1));
  await fireEvent.change(slider, { target: { value: next } });
  await expect(slider).toHaveValue(next);
  await expect(args.onChange).toHaveBeenCalled();
}

const renderSlider = ({ showLeftIcon, showRightIcon, ...args }) => (
  <Slider
    {...args}
    iconLeft={showLeftIcon ? <SpeakerXMarkIcon /> : args.iconLeft}
    iconRight={showRightIcon ? <SpeakerWaveIcon /> : args.iconRight}
  />
);

export default {
  title: 'Inputs/Slider',
  component: Slider,
  tags: ['autodocs'],
  render: renderSlider,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'A labeled native range input themed through accent-color, horizontal by default with an opt-in vertical direction. Variants map to palette tone shades the same way Button appearances map to tone styles. Supports flanking icons, tick marks with optional labels, a live value readout, and getAriaValueText for human-friendly announcements.',
      },
    },
  },
  args: {
    label: 'Volume',
    helperText: '',
    min: 0,
    max: 100,
    defaultValue: 40,
    size: 'md',
    variant: 'default',
    tone: 'primary',
    direction: 'horizontal',
    showLeftIcon: false,
    showRightIcon: false,
    disabled: false,
    onChange: fn(),
  },
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'], table: { category: 'Layout' } },
    variant: { control: 'select', options: variants, table: { category: 'Appearance' } },
    tone: { control: 'select', options: paletteTones, table: { category: 'Appearance' } },
    direction: { control: 'inline-radio', options: ['horizontal', 'vertical'], table: { category: 'Layout' } },
    min: { control: 'number', table: { category: 'Content' } },
    max: { control: 'number', table: { category: 'Content' } },
    step: { control: 'number', table: { category: 'Content' } },
    defaultValue: { control: 'number', table: { category: 'Content' } },
    ref: { control: false, table: { disable: true } },
    disabled: { control: 'boolean', table: { category: 'State' } },
    label: { control: 'text', table: { category: 'Content' } },
    helperText: { control: 'text', table: { category: 'Content' } },
    showLeftIcon: {
      control: 'boolean',
      description: 'Shows a mute icon before the track.',
      table: { category: 'Icons' },
    },
    showRightIcon: {
      control: 'boolean',
      description: 'Shows a volume icon after the track.',
      table: { category: 'Icons' },
    },
    iconLeft: { table: { disable: true } },
    iconRight: { table: { disable: true } },
    marks: { control: false, table: { category: 'Content' } },
    showValue: { control: 'boolean', table: { category: 'Content' } },
    getAriaValueText: { control: false, table: { category: 'Accessibility' } },
    className: { control: 'text', table: { category: 'Layout' } },
    inputClassName: { control: 'text', table: { category: 'Layout' } },
    onChange: { control: false, table: { category: 'Events' } },
  },
};

export const Playground = {
  play: checkSlider,
  parameters: {
    docs: { description: { story: 'Arrow keys move the thumb by one step; drag works like any native range input.' } },
  },
};

export const Sizes = {
  render: ({ showLeftIcon: _left, showRightIcon: _right, ...args }) => (
    <div className="flex flex-col gap-4">
      {sizes.map((size) => (
        <Slider key={size} {...args} size={size} label={size} />
      ))}
    </div>
  ),
  parameters: {
    docs: { description: { story: 'The size scale adjusts the track height and label typography together.' } },
  },
};

export const Variants = {
  render: ({ showLeftIcon: _left, showRightIcon: _right, ...args }) => (
    <div className="flex flex-col gap-4">
      {variants.map((variant) => (
        <Slider key={variant} {...args} variant={variant} label={variant} />
      ))}
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Variants map to palette tone shades through accent-color: solid variants use main, label uses opacity-main, outline uses graphic, and text uses the tone text shade.',
      },
    },
  },
};

export const Tones = {
  render: ({ showLeftIcon: _left, showRightIcon: _right, ...args }) => (
    <div className="flex flex-col gap-4">
      {paletteTones.map((tone) => (
        <Slider key={tone} {...args} tone={tone} label={tone} />
      ))}
    </div>
  ),
  parameters: {
    docs: { description: { story: 'All six palette tones applied to the default variant.' } },
  },
};

export const WithIcons = {
  name: 'With Icons',
  args: {
    showLeftIcon: true,
    showRightIcon: true,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const slider = canvas.getByRole('slider', { name: args.label });
    const sliderRect = slider.getBoundingClientRect();
    const horizontal = args.direction === 'horizontal';
    // Decorative icons must stay centered on the track's cross axis.
    for (const icon of canvasElement.querySelectorAll('svg')) {
      const iconRect = icon.getBoundingClientRect();
      const sliderCenter = horizontal
        ? sliderRect.top + sliderRect.height / 2
        : sliderRect.left + sliderRect.width / 2;
      const iconCenter = horizontal ? iconRect.top + iconRect.height / 2 : iconRect.left + iconRect.width / 2;
      await expect(Math.abs(sliderCenter - iconCenter)).toBeLessThanOrEqual(1);
    }
  },
  parameters: {
    docs: {
      description: {
        story: 'Decorative icons flank the track on its main axis and stay centered on the cross axis.',
      },
    },
  },
};

export const Vertical = {
  args: {
    direction: 'vertical',
    showValue: true,
  },
  play: checkSlider,
  parameters: {
    docs: { description: { story: 'Opt into a vertical track with direction="vertical".' } },
  },
};

export const Discrete = {
  name: 'Discrete Marks',
  args: {
    label: 'Quality',
    defaultValue: 50,
    step: 25,
    showValue: true,
    marks: [
      { value: 0, label: 'Low' },
      { value: 25 },
      { value: 50, label: 'Medium' },
      { value: 75 },
      { value: 100, label: 'High' },
    ],
    getAriaValueText: (value) => `${value} percent`,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const slider = canvas.getByRole('slider', { name: 'Quality' });
    for (const mark of ['Low', 'Medium', 'High']) {
      await expect(canvas.getByText(mark)).toBeVisible();
    }
    slider.focus();
    await fireEvent.change(slider, { target: { value: '75' } });
    await expect(slider).toHaveValue('75');
    await expect(slider).toHaveAttribute('aria-valuetext', '75 percent');
    await expect(canvas.getByText('75 percent')).toBeVisible();
  },
  parameters: {
    docs: {
      description: {
        story:
          'Step snapping with tick marks, positioned mark labels, a live readout, and getAriaValueText for human-friendly announcements.',
      },
    },
  },
};

export const HelperText = {
  name: 'Helper Text',
  args: {
    helperText: 'Playback volume for previews',
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('slider', { name: args.label })).toHaveAccessibleDescription(args.helperText);
  },
  parameters: {
    docs: { description: { story: 'Helper text renders below the control and is announced via aria-describedby.' } },
  },
};
