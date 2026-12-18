import assert from 'node:assert/strict';
import test from 'node:test';
import { createRequire } from 'node:module';
import {
  apcaContrast,
  compareBaseline,
  compareCoverage,
  composite,
  contrastThresholdViolations,
  parseColor,
  wcagContrast,
} from './check-contrast.mjs';

const require = createRequire(import.meta.url);
const { loadFigmaTokens } = require('../utils/loadFigmaTokens.cjs');
const { themeColors } = require('../utils/tailwindTokenUtils.cjs');
const figmaTokens = loadFigmaTokens('./tokens/figma');

test('parseColor handles short hex, alpha hex, and rgb percentages', () => {
  assert.deepEqual(parseColor('#abc'), { r: 170, g: 187, b: 204, a: 1 });
  assert.deepEqual(parseColor('#ff000080'), {
    r: 255,
    g: 0,
    b: 0,
    a: 128 / 255,
  });
  assert.deepEqual(parseColor('rgb(100% 0% 50%)'), { r: 255, g: 0, b: 127.5, a: 1 });
});

test('composite resolves translucent colors over layered surfaces', () => {
  const result = composite(parseColor('#ff000080'), parseColor('#0000ff'));
  assert.equal(result.a, 1);
  assert.ok(Math.abs(result.r - 128) < 1);
  assert.equal(result.g, 0);
  assert.ok(Math.abs(result.b - 127) < 1);
});

test('WCAG 2 contrast returns the black-on-white reference ratio', () => {
  assert.equal(wcagContrast(parseColor('#000'), parseColor('#fff')), 21);
});

test('APCA preserves polarity and high-contrast black and white scores', () => {
  const blackOnWhite = apcaContrast(parseColor('#000'), parseColor('#fff'));
  const whiteOnBlack = apcaContrast(parseColor('#fff'), parseColor('#000'));
  assert.ok(blackOnWhite > 100 && blackOnWhite < 110);
  assert.ok(whiteOnBlack < -100 && whiteOnBlack > -110);
  assert.ok(Math.abs(apcaContrast(parseColor('#777'), parseColor('#fff')) - 71.11) < 0.1);
  assert.equal(apcaContrast(parseColor('#777'), parseColor('#777')), 0);
});

test('baseline comparison detects score regressions and coverage changes', () => {
  const baseline = {
    stable: { wcag: 4.5, apca: 60 },
    regressed: { wcag: 4.5, apca: 60 },
    removed: { wcag: 3, apca: null },
  };
  const current = {
    stable: { wcag: 4.5, apca: 60 },
    regressed: { wcag: 4.3, apca: 55 },
    added: { wcag: 5, apca: 70 },
  };

  const regressions = compareBaseline(current, baseline);
  assert.equal(regressions.length, 4);
  assert.ok(regressions.some(({ id, reason }) => id === 'regressed' && reason.startsWith('WCAG')));
  assert.ok(regressions.some(({ id, reason }) => id === 'regressed' && reason.startsWith('APCA')));
  assert.ok(regressions.some(({ id, reason }) => id === 'added' && reason.includes('new color pair')));
  assert.ok(regressions.some(({ id, reason }) => id === 'removed' && reason.includes('no longer covered')));
});

test('scenario coverage detects new and removed component cases', () => {
  const regressions = compareCoverage(['button|default', 'card|outline'], ['button|default', 'table|text']);
  assert.equal(regressions.length, 2);
  assert.ok(regressions.some(({ id, reason }) => id === 'card|outline' && reason.includes('new contrast scenario')));
  assert.ok(regressions.some(({ id, reason }) => id === 'table|text' && reason.includes('no longer covered')));
});

test('absolute WCAG thresholds block failures but exempt disabled text', () => {
  const violations = contrastThresholdViolations(
    new Map([
      ['text-low', { kind: 'text', wcag: 4.49 }],
      ['text-pass', { kind: 'text', wcag: 4.5 }],
      ['ui-low', { kind: 'ui', wcag: 2.99 }],
      ['disabled-low', { kind: 'exempt', wcag: 1 }],
    ]),
  );
  assert.deepEqual(violations, [
    { id: 'text-low', reason: 'WCAG 4.49 is below 4.5:1' },
    { id: 'ui-low', reason: 'WCAG 2.99 is below 3:1' },
  ]);
});

test('derived palette text and graphic colors meet WCAG contrast in all themes', () => {
  for (const mode of Object.keys(figmaTokens.Variables)) {
    const colors = themeColors(figmaTokens, mode);
    const surface = parseColor(colors.background.surface);
    const canvas = parseColor(colors.background.canvas);
    const hoverSurface = composite(parseColor(colors.action.hover), surface);
    const hoverCanvas = composite(parseColor(colors.action.hover), canvas);

    for (const tone of ['primary', 'secondary', 'error', 'warning', 'info', 'success']) {
      const palette = colors.palette;
      const main = parseColor(palette[`${tone}-main`]);
      const dark = parseColor(palette[`${tone}-dark`]);
      const toneBackgrounds = [surface, canvas];
      for (const shade of ['opacity-light', 'opacity-main', 'opacity-lighter']) {
        toneBackgrounds.push(
          ...[surface, canvas].map((background) =>
            composite(parseColor(palette[`${tone}-${shade}`]), background),
          ),
        );
      }
      toneBackgrounds.push(hoverSurface, hoverCanvas);
      const text = parseColor(palette[`${tone}-text`]);
      const graphic = parseColor(palette[`${tone}-graphic`]);

      assert.ok(wcagContrast(parseColor(palette[`${tone}-contrast`]), main) >= 4.5, `${mode} ${tone} fill text`);
      assert.ok(
        wcagContrast(parseColor(palette[`${tone}-dark-contrast`]), dark) >= 4.5,
        `${mode} ${tone} hover text`,
      );
      if (tone === 'primary' || tone === 'secondary' || tone === 'error') {
        const solid = parseColor(palette[`${tone}-solid`]);
        const solidDark = parseColor(palette[`${tone}-solid-dark`]);
        const solidContrast = parseColor(palette[`${tone}-solid-contrast`]);
        const solidDarkContrast = parseColor(palette[`${tone}-solid-dark-contrast`]);
        assert.ok(wcagContrast(solidContrast, solid) >= 4.5, `${mode} ${tone} white solid text`);
        assert.notEqual(palette[`${tone}-solid-dark`], palette[`${tone}-solid`], `${mode} ${tone} hover fill`);
        assert.ok(
          wcagContrast(solidDarkContrast, solidDark) >= 4.5,
          `${mode} ${tone} white solid hover text`,
        );
        assert.ok(
          Math.abs(apcaContrast(solidContrast, solid)) >= 60,
          `${mode} ${tone} APCA solid text`,
        );
        assert.ok(
          Math.abs(apcaContrast(solidDarkContrast, solidDark)) >= 60,
          `${mode} ${tone} APCA solid hover text`,
        );
      }
      for (const background of toneBackgrounds) {
        assert.ok(wcagContrast(text, background) >= 4.5, `${mode} ${tone} text on a tinted surface`);
        assert.ok(wcagContrast(graphic, background) >= 3, `${mode} ${tone} graphic on a surface`);
      }
    }

    for (const color of [colors.text.primary, colors.text.secondary, colors.text.muted]) {
      for (const background of [surface, canvas, hoverSurface, hoverCanvas]) {
        assert.ok(wcagContrast(parseColor(color), background) >= 4.5, `${mode} semantic text contrast`);
      }
    }
  }
});
