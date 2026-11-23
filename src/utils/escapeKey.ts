// Works with both native document listeners and React synthetic events.
export function createEscapeKeyHandler(onEscape: () => void): (event: { key: string }) => void {
  return (event) => {
    if (event.key === 'Escape') onEscape();
  };
}
