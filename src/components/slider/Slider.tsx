import { useId, useState, type InputHTMLAttributes, type ReactNode, type Ref } from 'react';
import { cn } from '../../utils/cn';
import { toneVar, type PaletteShade } from '../../themes/paletteTones';
import {
  componentVariantAppearances,
  resolveVariantTone,
  type ComponentAppearance,
  type ComponentSize,
  type ComponentTone,
  type ComponentVariant,
} from '../../types/variants';
import { FieldMessage, resolveFieldMessage } from '../shared/fields/FieldMessage';
import { selectionLabelSizeClasses } from '../shared/selection/SelectionControl';

export type SliderVariant = ComponentVariant;
export type SliderTone = ComponentTone;
export type SliderSize = ComponentSize;
export type SliderDirection = 'horizontal' | 'vertical';

export interface SliderMark {
  value: number;
  label?: ReactNode;
}

export interface SliderProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  ref?: Ref<HTMLInputElement>;
  label?: ReactNode;
  helperText?: string;
  size?: SliderSize;
  variant?: SliderVariant;
  tone?: SliderTone;
  /** Track orientation; horizontal by default. */
  direction?: SliderDirection;
  inputClassName?: string;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  /** Tick marks: true derives one per step; an array positions custom marks with optional labels. */
  marks?: boolean | SliderMark[];
  /** Shows the current value beside the label. */
  showValue?: boolean;
  /** Maps the value to a human-friendly string for the readout and aria-valuetext. */
  getAriaValueText?: (value: number) => string;
}

// Native ranges are themed through accent-color; appearances map to tone shades.
const appearanceShades: Record<ComponentAppearance, PaletteShade> = {
  default: 'main',
  label: 'opacity-main',
  outline: 'graphic',
  text: 'text',
};
const controlSizeClasses: Record<ComponentSize, string> = {
  default: 'h-5',
  sm: 'h-4',
  md: 'h-5',
  lg: 'h-6',
};
const verticalControlSizeClasses: Record<ComponentSize, string> = {
  default: 'w-5 h-48',
  sm: 'w-4 h-40',
  md: 'w-5 h-48',
  lg: 'w-6 h-56',
};

const iconClasses = 'inline-flex size-5 shrink-0 items-center justify-center text-text-secondary [&_svg]:size-5';

export default function Slider({
  label,
  helperText,
  className,
  inputClassName,
  size = 'md',
  variant = 'default',
  tone = 'primary',
  direction = 'horizontal',
  iconLeft,
  iconRight,
  marks,
  showValue = false,
  getAriaValueText,
  disabled,
  id,
  style,
  min = 0,
  max = 100,
  step = 1,
  value,
  defaultValue,
  onChange,
  ...props
}: SliderProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const accent = resolveVariantTone(variant, tone);
  const appearance = componentVariantAppearances[variant];
  const minValue = Number(min);
  const maxValue = Number(max);
  const [localValue, setLocalValue] = useState(defaultValue ?? '');
  const rawValue = value ?? localValue;
  // Native ranges default to the midpoint when no value is provided.
  const numericValue =
    rawValue === '' || rawValue == null ? minValue + (maxValue - minValue) / 2 : Number(rawValue);
  const valueText = getAriaValueText?.(numericValue);
  const { messageId, describedBy } = resolveFieldMessage({
    fieldId: inputId,
    helperText,
    describedBy: props['aria-describedby'],
  });

  let markList: SliderMark[] | undefined;
  if (Array.isArray(marks)) {
    markList = marks;
  } else if (marks === true && Number(step) > 0) {
    markList = [];
    for (let markValue = minValue; markValue <= maxValue; markValue += Number(step)) {
      markList.push({ value: markValue });
    }
  }
  const labeledMarks = markList?.filter((mark) => mark.label != null) ?? [];
  const toPercent = (markValue: number) =>
    maxValue > minValue ? ((markValue - minValue) / (maxValue - minValue)) * 100 : 0;
  const isVertical = direction === 'vertical';

  const control = (
    <label
      htmlFor={inputId}
      className={cn(
        'inline-flex flex-col gap-2 font-sans text-text-primary',
        isVertical ? 'items-start' : 'w-full max-w-sm',
        selectionLabelSizeClasses[size],
        disabled ? 'cursor-not-allowed opacity-45' : 'cursor-pointer',
        className,
      )}
      data-size={size}
      data-variant={variant}
      data-tone={accent}
      data-direction={direction}
    >
      {(label != null || showValue) && (
        // Horizontal padding mirrors the size-5 icons plus gap-2 so the row tracks the slide edges.
        <span
          className={cn(
            'flex items-center gap-2',
            isVertical ? 'flex-col items-start gap-0.5' : 'justify-between',
            !isVertical && iconLeft && 'pl-7',
            !isVertical && iconRight && 'pr-7',
          )}
        >
          <span>{label}</span>
          {showValue && (
            // The slider role already announces its value, so the readout stays decorative.
            <span aria-hidden="true" className="tabular-nums text-text-secondary">
              {valueText ?? numericValue}
            </span>
          )}
        </span>
      )}
      <span
        className={cn(
          'flex items-center gap-2',
          isVertical ? 'flex-col' : 'w-full',
          labeledMarks.length > 0 && (isVertical ? 'mr-10' : 'mb-4'),
        )}
      >
        {iconLeft && (
          <span aria-hidden="true" className={iconClasses}>
            {iconLeft}
          </span>
        )}
        <span className={cn('relative flex items-center', isVertical ? 'justify-center' : 'w-full min-w-0 flex-1')}>
          <input
            {...props}
            id={inputId}
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            defaultValue={defaultValue}
            disabled={disabled}
            aria-orientation={isVertical ? 'vertical' : undefined}
            aria-describedby={describedBy}
            aria-valuetext={valueText ?? props['aria-valuetext']}
            onChange={(event) => {
              setLocalValue(event.target.value);
              onChange?.(event);
            }}
            style={{ accentColor: toneVar(accent, appearanceShades[appearance]), ...style }}
            className={cn(
              'cursor-[inherit] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current',
              // Modern engines lay out vertical ranges via writing-mode; rtl keeps the max at the top.
              isVertical
                ? cn('[direction:rtl] [writing-mode:vertical-lr]', verticalControlSizeClasses[size])
                : cn('w-full', controlSizeClasses[size]),
              inputClassName,
            )}
          />
          {/* Custom ticks keep the native track centered; a datalist would shift it sideways. */}
          {markList?.map((mark) => (
            <span
              key={mark.value}
              aria-hidden="true"
              data-mark=""
              className={cn(
                'pointer-events-none absolute size-1 rounded-full bg-text-secondary',
                isVertical ? 'left-1/2 -translate-x-1/2 -translate-y-1/2' : 'top-1/2 -translate-x-1/2 -translate-y-1/2',
              )}
              style={
                isVertical ? { top: `${100 - toPercent(mark.value)}%` } : { left: `${toPercent(mark.value)}%` }
              }
            />
          ))}
          {labeledMarks.length > 0 && (
            // Out-of-flow labels keep the icons centered on the track; the row margin reserves their space.
            <span
              aria-hidden="true"
              className={cn(
                'text-12 text-text-secondary',
                isVertical ? 'absolute left-full top-0 ml-2 block h-full' : 'absolute inset-x-0 top-full block h-4',
              )}
            >
              {labeledMarks.map((mark) => (
                <span
                  key={mark.value}
                  className={cn(
                    'absolute whitespace-nowrap',
                    isVertical ? 'left-0 -translate-y-1/2' : 'top-0 -translate-x-1/2',
                  )}
                  style={
                    isVertical
                      ? { top: `${100 - toPercent(mark.value)}%` }
                      : { left: `${toPercent(mark.value)}%` }
                  }
                >
                  {mark.label}
                </span>
              ))}
            </span>
          )}
        </span>
        {iconRight && (
          <span aria-hidden="true" className={iconClasses}>
            {iconRight}
          </span>
        )}
      </span>
    </label>
  );
  if (!helperText) return control;
  // FieldMessage renders a paragraph, which cannot nest inside the label.
  return (
    <div className={cn('inline-flex flex-col', isVertical ? 'items-start' : 'w-full max-w-sm')}>
      {control}
      <FieldMessage id={messageId} helperText={helperText} />
    </div>
  );
}
