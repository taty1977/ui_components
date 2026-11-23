// Components keep ownership of wiring the handler to the right event target.
export function createHorizontalArrowKeyHandler(
  onNavigate: (direction: -1 | 1) => void,
): (event: KeyboardEvent) => void {
  return (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    onNavigate(event.key === 'ArrowLeft' ? -1 : 1);
  };
}
