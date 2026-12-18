const toneNames = ['primary', 'secondary', 'error', 'warning', 'info', 'success'];
const solidToneNames = new Set(['primary', 'secondary', 'error']);
const tintShadeNames = ['opacity-light', 'opacity-main', 'opacity-lighter'];
const textContrastMinimum = 4.6; // Small rounding headroom above WCAG AA's 4.5:1.
const graphicContrastMinimum = 3.1; // Small rounding headroom above WCAG's 3:1.

const themeKey = (mode) => mode.toLowerCase().replace(/[^a-z0-9]+/g, '-');

const tokenValues = (tokens) =>
  Object.fromEntries(
    Object.entries(tokens)
      .filter(([name]) => name !== '$type')
      .map(([name, token]) => [name, token.$value]),
  );

const resolveTokenReference = (figmaTokens, value) => {
  const reference = value.match(/^\{(.+)\}$/);
  if (!reference) return value;

  const target = reference[1].split('.').reduce((current, key) => {
    if (!current || typeof current !== 'object' || !(key in current)) {
      throw new Error(`Unknown Figma token reference: ${value}`);
    }
    return current[key];
  }, figmaTokens);

  if (!target || typeof target !== 'object' || typeof target.$value !== 'string') {
    throw new Error(`Invalid Figma token reference: ${value}`);
  }

  return resolveTokenReference(figmaTokens, target.$value);
};

const toVars = (map, prefix) =>
  Object.fromEntries(Object.entries(map).map(([name, value]) => [`--${prefix}-${name}`, value]));

const unionVarRefs = (figmaTokens, pick, prefix) => {
  const names = [
    ...new Set(Object.values(figmaTokens.Primitives).flatMap((primitives) => Object.keys(pick(primitives)))),
  ];
  return Object.fromEntries(names.map((name) => [name, `var(--${prefix}-${name})`]));
};

const colorScale = (tokens, prefix) =>
  Object.fromEntries(
    Object.entries(tokenValues(tokens)).map(([name, value]) => [name.replace(`${prefix}-`, ''), value]),
  );
const colorPalette = (figmaTokens, tokens) =>
  Object.fromEntries(
    Object.entries(tokenValues(tokens)).map(([name, value]) => [name, resolveTokenReference(figmaTokens, value)]),
  );

const colorChannels = (value) => {
  const match = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(value);
  if (!match) throw new Error(`Unsupported color token: ${value}`);
  return {
    rgb: match[1].match(/../g).map((channel) => Number.parseInt(channel, 16)),
    alpha: match[2] ? Number.parseInt(match[2], 16) / 255 : 1,
  };
};

const compositeColor = (foreground, background) => {
  const fg = colorChannels(foreground);
  const bg = colorChannels(background);
  return `#${fg.rgb
    .map((channel, index) =>
      Math.round(channel * fg.alpha + bg.rgb[index] * (1 - fg.alpha))
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`;
};

const linearChannel = (value) => {
  const channel = value / 255;
  return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
};

const luminance = (rgb) =>
  0.2126 * linearChannel(rgb[0]) + 0.7152 * linearChannel(rgb[1]) + 0.0722 * linearChannel(rgb[2]);

const contrastRatio = (foreground, background) => {
  const first = luminance(foreground);
  const second = luminance(background);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
};

const mixColor = (foreground, target, amount) =>
  foreground.map((channel, index) => Math.round(channel + (target[index] - channel) * amount));

const hexColor = (rgb) =>
  `#${rgb.map((channel) => channel.toString(16).padStart(2, '0')).join('')}`;

const accessibleColor = (base, backgrounds, minimum, black, white) => {
  const original = colorChannels(base).rgb;
  const backgroundRgb = backgrounds.map((background) => colorChannels(background).rgb);
  const targets = [colorChannels(black).rgb, colorChannels(white).rgb];

  // Keep the first black/white mixture nearest the original.
  for (let step = 0; step <= 255; step++) {
    for (const target of targets) {
      const candidate = mixColor(original, target, step / 255);
      if (backgroundRgb.every((background) => contrastRatio(candidate, background) >= minimum)) {
        return hexColor(candidate);
      }
    }
  }

  throw new Error(`Unable to derive a ${minimum}:1 accessible color from ${base}.`);
};

const themeColors = (figmaTokens, mode) => {
  const variables = figmaTokens.Variables[mode];
  const theme = tokenValues(variables.Theme);
  const misc = tokenValues(variables.Misc);
  const palette = colorPalette(figmaTokens, variables['Color-Palette']);
  const surfaces = [misc.paper, misc['body-bg']];
  const hoverSurfaces = surfaces.map((surface) => compositeColor(theme['action-hover'], surface));
  const textSurfaces = [...surfaces, ...hoverSurfaces];
  const semanticText = {
    primary: accessibleColor(
      theme['text-primary'],
      textSurfaces,
      textContrastMinimum,
      misc['bg-black'],
      misc['bg-white'],
    ),
    secondary: accessibleColor(
      theme['text-secondary'],
      textSurfaces,
      textContrastMinimum,
      misc['bg-black'],
      misc['bg-white'],
    ),
    muted: accessibleColor(
      theme['text-subtitle'],
      textSurfaces,
      textContrastMinimum,
      misc['bg-black'],
      misc['bg-white'],
    ),
  };
  for (const tone of toneNames) {
    const main = palette[`${tone}-main`];
    const dark = palette[`${tone}-dark`];
    const toneTextSurfaces = [
      ...surfaces,
      ...tintShadeNames.flatMap((shade) =>
        surfaces.map((surface) => compositeColor(palette[`${tone}-${shade}`], surface)),
      ),
      ...hoverSurfaces,
    ];

    palette[`${tone}-contrast`] = accessibleColor(
      main,
      [main],
      textContrastMinimum,
      misc['bg-black'],
      misc['bg-white'],
    );
    palette[`${tone}-dark-contrast`] = accessibleColor(
      dark,
      [dark],
      textContrastMinimum,
      misc['bg-black'],
      misc['bg-white'],
    );
    palette[`${tone}-graphic`] = accessibleColor(
      main,
      toneTextSurfaces,
      graphicContrastMinimum,
      misc['bg-black'],
      misc['bg-white'],
    );
    palette[`${tone}-surface`] = compositeColor(palette[`${tone}-opacity-light`], misc.paper);
    palette[`${tone}-text`] = accessibleColor(
      main,
      toneTextSurfaces,
      textContrastMinimum,
      misc['bg-black'],
      misc['bg-white'],
    );
    palette[`${tone}-outline-text`] = palette[`${tone}-text`];
    palette[`${tone}-button-text`] = palette[`${tone}-text`];

    if (solidToneNames.has(tone)) {
      palette[`${tone}-solid-contrast`] = misc['bg-white'];
      palette[`${tone}-solid-dark-contrast`] = misc['bg-white'];
    }
  }
  const primitives = figmaTokens.Primitives[mode];

  return {
    background: {
      canvas: misc['body-bg'],
      surface: misc.paper,
    },
    misc: {
      'bg-white': misc['bg-white'],
      'bg-black': misc['bg-black'],
      'grey-light': misc['grey-light'],
      'chat-bg': misc['chat-bg'],
      'track-bg': misc['track-bg'],
      'table-header': misc['table-header'],
      'avatar-bg': misc['avatar-bg'],
      snackbar: misc.snackbar,
      'bg-facebook': misc['bg-facebook'],
      'bg-twitter': misc['bg-twitter'],
      'bg-linkedin': misc['bg-linkedin'],
    },
    text: {
      ...semanticText,
      disabled: theme['text-disabled'],
    },
    border: {
      subtle: theme['outline-border'],
      input: theme['input-border'],
    },
    divider: theme.divider,
    'table-divider': theme.divider,
    'chip-background': theme['chip-background'],
    'filled-input-bg': theme['filled-input-bg'],
    'backdrop-overlay': theme['backdrop-overlay'],
    primary: colorScale(primitives.Color.Primary, 'primary'),
    secondary: colorScale(primitives.Color.Secondary, 'secondary'),
    info: colorScale(primitives.Color.Info, 'info'),
    gray: colorScale(primitives.Color.Gray, 'gray'),
    error: colorScale(primitives.Color.Error, 'error'),
    success: colorScale(primitives.Color.Success, 'success'),
    warning: colorScale(primitives.Color.Warning, 'warning'),
    palette,
    action: {
      active: theme['action-active'],
      hover: theme['action-hover'],
      'hover-surface': compositeColor(theme['action-hover'], misc.paper),
      selected: theme['action-selected'],
      focus: theme['action-focus'],
      disabled: theme['action-disabled-bg'],
      'disabled-content': theme['action-disabled'],
    },
  };
};

const colorVariablesForMode = (figmaTokens, mode) => {
  const flatten = (obj, path, out) => {
    for (const [key, value] of Object.entries(obj)) {
      const next = [...path, key];
      if (typeof value === 'string') out[`--${next.join('-')}`] = value;
      else flatten(value, next, out);
    }
    return out;
  };
  return flatten(themeColors(figmaTokens, mode), [], {});
};

const adaptiveColors = (figmaTokens) => {
  const modes = Object.keys(figmaTokens.Variables);
  const defaultMode = modes.includes('Pulse') ? 'Pulse' : modes[0];
  const build = (obj, path) =>
    Object.fromEntries(
      Object.entries(obj).map(([key, value]) => [
        key,
        typeof value === 'string' ? `var(--${[...path, key].join('-')})` : build(value, [...path, key]),
      ]),
    );
  return build(themeColors(figmaTokens, defaultMode), []);
};

const dimensionScale = (tokens) =>
  Object.fromEntries(
    Object.entries(tokenValues(tokens)).map(([name, value]) => [
      name.replace(/^(gap-|border-radius-|border-)/, ''),
      value,
    ]),
  );

const dimensions = (figmaTokens, primitiveName, variablePrefix) =>
  unionVarRefs(figmaTokens, (primitives) => dimensionScale(primitives[primitiveName]), variablePrefix);

const dimensionVariablesForMode = (figmaTokens, mode) => ({
  ...toVars(dimensionScale(figmaTokens.Primitives[mode].Gap), 'spacing'),
  ...toVars(dimensionScale(figmaTokens.Primitives[mode]['Border-Radius']), 'radius'),
});

const typographyVariablesForMode = (figmaTokens, mode) => {
  const typography = figmaTokens.Primitives[mode].Typography;

  return {
    '--font-family': typography['font-family'].$value,
    ...toVars(tokenValues(typography['font-size']), 'font-size'),
    ...toVars(tokenValues(typography['font-weight']), 'font-weight'),
    ...toVars(tokenValues(typography['line-height']), 'line-height'),
  };
};

const scaleUtilities = (figmaTokens, scaleName) =>
  unionVarRefs(figmaTokens, (primitives) => tokenValues(primitives.Typography[scaleName]), scaleName);

const variablesForMode = (figmaTokens, mode) => ({
  ...typographyVariablesForMode(figmaTokens, mode),
  ...dimensionVariablesForMode(figmaTokens, mode),
  ...colorVariablesForMode(figmaTokens, mode),
});

module.exports = {
  adaptiveColors,
  colorScale,
  dimensions,
  scaleUtilities,
  themeColors,
  themeKey,
  variablesForMode,
};
