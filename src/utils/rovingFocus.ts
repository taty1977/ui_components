import type { KeyboardEvent } from 'react';

// Components keep ownership of querying their focusable items.
export function createRovingFocusKeyDownHandler<Element extends HTMLElement>(
  getItems: () => HTMLElement[],
): (event: KeyboardEvent<Element>) => void {
  return (event) => {
    const items = getItems();
    if (items.length === 0) return;
    const currentIndex = items.indexOf(document.activeElement as HTMLElement);
    let nextIndex: number | undefined;
    if (event.key === 'ArrowDown') nextIndex = (currentIndex + 1) % items.length;
    else if (event.key === 'ArrowUp') nextIndex = (currentIndex - 1 + items.length) % items.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = items.length - 1;
    if (nextIndex !== undefined) {
      event.preventDefault();
      items[nextIndex]?.focus();
    }
  };
}
