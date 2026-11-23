// Components keep ownership of what counts as "inside" via getRoot.
export function createOutsidePointerDownHandler(
  getRoot: () => Element | null,
  onOutside: () => void,
): (event: PointerEvent) => void {
  return (event) => {
    if (!getRoot()?.contains(event.target as Node)) onOutside();
  };
}
