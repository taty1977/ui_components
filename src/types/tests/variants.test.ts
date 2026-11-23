import { expectTypeOf } from 'vitest';
import { avatarSizes, componentVariantAppearances, paletteTones, resolveVariantTone } from '../../index';
import type {
  AccordionVariant,
  AvatarSize,
  ButtonProps,
  ButtonVariant,
  CarouselProps,
  ComponentSize,
  ComponentVariant,
  ComponentWidth,
  ControlShape,
  InputVariant,
  TableVariant,
} from '../../index';
import type { ButtonVariant as StylesButtonVariant } from '../../components/button/button.styles';

describe('shared component variants', () => {
  test.each([
    ['default', 'default'],
    ['label', 'label'],
    ['outline', 'outline'],
    ['text', 'text'],
    ['primary', 'default'],
    ['secondary', 'default'],
    ['outlined', 'outline'],
    ['filled', 'default'],
    ['standard', 'text'],
  ] as const)('maps %s to the shared %s appearance', (variant, appearance) => {
    expect(componentVariantAppearances[variant]).toBe(appearance);
    for (const tone of paletteTones) {
      expect(resolveVariantTone(variant, tone)).toBe(variant === 'primary' || variant === 'secondary' ? variant : tone);
    }
  });

  test('preserves the supported variants and legacy ButtonVariant exports', () => {
    expectTypeOf<ComponentVariant>().toEqualTypeOf<
      'default' | 'label' | 'outline' | 'text' | 'primary' | 'secondary'
    >();
    expectTypeOf<ButtonVariant>().toEqualTypeOf<ComponentVariant>();
    expectTypeOf<StylesButtonVariant>().toEqualTypeOf<ComponentVariant>();
    expectTypeOf<ButtonProps['variant']>().toEqualTypeOf<ComponentVariant | undefined>();
  });

  test('uses the shared size and width options', () => {
    expectTypeOf<AvatarSize>().toEqualTypeOf<(typeof avatarSizes)[number]>();
    expectTypeOf<ComponentSize>().toEqualTypeOf<'default' | 'sm' | 'md' | 'lg'>();
    expectTypeOf<ComponentWidth>().toEqualTypeOf<'default' | 'auto' | 'sm' | 'md' | 'lg' | 'full'>();
    expectTypeOf<ControlShape>().toEqualTypeOf<'circular' | 'square'>();
    expectTypeOf<ButtonProps['size']>().toEqualTypeOf<ComponentSize | undefined>();
    expectTypeOf<ButtonProps['width']>().toEqualTypeOf<ComponentWidth | undefined>();
  });

  test('supports shared variants while preserving component-specific legacy aliases', () => {
    expectTypeOf<AccordionVariant>().toEqualTypeOf<ComponentVariant | InputVariant>();
    expectTypeOf<CarouselProps['variant']>().toEqualTypeOf<ComponentVariant | undefined>();
    expectTypeOf<TableVariant>().toEqualTypeOf<ComponentVariant | InputVariant>();
  });
});
