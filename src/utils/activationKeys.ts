interface ActivationKeyEvent {
  key: string;
  preventDefault: () => void;
}

// Enter and Space activate button-like targets; preventDefault keeps Space from scrolling.
export function createActivationKeyHandler<Event extends ActivationKeyEvent>(
  onActivate: (event: Event) => void,
): (event: Event) => void {
  return (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    onActivate(event);
  };
}
