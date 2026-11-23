import type { PaletteTone } from '../themes/paletteTones';

export type ComponentTone = PaletteTone;

export const componentAppearanceVariants = ['default', 'label', 'outline', 'text'] as const;
export type ComponentAppearance = (typeof componentAppearanceVariants)[number];
export const componentVariants = [...componentAppearanceVariants, 'primary', 'secondary'] as const;
export type ComponentVariant = (typeof componentVariants)[number];

export const componentSizes = ['default', 'sm', 'md', 'lg'] as const;
export type ComponentSize = (typeof componentSizes)[number];
export const avatarSizes = ['sm', 'md', 'lg', 'xl', 'xxl'] as const;
export type AvatarSize = (typeof avatarSizes)[number];
export const componentWidths = ['default', 'auto', 'sm', 'md', 'lg', 'full'] as const;
export type ComponentWidth = (typeof componentWidths)[number];
export type ComponentShape = 'rectangle' | 'pill';

export const controlShapes = ['circular', 'square'] as const;
export type ControlShape = (typeof controlShapes)[number];

// Legacy names resolve to canonical appearances.
export const componentVariantAppearances = {
  default: 'default',
  label: 'label',
  outline: 'outline',
  text: 'text',
  primary: 'default',
  secondary: 'default',
  outlined: 'outline',
  filled: 'default',
  standard: 'text',
} as const satisfies Record<ComponentVariant | 'outlined' | 'filled' | 'standard', ComponentAppearance>;

// Primary/secondary variants override the tone; appearance variants preserve it.
export function resolveVariantTone(
  variant: keyof typeof componentVariantAppearances,
  tone: ComponentTone,
): ComponentTone {
  return variant === 'primary' || variant === 'secondary' ? variant : tone;
}
