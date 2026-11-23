import { cn } from '../../../utils/cn';
import Paragraph from '../../paragraph/Paragraph';
import { errorClasses } from './field.styles';

interface FieldMessageContext {
  fieldId: string;
  error?: string;
  helperText?: string;
  describedBy?: string;
}

// Keeps the message element id and the control's aria-describedby in sync.
export function resolveFieldMessage({ fieldId, error, helperText, describedBy }: FieldMessageContext): {
  messageId: string;
  describedBy: string | undefined;
} {
  const message = error ?? helperText;
  const messageId = `${fieldId}-${error ? 'error' : 'helper'}`;
  return {
    messageId,
    describedBy: [describedBy, message && messageId].filter(Boolean).join(' ') || undefined,
  };
}

interface FieldMessageProps {
  id: string;
  error?: string;
  helperText?: string;
}

export function FieldMessage({ id, error, helperText }: FieldMessageProps) {
  const message = error ?? helperText;
  if (!message) return null;
  return (
    <Paragraph
      variant="body2"
      tone={error ? 'error' : 'muted'}
      id={id}
      role={error ? 'alert' : undefined}
      aria-live="polite"
      className={cn('leading-[inherit]', error ? errorClasses : 'mt-1')}
    >
      {message}
    </Paragraph>
  );
}
