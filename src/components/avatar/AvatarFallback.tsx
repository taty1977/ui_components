interface AvatarFallbackProps {
  name: string;
  sizePx: number;
}

export default function AvatarFallback({ name, sizePx }: AvatarFallbackProps) {
  const words = name.trim().split(/\s+/u).filter(Boolean);
  const initials =
    words.length > 1
      ? `${getInitial(words[0])}${getInitial(words[words.length - 1])}`
      : getInitial(words[0]);

  return (
    <span
      aria-hidden="true"
      className="flex size-full items-center justify-center rounded-full bg-action-selected font-bold text-palette-primary-main"
      style={{ fontSize: Math.round(sizePx * 0.4) }}
    >
      {initials}
    </span>
  );
}

function getInitial(word?: string) {
  return Array.from(word ?? '')[0]?.toLocaleUpperCase() ?? '';
}
