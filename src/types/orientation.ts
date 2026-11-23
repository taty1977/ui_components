import type { HTMLAttributes } from 'react';

export type Orientation = 'horizontal' | 'vertical';

export interface OrientableProps<T extends HTMLElement = HTMLDivElement> extends HTMLAttributes<T> {
  orientation?: Orientation;
}
