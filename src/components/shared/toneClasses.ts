import { mapPaletteTones } from '../../themes/paletteTones';
import type { ComponentTone } from '../../types/variants';

export const toneClasses: Record<ComponentTone, { default: string; label: string; outline: string; text: string }> =
  mapPaletteTones((styles) => ({
    default: `${styles.default} ${styles.defaultText} ${styles.defaultState}`,
    label: `${styles.label} ${styles.text} ${styles.labelState}`,
    outline: `border ${styles.mainBorder} bg-transparent ${styles.outlineText} ${styles.subtleState}`,
    text: `bg-transparent ${styles.buttonText} ${styles.subtleState}`,
  }));
