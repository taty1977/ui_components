import fs from 'node:fs';
import path from 'node:path';
import console from 'node:console';
import process from 'node:process';
import postcss from 'postcss';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { loadFigmaTokens } = require('../utils/loadFigmaTokens.cjs');
const { themeKey, variablesForMode } = require('../utils/tailwindTokenUtils.cjs');

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cssPath = path.join(root, 'dist', 'styles.css');
const baselinePath = path.join(root, 'scripts', 'contrast-baseline.json');
const componentIndexPath = path.join(root, 'src', 'components', 'index.ts');
const toneNames = ['primary', 'secondary', 'error', 'warning', 'info', 'success'];
const solidToneNames = new Set(['primary', 'secondary', 'error']);
const opacityDisabledClass = 'disabled:opacity-45';
const minimums = { wcagText: 4.5, wcagNonText: 3, apcaText: 60 };

const appearanceClasses = {
  default: {
    foreground: (tone) =>
      solidToneNames.has(tone) ? `text-palette-${tone}-solid-contrast` : `text-palette-${tone}-contrast`,
    background: (tone) =>
      solidToneNames.has(tone) ? `bg-palette-${tone}-solid` : `bg-palette-${tone}-main`,
  },
  label: { foreground: (tone) => `text-palette-${tone}-text`, background: (tone) => `bg-palette-${tone}-opacity-light` },
  outline: {
    foreground: (tone) => `text-palette-${tone}-outline-text`,
    background: () => 'bg-transparent',
    hoverBackground: (tone) => `bg-palette-${tone}-opacity-lighter`,
  },
  text: {
    foreground: (tone) => `text-palette-${tone}-button-text`,
    background: () => 'bg-transparent',
    hoverBackground: (tone) => `bg-palette-${tone}-opacity-lighter`,
  },
};

const componentRecipes = {
  accordion: 'appearance',
  alert: 'alert',
  autocomplete: 'field',
  avatar: 'avatar',
  backdrop: 'backdrop',
  badge: 'badge',
  breadcrumbs: 'semantic',
  button: 'appearance',
  'button-group': 'appearance',
  card: 'card',
  carousel: 'appearance',
  chart: 'chart',
  checkbox: 'selection',
  chip: 'appearance',
  divider: 'divider',
  input: 'field',
  radio: 'selection',
  slider: 'selection',
  switch: 'selection',
  textarea: 'field',
  select: 'field',
  skeleton: 'skeleton',
  heading: 'semantic',
  paragraph: 'semantic',
  paper: 'semantic',
  pagination: 'pagination',
  progress: 'progress',
  link: 'link',
  layout: 'semantic',
  list: 'list',
  stepper: 'stepper',
  table: 'table',
  'icon-button': 'appearance',
  menu: 'appearance',
  modal: 'semantic',
  drawer: 'semantic',
  navbar: 'semantic',
  gallery: 'gallery',
  tooltip: 'tooltip',
};

const appearanceVariants = {
  accordion: ['default', 'label', 'outline', 'text', 'primary', 'secondary', 'outlined', 'filled', 'standard'],
  button: ['default', 'label', 'outline', 'text', 'primary', 'secondary'],
  'button-group': ['default', 'label', 'outline', 'text', 'primary', 'secondary'],
  table: ['default', 'label', 'outline', 'text', 'primary', 'secondary', 'outlined', 'filled', 'standard'],
  carousel: ['default', 'label', 'outline', 'text', 'primary', 'secondary'],
  chip: ['default', 'label', 'outline', 'text', 'primary', 'secondary', 'outlined', 'filled', 'standard'],
  'icon-button': ['default', 'label', 'outline', 'text', 'primary', 'secondary'],
  menu: ['default', 'label', 'outline', 'text', 'primary', 'secondary'],
};

const interactiveAppearanceComponents = new Set([
  'accordion',
  'button',
  'button-group',
  'carousel',
  'chip',
  'icon-button',
  'menu',
]);

const interactiveStates = ['default', 'hover', 'active', 'focus', 'disabled'];
const variantAppearance = {
  default: 'default',
  label: 'label',
  outline: 'outline',
  text: 'text',
  primary: 'default',
  secondary: 'default',
  outlined: 'outline',
  filled: 'default',
  standard: 'text',
};

function assertComponentCoverage() {
  const source = fs.readFileSync(componentIndexPath, 'utf8');
  const exportedComponents = [...source.matchAll(/export\s+\*\s+from\s+['"]\.\/([^'"]+)['"]/g)].map(
    (match) => match[1],
  );
  const missing = exportedComponents.filter((name) => !(name in componentRecipes));
  const stale = Object.keys(componentRecipes).filter((name) => !exportedComponents.includes(name));
  if (missing.length || stale.length) {
    throw new Error(
      `Contrast recipe coverage mismatch. Missing: ${missing.join(', ') || 'none'}; stale: ${stale.join(', ') || 'none'}.`,
    );
  }
}

function unescapeCssClass(value) {
  return value.replace(/\\(.)/g, '$1');
}

function collectCss(rootNode) {
  const rulesByClass = new Map();
  const declarationsBySelector = new Map();

  rootNode.walkRules((rule) => {
    const declarations = {};
    rule.walkDecls((decl) => {
      declarations[decl.prop] = decl.value;
    });
    for (const selector of rule.selectors) {
      declarationsBySelector.set(selector, declarations);
      for (const match of selector.matchAll(/\.((?:\\.|[A-Za-z0-9_-])+)/g)) {
        const className = unescapeCssClass(match[1]);
        const rules = rulesByClass.get(className) ?? [];
        rules.push({ selector, declarations });
        rulesByClass.set(className, rules);
      }
    }
  });

  return { rulesByClass, declarationsBySelector };
}

function colorVariable(name) {
  return /^--(?:background-|text-|border-|divider$|table-divider$|chip-background$|filled-input-bg$|backdrop-overlay$|action-|misc-|palette-)/.test(
    name,
  );
}

function normalizeCssValue(value) {
  return value.replace(/#[\da-f]{6,8}\b/gi, (color) => color.toLowerCase());
}

function themeVariables(css, modes, tokens) {
  const maps = new Map();
  for (const mode of modes) {
    const selector = `.${themeKey(mode)}`;
    const actual = css.declarationsBySelector.get(selector);
    if (!actual) throw new Error(`Compiled CSS is missing theme selector ${selector}.`);

    const actualVariables = Object.fromEntries(
      Object.entries(actual).filter(([name]) => name.startsWith('--')),
    );
    const expectedVariables = variablesForMode(tokens, mode);
    for (const [name, expected] of Object.entries(expectedVariables)) {
      if (!colorVariable(name)) continue;
      if (!(name in actualVariables)) {
        throw new Error(`${selector} is missing compiled color variable ${name}.`);
      }
      if (normalizeCssValue(actualVariables[name]) !== normalizeCssValue(expected)) {
        throw new Error(
          `${selector} ${name} differs from its Figma token: CSS=${actualVariables[name]} token=${expected}.`,
        );
      }
    }
    maps.set(mode, { ...expectedVariables, ...actualVariables });
  }
  return maps;
}

export function parseColor(value) {
  const input = value.trim().toLowerCase();
  if (input === 'transparent') return { r: 0, g: 0, b: 0, a: 0 };

  const hex = input.match(/^#([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i);
  if (hex) {
    const short = hex[1].length <= 4;
    const digits = short ? [...hex[1]].map((channel) => channel + channel).join('') : hex[1];
    return {
      r: Number.parseInt(digits.slice(0, 2), 16),
      g: Number.parseInt(digits.slice(2, 4), 16),
      b: Number.parseInt(digits.slice(4, 6), 16),
      a: digits.length === 8 ? Number.parseInt(digits.slice(6, 8), 16) / 255 : 1,
    };
  }

  const rgb = input.match(/^rgba?\((.+)\)$/);
  if (rgb) {
    const channels = rgb[1].split(/\s*[,/]\s*|\s+/).filter(Boolean);
    if (channels.length < 3 || channels.length > 4) throw new Error(`Unsupported CSS color: ${value}`);
    const channel = (item) => (item.endsWith('%') ? (Number.parseFloat(item) * 255) / 100 : Number.parseFloat(item));
    return {
      r: channel(channels[0]),
      g: channel(channels[1]),
      b: channel(channels[2]),
      a: channels[3] === undefined ? 1 : Number.parseFloat(channels[3]),
    };
  }

  throw new Error(`Unsupported CSS color: ${value}`);
}

export function composite(foreground, background) {
  const alpha = foreground.a + background.a * (1 - foreground.a);
  if (alpha === 0) return { r: 0, g: 0, b: 0, a: 0 };
  return {
    r: (foreground.r * foreground.a + background.r * background.a * (1 - foreground.a)) / alpha,
    g: (foreground.g * foreground.a + background.g * background.a * (1 - foreground.a)) / alpha,
    b: (foreground.b * foreground.a + background.b * background.a * (1 - foreground.a)) / alpha,
    a: alpha,
  };
}

function multiplyAlpha(color, opacity) {
  return { ...color, a: color.a * opacity };
}

function linearChannel(value) {
  const channel = value / 255;
  return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
}

function luminance(color) {
  return (
    0.2126 * linearChannel(color.r) +
    0.7152 * linearChannel(color.g) +
    0.0722 * linearChannel(color.b)
  );
}

export function wcagContrast(foreground, background) {
  const first = luminance(foreground);
  const second = luminance(background);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

function apcaLuminance(color) {
  let value =
    0.2126729 * (color.r / 255) ** 2.4 +
    0.7151522 * (color.g / 255) ** 2.4 +
    0.072175 * (color.b / 255) ** 2.4;
  if (value < 0.022) value += (0.022 - value) ** 1.414;
  return value;
}

export function apcaContrast(foreground, background) {
  const textY = apcaLuminance(foreground);
  const backgroundY = apcaLuminance(background);
  if (Math.abs(backgroundY - textY) < 0.0005) return 0;

  if (backgroundY > textY) {
    const sapc = (backgroundY ** 0.56 - textY ** 0.57) * 1.14;
    return sapc < 0.1 ? 0 : (sapc - 0.027) * 100;
  }

  const sapc = (backgroundY ** 0.65 - textY ** 0.62) * 1.14;
  return sapc > -0.1 ? 0 : (sapc + 0.027) * 100;
}

function resolveCssColor(value, variables, stack = new Set()) {
  const reference = value.match(/^var\((--[\w-]+)(?:,\s*(.+))?\)$/);
  if (reference) {
    const [, name, fallback] = reference;
    if (stack.has(name)) throw new Error(`Circular CSS variable reference: ${name}`);
    const next = variables[name] ?? fallback;
    if (!next) throw new Error(`Unresolved CSS variable: ${name}`);
    return resolveCssColor(next, variables, new Set([...stack, name]));
  }
  return parseColor(value);
}

function styleForClass(css, className, property) {
  const rules = css.rulesByClass.get(className) ?? [];
  const rule = rules.find((entry) => property in entry.declarations);
  if (!rule) throw new Error(`Compiled CSS is missing ${property} for .${className}.`);
  return rule.declarations[property];
}

function addScenario(scenarios, scenario) {
  scenarios.push({
    kind: scenario.state === 'disabled' ? 'exempt' : 'text',
    context: 'surface',
    opacity: 1,
    ...scenario,
  });
}

function solidDarkBackgroundClass(tone) {
  return solidToneNames.has(tone)
    ? `bg-palette-${tone}-solid-dark`
    : `bg-palette-${tone}-dark`;
}

function solidDarkForegroundClass(tone) {
  return solidToneNames.has(tone)
    ? `text-palette-${tone}-solid-dark-contrast`
    : `text-palette-${tone}-dark-contrast`;
}

function addUiScenario(scenarios, scenario) {
  scenarios.push({ kind: 'ui', context: 'surface', opacity: 1, ...scenario });
}

function addAppearanceScenarios(scenarios, component, variants, states, disabledOpacity) {
  const tones = toneNames;
  for (const variant of variants) {
    for (const tone of variant === 'primary' || variant === 'secondary' ? [variant] : tones) {
      const appearance = variantAppearance[variant];
      const recipe = appearanceClasses[appearance];
      for (const state of states) {
        let backgroundClass = recipe.background(tone);
        if (state !== 'default' && state !== 'disabled' && recipe.hoverBackground) {
          backgroundClass = `enabled:${state}:${recipe.hoverBackground(tone).replace(/^bg-/, 'bg-')}`;
        } else if (state !== 'default' && state !== 'disabled' && appearance === 'default') {
          backgroundClass = `enabled:${state}:${solidDarkBackgroundClass(tone).replace(/^bg-/, 'bg-')}`;
        } else if (state !== 'default' && state !== 'disabled' && appearance === 'label') {
          backgroundClass = `enabled:${state}:bg-palette-${tone}-opacity-main`;
        }

        const classTone = variant === 'primary' || variant === 'secondary' ? variant : tone;
        const foregroundClass =
          appearance === 'default' && state !== 'default' && state !== 'disabled'
            ? `enabled:${state}:${solidDarkForegroundClass(classTone).replace(/^text-/, 'text-')}`
            : recipe.foreground(classTone);
        const opacity = state === 'disabled' ? disabledOpacity : 1;
        addScenario(scenarios, {
          component,
          variant,
          tone: classTone,
          state,
          foregroundClass,
          foregroundProperty: 'color',
          backgroundClass,
          opacity: Number.isFinite(opacity) ? opacity : 1,
        });

        if (state === 'focus') {
          addUiScenario(scenarios, {
            component,
            variant,
            tone: classTone,
            state,
            foregroundClass:
              appearance === 'default' ? `focus-visible:outline-palette-${classTone}-graphic` : foregroundClass,
            foregroundProperty: appearance === 'default' ? 'outline-color' : 'color',
            backgroundClass: 'bg-background-surface',
          });
        }
      }
    }
  }
}

function buildScenarios(css) {
  const scenarios = [];
  const tones = toneNames;
  const disabledOpacity = Number.parseFloat(styleForClass(css, opacityDisabledClass, 'opacity'));

  for (const [component, variants] of Object.entries(appearanceVariants)) {
    addAppearanceScenarios(
      scenarios,
      component,
      variants,
      interactiveAppearanceComponents.has(component) ? interactiveStates : ['default'],
      disabledOpacity,
    );
  }

  for (const component of ['checkbox', 'radio', 'slider', 'switch']) {
    addAppearanceScenarios(
      scenarios,
      component,
      ['default', 'label', 'outline', 'text', 'primary', 'secondary'],
      interactiveStates,
      disabledOpacity,
    );
  }

  for (const tone of tones) {
    for (const variant of ['default', 'label', 'outline', 'text']) {
      const recipe = appearanceClasses[variant];
      const backgroundClass =
        variant === 'outline' || variant === 'text' ? 'bg-background-surface' : recipe.background(tone);
      addScenario(scenarios, {
        component: 'alert',
        variant,
        tone,
        state: 'default',
        foregroundClass: recipe.foreground(tone),
        foregroundProperty: 'color',
        backgroundClass,
      });
    }

    addScenario(scenarios, {
      component: 'badge',
      variant: 'standard',
      tone,
      state: 'default',
      foregroundClass: appearanceClasses.default.foreground(tone),
      foregroundProperty: 'color',
      backgroundClass: appearanceClasses.default.background(tone),
    });
    addScenario(scenarios, {
      component: 'pagination',
      variant: 'current-page',
      tone,
      state: 'default',
      foregroundClass: appearanceClasses.default.foreground(tone),
      foregroundProperty: 'color',
      backgroundClass: appearanceClasses.default.background(tone),
    });
    addScenario(scenarios, {
      component: 'list',
      variant: 'selected',
      tone,
      state: 'default',
      foregroundClass: `text-palette-${tone}-text`,
      foregroundProperty: 'color',
      backgroundClass: `bg-palette-${tone}-opacity-light`,
    });
    addScenario(scenarios, {
      component: 'stepper',
      variant: 'active-step-number',
      tone,
      state: 'active',
      foregroundClass: appearanceClasses.default.foreground(tone),
      foregroundProperty: 'color',
      backgroundClass: appearanceClasses.default.background(tone),
    });
    addScenario(scenarios, {
      component: 'stepper',
      variant: 'completed-step-number',
      tone,
      state: 'completed',
      foregroundClass: appearanceClasses.default.foreground(tone),
      foregroundProperty: 'color',
      backgroundClass: appearanceClasses.default.background(tone),
    });
    addScenario(scenarios, {
      component: 'stepper',
      variant: 'upcoming-step-number',
      tone,
      state: 'upcoming',
      foregroundClass: 'text-text-primary',
      foregroundProperty: 'color',
      backgroundClass: 'bg-action-disabled',
    });
    addScenario(scenarios, {
      component: 'stepper',
      variant: 'active-step-title',
      tone,
      state: 'active',
      foregroundClass: `text-palette-${tone}-text`,
      foregroundProperty: 'color',
      backgroundClass: 'bg-background-surface',
    });
    addScenario(scenarios, {
      component: 'tooltip',
      variant: 'tone',
      tone,
      state: 'open',
      foregroundClass: appearanceClasses.default.foreground(tone),
      foregroundProperty: 'color',
      backgroundClass: appearanceClasses.default.background(tone),
    });
    addUiScenario(scenarios, {
      component: 'progress',
      variant: 'linear',
      tone,
      state: 'default',
      foregroundClass: `bg-palette-${tone}-graphic`,
      foregroundProperty: 'background-color',
      backgroundClass: `bg-palette-${tone}-opacity-light`,
    });
    addUiScenario(scenarios, {
      component: 'progress',
      variant: 'circular',
      tone,
      state: 'default',
      foregroundClass: `text-palette-${tone}-graphic`,
      foregroundProperty: 'color',
      backgroundClass: 'bg-background-surface',
    });
    addUiScenario(scenarios, {
      component: 'chart',
      variant: 'series',
      tone,
      state: 'default',
      foregroundClass: `bg-palette-${tone}-graphic`,
      foregroundProperty: 'background-color',
      backgroundClass: 'bg-background-surface',
    });
  }

  for (const [variant, state, foregroundClass, backgroundClass, opacity] of [
    ['primary-text', 'default', 'text-text-primary', 'bg-background-surface', 1],
    ['secondary-text', 'default', 'text-text-secondary', 'bg-background-surface', 1],
    ['primary-text', 'hover', 'text-text-primary', 'bg-action-hover', 1],
    ['disabled-text', 'disabled', 'text-text-disabled', 'bg-background-surface', disabledOpacity],
  ]) {
    addScenario(scenarios, {
      component: 'list',
      variant,
      tone: 'semantic',
      state,
      foregroundClass,
      foregroundProperty: 'color',
      backgroundClass,
      opacity,
    });
  }
  for (const [variant, foregroundClass] of [
    ['completed-step-title', 'text-text-primary'],
    ['upcoming-step-title', 'text-text-secondary'],
    ['step-description', 'text-text-secondary'],
  ]) {
    addScenario(scenarios, {
      component: 'stepper',
      variant,
      tone: 'semantic',
      state: variant === 'completed-step-title' ? 'completed' : 'upcoming',
      foregroundClass,
      foregroundProperty: 'color',
      backgroundClass: 'bg-background-surface',
    });
  }

  for (const [variant, state, foregroundClass, backgroundClass] of [
    [
      'filter-active',
      'active',
      appearanceClasses.default.foreground('primary'),
      appearanceClasses.default.background('primary'),
    ],
    ['filter-inactive', 'default', 'text-palette-primary-text', 'bg-palette-primary-opacity-light'],
    ['filter-underline', 'default', 'text-text-primary', 'bg-background-surface'],
    ['project-title', 'default', 'text-text-primary', 'bg-background-surface'],
  ]) {
    addScenario(scenarios, {
      component: 'gallery',
      variant,
      tone: 'primary',
      state,
      foregroundClass,
      foregroundProperty: 'color',
      backgroundClass,
    });
  }
  addScenario(scenarios, {
    component: 'gallery',
    variant: 'filter-hover',
    tone: 'primary',
    state: 'hover',
    foregroundClass: `enabled:hover:${solidDarkForegroundClass('primary').replace(/^text-/, 'text-')}`,
    foregroundProperty: 'color',
    backgroundClass: `enabled:hover:${solidDarkBackgroundClass('primary').replace(/^bg-/, 'bg-')}`,
  });
  addScenario(scenarios, {
    component: 'gallery',
    variant: 'project-link-hover',
    tone: 'primary',
    state: 'hover',
    foregroundClass: `hover:${solidDarkForegroundClass('primary').replace(/^text-/, 'text-')}`,
    foregroundProperty: 'color',
    backgroundClass: `hover:${solidDarkBackgroundClass('primary').replace(/^bg-/, 'bg-')}`,
  });
  addUiScenario(scenarios, {
    component: 'gallery',
    variant: 'project-link-focus',
    tone: 'primary',
    state: 'focus',
    foregroundClass: 'focus-visible:outline-palette-primary-graphic',
    foregroundProperty: 'outline-color',
    backgroundClass: 'bg-background-surface',
  });
  addUiScenario(scenarios, {
    component: 'gallery',
    variant: 'filter-underline-selected',
    tone: 'primary',
    state: 'active',
    foregroundClass: 'border-palette-primary-text',
    foregroundProperty: 'border-color',
    backgroundClass: 'bg-background-surface',
  });

  for (const tone of tones) {
    for (const [variant, foregroundClass, backgroundClass] of [
      ['default', 'text-text-primary', 'bg-background-surface'],
      ['default-tone', 'text-text-primary', `bg-palette-${tone}-opacity-light`],
      ['label', `text-palette-${tone}-text`, `bg-palette-${tone}-opacity-light`],
      ['outline', `text-palette-${tone}-outline-text`, 'bg-background-surface'],
      ['text', `text-palette-${tone}-button-text`, 'bg-background-surface'],
    ]) {
      addScenario(scenarios, {
        component: 'card',
        variant,
        tone,
        state: 'default',
        foregroundClass,
        foregroundProperty: 'color',
        backgroundClass,
      });
    }
  }
  for (const [variant, tone] of [['primary', 'primary'], ['secondary', 'secondary']]) {
    addScenario(scenarios, {
      component: 'card',
      variant,
      tone,
      state: 'default',
      foregroundClass: appearanceClasses.default.foreground(tone),
      foregroundProperty: 'color',
      backgroundClass: appearanceClasses.default.background(tone),
    });
  }

  for (const component of ['heading', 'paragraph', 'link']) {
    const textTones = [
      ['default', 'text-text-primary', 'bg-background-surface'],
      ['muted', 'text-text-secondary', 'bg-background-surface'],
      ...tones.map((tone) => [tone, `text-palette-${tone}-text`, 'bg-background-surface']),
      ['inverse', 'text-misc-bg-white', 'bg-misc-bg-black', '--misc-bg-black'],
    ];
    for (const [tone, foregroundClass, backgroundClass, backgroundVariable] of textTones) {
      addScenario(scenarios, {
        component,
        variant: 'text-tone',
        tone,
        state: 'default',
        foregroundClass,
        foregroundProperty: 'color',
        backgroundClass,
        backgroundVariable,
      });
    }
  }

  for (const component of Object.keys(componentRecipes)) {
    if (
      [
        'appearance',
        'alert',
        'badge',
        'card',
        'pagination',
        'list',
        'stepper',
        'tooltip',
        'progress',
        'chart',
      ].includes(componentRecipes[component])
    ) {
      continue;
    }
    for (const [variant, foregroundClass] of [
      ['primary-text', 'text-text-primary'],
      ['secondary-text', 'text-text-secondary'],
      ['disabled-text', 'text-text-disabled'],
    ]) {
      for (const backgroundClass of ['bg-background-surface', 'bg-background-canvas']) {
        addScenario(scenarios, {
          component,
          variant,
          tone: 'semantic',
          state: variant === 'disabled-text' ? 'disabled' : 'default',
          foregroundClass,
          foregroundProperty: 'color',
          backgroundClass,
          context: backgroundClass === 'bg-background-canvas' ? 'canvas' : 'surface',
        });
      }
    }
  }

  for (const [variant, foregroundClass, backgroundClass, state, opacity] of [
    ['default', 'text-background-surface', 'bg-text-primary', 'default', 1],
    ['default', 'text-background-surface', 'bg-text-primary', 'hover', 0.85],
    ['label', 'text-text-primary', 'bg-action-hover', 'default', 1],
    ['outline', 'text-text-primary', 'bg-background-surface', 'default', 1],
    ['text', 'text-text-primary', 'bg-background-surface', 'default', 1],
  ]) {
    addScenario(scenarios, {
      component: 'icon-button',
      variant: `neutral-${variant}`,
      tone: 'semantic',
      state,
      foregroundClass,
      foregroundProperty: 'color',
      backgroundClass,
      opacity,
    });
  }
  addUiScenario(scenarios, {
    component: 'icon-button',
    variant: 'neutral-focus',
    tone: 'semantic',
    state: 'focus',
    foregroundClass: 'focus-visible:outline-text-primary',
    foregroundProperty: 'outline-color',
    backgroundClass: 'bg-background-surface',
  });

  for (const component of ['input', 'autocomplete', 'select', 'textarea']) {
    for (const tone of tones) {
      for (const variant of ['outlined', 'filled', 'standard']) {
        const backgroundClass =
          variant === 'outlined' ? 'bg-background-surface' : variant === 'filled' ? 'bg-action-hover' : 'bg-transparent';
        for (const [state, foregroundClass] of [
          ['default', 'text-text-primary'],
          ['placeholder', 'text-text-secondary'],
          ['disabled', 'text-text-disabled'],
          ['error', 'text-palette-error-text'],
        ]) {
          addScenario(scenarios, {
            component,
            variant,
            tone,
            state,
            foregroundClass,
            foregroundProperty: 'color',
            backgroundClass,
          });
        }
        addUiScenario(scenarios, {
          component,
          variant,
          tone,
          state: 'focus',
          foregroundClass: `border-palette-${tone}-graphic`,
          foregroundProperty: 'border-color',
          backgroundClass,
        });
      }
    }
  }

  for (const state of ['default', 'hover', 'disabled']) {
    const backgroundClass =
      state === 'hover' ? 'hover:bg-action-hover' : state === 'disabled' ? 'bg-background-surface' : 'bg-background-surface';
    addScenario(scenarios, {
      component: 'pagination',
      variant: 'other-page',
      tone: 'semantic',
      state,
      foregroundClass: 'text-text-primary',
      foregroundProperty: 'color',
      backgroundClass,
      opacity: state === 'disabled' ? disabledOpacity : 1,
    });
  }

  addScenario(scenarios, {
    component: 'tooltip',
    variant: 'default',
    tone: 'semantic',
    state: 'open',
    foregroundClass: 'text-background-surface',
    foregroundProperty: 'color',
    backgroundClass: 'bg-text-primary',
  });

  return scenarios;
}

function scenarioId(scenario, outerTheme, innerTheme) {
  return JSON.stringify([
    scenario.kind,
    scenario.foregroundClass,
    scenario.foregroundProperty,
    scenario.backgroundClass,
    scenario.backgroundVariable,
    scenario.opacity,
    scenario.context,
    outerTheme,
    innerTheme,
  ]);
}

function coverageId(scenario) {
  return JSON.stringify([
    scenario.component,
    scenario.variant,
    scenario.tone,
    scenario.state,
    scenario.kind,
    scenario.foregroundClass,
    scenario.foregroundProperty,
    scenario.backgroundClass,
    scenario.backgroundVariable,
    scenario.opacity,
    scenario.context,
  ]);
}

function colorsForScenario(scenario, css, outerTheme, innerTheme, themeMaps) {
  const outer = themeMaps.get(outerTheme);
  const inner = themeMaps.get(innerTheme);
  const outerBackgroundClass = scenario.context === 'canvas' ? 'bg-background-canvas' : 'bg-background-surface';
  const innerBackgroundClass = scenario.context === 'canvas' ? 'bg-background-canvas' : 'bg-background-surface';
  const outerColor = resolveCssColor(
    styleForClass(css, outerBackgroundClass, 'background-color'),
    outer,
  );
  const innerColor = resolveCssColor(
    styleForClass(css, innerBackgroundClass, 'background-color'),
    inner,
  );
  const underlay = composite(innerColor, outerColor);
  const background = scenario.backgroundVariable
    ? resolveCssColor(`var(${scenario.backgroundVariable})`, inner)
    : resolveCssColor(styleForClass(css, scenario.backgroundClass, 'background-color'), inner);
  const finalBackground = composite(multiplyAlpha(background, scenario.opacity), underlay);
  const foreground = resolveCssColor(
    styleForClass(css, scenario.foregroundClass, scenario.foregroundProperty),
    inner,
  );
  const foregroundOnElement = composite(foreground, background);
  const finalForeground = composite(multiplyAlpha(foregroundOnElement, scenario.opacity), underlay);
  return { foreground: finalForeground, background: finalBackground };
}

function componentScenarioCount(scenarios) {
  return scenarios.length;
}

function assertScenarioCoverage(scenarios) {
  const represented = new Set(scenarios.map((scenario) => scenario.component));
  const missing = Object.keys(componentRecipes).filter((component) => !represented.has(component));
  if (missing.length) {
    throw new Error(`Contrast scenarios are missing exported components: ${missing.join(', ')}.`);
  }
}

function audit(cssPathValue = cssPath, tokensDirectory = path.join(root, 'tokens', 'figma')) {
  if (!fs.existsSync(cssPathValue)) {
    throw new Error(`Compiled CSS not found at ${cssPathValue}; run npm run build first.`);
  }
  assertComponentCoverage();
  const tokens = loadFigmaTokens(tokensDirectory);
  const modes = Object.keys(tokens.Variables);
  const cssRoot = postcss.parse(fs.readFileSync(cssPathValue, 'utf8'), { from: cssPathValue });
  const css = collectCss(cssRoot);
  const themeMaps = themeVariables(css, modes, tokens);
  const scenarios = buildScenarios(css);
  assertScenarioCoverage(scenarios);
  const pairs = new Map();

  for (const outerTheme of modes) {
    for (const innerTheme of modes) {
      for (const scenario of scenarios) {
        const id = scenarioId(scenario, outerTheme, innerTheme);
        if (pairs.has(id)) continue;
        const { foreground, background } = colorsForScenario(scenario, css, outerTheme, innerTheme, themeMaps);
        const wcag = wcagContrast(foreground, background);
        const apca = scenario.kind === 'text' ? apcaContrast(foreground, background) : null;
        pairs.set(id, {
          wcag: Number(wcag.toFixed(4)),
          apca: apca === null ? null : Number(apca.toFixed(2)),
          kind: scenario.kind,
          foregroundClass: scenario.foregroundClass,
          backgroundClass: scenario.backgroundClass,
          outerTheme,
          innerTheme,
        });
      }
    }
  }

  const coverage = [...new Set(scenarios.map(coverageId))].sort();
  return { modes, scenarios, pairs, coverage };
}

export function compareBaseline(current, baseline, tolerance = { wcag: 0.01, apca: 0.5 }) {
  const regressions = [];
  for (const id of Object.keys(baseline)) {
    if (!(id in current)) {
      regressions.push({ id, reason: 'color pair is no longer covered by the audit' });
    }
  }
  for (const [id, score] of Object.entries(current)) {
    const previous = baseline[id];
    if (!previous) {
      regressions.push({ id, reason: 'new color pair; review and update the baseline' });
      continue;
    }
    if (score.wcag < previous.wcag - tolerance.wcag) {
      regressions.push({
        id,
        reason: `WCAG ${previous.wcag} -> ${score.wcag}`,
      });
    }
    if (score.apca !== null && previous.apca !== null) {
      if (Math.sign(score.apca) !== Math.sign(previous.apca)) {
        regressions.push({ id, reason: `APCA polarity changed ${previous.apca} -> ${score.apca}` });
      } else if (Math.abs(score.apca) < Math.abs(previous.apca) - tolerance.apca) {
        regressions.push({ id, reason: `APCA ${previous.apca} -> ${score.apca}` });
      }
    }
  }
  return regressions;
}

export function compareCoverage(current, baseline) {
  const currentSet = new Set(current);
  const baselineSet = new Set(baseline);
  return [
    ...baseline.filter((id) => !currentSet.has(id)).map((id) => ({
      id,
      reason: 'contrast scenario is no longer covered by the audit',
    })),
    ...current.filter((id) => !baselineSet.has(id)).map((id) => ({
      id,
      reason: 'new contrast scenario; review and update the baseline',
    })),
  ];
}

export function contrastThresholdViolations(pairs) {
  const violations = [];
  for (const [id, score] of pairs) {
    const minimum =
      score.kind === 'text' ? minimums.wcagText : score.kind === 'ui' ? minimums.wcagNonText : undefined;
    if (minimum !== undefined && score.wcag < minimum) {
      violations.push({ id, reason: `WCAG ${score.wcag} is below ${minimum}:1` });
    }
  }
  return violations;
}

function summarize(scenarios, pairs, modes) {
  const values = [...pairs.values()];
  const componentCount = new Set(scenarios.map((scenario) => scenario.component)).size;
  const textPairs = values.filter((pair) => pair.kind === 'text');
  const exemptPairs = values.filter((pair) => pair.kind === 'exempt');
  const uiPairs = values.filter((pair) => pair.kind === 'ui');
  return [
    `Audited ${componentCount} components and ${componentScenarioCount(scenarios)} contrast scenarios across ${modes.length} themes (${modes.length ** 2} nested theme pairs).`,
    `${values.length} unique color pairs: ${textPairs.filter((pair) => pair.wcag >= minimums.wcagText).length}/${textPairs.length} meet WCAG AA text contrast; ${textPairs.filter((pair) => Math.abs(pair.apca) >= minimums.apcaText).length}/${textPairs.length} meet APCA Lc 60.`,
    `${uiPairs.filter((pair) => pair.wcag >= minimums.wcagNonText).length}/${uiPairs.length} non-text pairs meet WCAG 3:1.`,
    `${exemptPairs.length} disabled-text pairs are reported but exempt from WCAG contrast minimums.`,
  ].join('\n');
}

function printFailures(title, failures) {
  if (!failures.length) return;
  console.error(`${title}: ${failures.length}`);
  for (const failure of failures.slice(0, 20)) {
    console.error(`- ${failure.id}: ${failure.reason}`);
  }
  if (failures.length > 20) console.error(`- and ${failures.length - 20} more`);
}

function main() {
  const result = audit();
  const current = Object.fromEntries(result.pairs);
  const thresholdViolations = contrastThresholdViolations(result.pairs);
  if (process.argv.includes('--update-baseline')) {
    fs.writeFileSync(
      baselinePath,
      `${JSON.stringify({ version: 2, minimums, scores: current, coverage: result.coverage }, null, 2)}\n`,
    );
    console.log(
      `Wrote ${result.pairs.size} color-pair scores and ${result.coverage.length} scenario baselines to ${path.relative(root, baselinePath)}.`,
    );
    if (thresholdViolations.length) {
      printFailures('Absolute WCAG contrast failures', thresholdViolations);
      process.exitCode = 1;
    }
    return;
  }

  if (!fs.existsSync(baselinePath)) {
    throw new Error(`Contrast baseline missing at ${baselinePath}; run npm run update-contrast-baseline.`);
  }
  const baseline = JSON.parse(fs.readFileSync(baselinePath, 'utf8'));
  if (baseline.version !== 2) throw new Error(`Unsupported contrast baseline version: ${baseline.version}.`);
  const regressions = [
    ...compareBaseline(current, baseline.scores),
    ...compareCoverage(result.coverage, baseline.coverage ?? []),
    ...thresholdViolations,
  ];
  console.log(summarize(result.scenarios, result.pairs, result.modes));
  if (regressions.length) {
    printFailures('Contrast accessibility failures or regressions', regressions);
    process.exitCode = 1;
    return;
  }
  console.log('No WCAG threshold failures or WCAG 2/APCA contrast regressions detected.');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
