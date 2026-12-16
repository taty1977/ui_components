import { jsx as t, jsxs as b, Fragment as ce } from "react/jsx-runtime";
import { ExclamationCircleIcon as Qa, ExclamationTriangleIcon as Ya, InformationCircleIcon as Za, CheckCircleIcon as er, XMarkIcon as Ee, ChevronLeftIcon as xa, ChevronRightIcon as Pa, Bars3Icon as ar, LinkIcon as rr, MagnifyingGlassPlusIcon as ir } from "@heroicons/react/24/outline";
import { useState as j, useId as ie, Children as Ke, useRef as re, useEffect as le, isValidElement as ka, useMemo as Ge, useCallback as Ve, useLayoutEffect as tr, cloneElement as lr } from "react";
import { ChevronUpIcon as wa, ChevronDownIcon as _e, XMarkIcon as or, ChevronLeftIcon as la, ChevronRightIcon as oa, HeartIcon as nr, CheckIcon as qe } from "@heroicons/react/24/solid";
import { createPortal as sr } from "react-dom";
import { ResponsiveContainer as dr, LineChart as cr, Line as ur, AreaChart as pr, Area as vr, BarChart as fr, Bar as mr, PieChart as gr, Tooltip as na, Legend as sa, Pie as yr, CartesianGrid as $r, XAxis as br, YAxis as hr } from "recharts";
function Ca(e) {
  var a, r, i = "";
  if (typeof e == "string" || typeof e == "number") i += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var l = e.length;
    for (a = 0; a < l; a++) e[a] && (r = Ca(e[a])) && (i && (i += " "), i += r);
  } else for (r in e) e[r] && (i && (i += " "), i += r);
  return i;
}
function Ta() {
  for (var e, a, r = 0, i = "", l = arguments.length; r < l; r++) (e = arguments[r]) && (a = Ca(e)) && (i && (i += " "), i += a);
  return i;
}
const He = "-", xr = (e) => {
  const a = kr(e), {
    conflictingClassGroups: r,
    conflictingClassGroupModifiers: i
  } = e;
  return {
    getClassGroupId: (n) => {
      const d = n.split(He);
      return d[0] === "" && d.length !== 1 && d.shift(), Da(d, a) || Pr(n);
    },
    getConflictingClassGroupIds: (n, d) => {
      const p = r[n] || [];
      return d && i[n] ? [...p, ...i[n]] : p;
    }
  };
}, Da = (e, a) => {
  if (e.length === 0)
    return a.classGroupId;
  const r = e[0], i = a.nextPart.get(r), l = i ? Da(e.slice(1), i) : void 0;
  if (l)
    return l;
  if (a.validators.length === 0)
    return;
  const o = e.join(He);
  return a.validators.find(({
    validator: n
  }) => n(o))?.classGroupId;
}, da = /^\[(.+)\]$/, Pr = (e) => {
  if (da.test(e)) {
    const a = da.exec(e)[1], r = a?.substring(0, a.indexOf(":"));
    if (r)
      return "arbitrary.." + r;
  }
}, kr = (e) => {
  const {
    theme: a,
    prefix: r
  } = e, i = {
    nextPart: /* @__PURE__ */ new Map(),
    validators: []
  };
  return Cr(Object.entries(e.classGroups), r).forEach(([o, n]) => {
    Ue(n, i, o, a);
  }), i;
}, Ue = (e, a, r, i) => {
  e.forEach((l) => {
    if (typeof l == "string") {
      const o = l === "" ? a : ca(a, l);
      o.classGroupId = r;
      return;
    }
    if (typeof l == "function") {
      if (wr(l)) {
        Ue(l(i), a, r, i);
        return;
      }
      a.validators.push({
        validator: l,
        classGroupId: r
      });
      return;
    }
    Object.entries(l).forEach(([o, n]) => {
      Ue(n, ca(a, o), r, i);
    });
  });
}, ca = (e, a) => {
  let r = e;
  return a.split(He).forEach((i) => {
    r.nextPart.has(i) || r.nextPart.set(i, {
      nextPart: /* @__PURE__ */ new Map(),
      validators: []
    }), r = r.nextPart.get(i);
  }), r;
}, wr = (e) => e.isThemeGetter, Cr = (e, a) => a ? e.map(([r, i]) => {
  const l = i.map((o) => typeof o == "string" ? a + o : typeof o == "object" ? Object.fromEntries(Object.entries(o).map(([n, d]) => [a + n, d])) : o);
  return [r, l];
}) : e, Tr = (e) => {
  if (e < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let a = 0, r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
  const l = (o, n) => {
    r.set(o, n), a++, a > e && (a = 0, i = r, r = /* @__PURE__ */ new Map());
  };
  return {
    get(o) {
      let n = r.get(o);
      if (n !== void 0)
        return n;
      if ((n = i.get(o)) !== void 0)
        return l(o, n), n;
    },
    set(o, n) {
      r.has(o) ? r.set(o, n) : l(o, n);
    }
  };
}, Sa = "!", Dr = (e) => {
  const {
    separator: a,
    experimentalParseClassName: r
  } = e, i = a.length === 1, l = a[0], o = a.length, n = (d) => {
    const p = [];
    let u = 0, f = 0, c;
    for (let g = 0; g < d.length; g++) {
      let k = d[g];
      if (u === 0) {
        if (k === l && (i || d.slice(g, g + o) === a)) {
          p.push(d.slice(f, g)), f = g + o;
          continue;
        }
        if (k === "/") {
          c = g;
          continue;
        }
      }
      k === "[" ? u++ : k === "]" && u--;
    }
    const m = p.length === 0 ? d : d.substring(f), $ = m.startsWith(Sa), h = $ ? m.substring(1) : m, w = c && c > f ? c - f : void 0;
    return {
      modifiers: p,
      hasImportantModifier: $,
      baseClassName: h,
      maybePostfixModifierPosition: w
    };
  };
  return r ? (d) => r({
    className: d,
    parseClassName: n
  }) : n;
}, Sr = (e) => {
  if (e.length <= 1)
    return e;
  const a = [];
  let r = [];
  return e.forEach((i) => {
    i[0] === "[" ? (a.push(...r.sort(), i), r = []) : r.push(i);
  }), a.push(...r.sort()), a;
}, Nr = (e) => ({
  cache: Tr(e.cacheSize),
  parseClassName: Dr(e),
  ...xr(e)
}), Or = /\s+/, zr = (e, a) => {
  const {
    parseClassName: r,
    getClassGroupId: i,
    getConflictingClassGroupIds: l
  } = a, o = [], n = e.trim().split(Or);
  let d = "";
  for (let p = n.length - 1; p >= 0; p -= 1) {
    const u = n[p], {
      modifiers: f,
      hasImportantModifier: c,
      baseClassName: m,
      maybePostfixModifierPosition: $
    } = r(u);
    let h = !!$, w = i(h ? m.substring(0, $) : m);
    if (!w) {
      if (!h) {
        d = u + (d.length > 0 ? " " + d : d);
        continue;
      }
      if (w = i(m), !w) {
        d = u + (d.length > 0 ? " " + d : d);
        continue;
      }
      h = !1;
    }
    const g = Sr(f).join(":"), k = c ? g + Sa : g, x = k + w;
    if (o.includes(x))
      continue;
    o.push(x);
    const D = l(w, h);
    for (let z = 0; z < D.length; ++z) {
      const I = D[z];
      o.push(k + I);
    }
    d = u + (d.length > 0 ? " " + d : d);
  }
  return d;
};
function Lr() {
  let e = 0, a, r, i = "";
  for (; e < arguments.length; )
    (a = arguments[e++]) && (r = Na(a)) && (i && (i += " "), i += r);
  return i;
}
const Na = (e) => {
  if (typeof e == "string")
    return e;
  let a, r = "";
  for (let i = 0; i < e.length; i++)
    e[i] && (a = Na(e[i])) && (r && (r += " "), r += a);
  return r;
};
function ua(e, ...a) {
  let r, i, l, o = n;
  function n(p) {
    const u = a.reduce((f, c) => c(f), e());
    return r = Nr(u), i = r.cache.get, l = r.cache.set, o = d, d(p);
  }
  function d(p) {
    const u = i(p);
    if (u)
      return u;
    const f = zr(p, r);
    return l(p, f), f;
  }
  return function() {
    return o(Lr.apply(null, arguments));
  };
}
const H = (e) => {
  const a = (r) => r[e] || [];
  return a.isThemeGetter = !0, a;
}, Oa = /^\[(?:([a-z-]+):)?(.+)\]$/i, Gr = /^\d+\/\d+$/, Ir = /* @__PURE__ */ new Set(["px", "full", "screen"]), Br = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Ar = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, Er = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Fr = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Rr = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, ne = (e) => $e(e) || Ir.has(e) || Gr.test(e), se = (e) => xe(e, "length", qr), $e = (e) => !!e && !Number.isNaN(Number(e)), Re = (e) => xe(e, "number", $e), Te = (e) => !!e && Number.isInteger(Number(e)), Wr = (e) => e.endsWith("%") && $e(e.slice(0, -1)), E = (e) => Oa.test(e), de = (e) => Br.test(e), jr = /* @__PURE__ */ new Set(["length", "size", "percentage"]), Mr = (e) => xe(e, jr, za), Vr = (e) => xe(e, "position", za), Ur = /* @__PURE__ */ new Set(["image", "url"]), Kr = (e) => xe(e, Ur, Xr), _r = (e) => xe(e, "", Hr), De = () => !0, xe = (e, a, r) => {
  const i = Oa.exec(e);
  return i ? i[1] ? typeof a == "string" ? i[1] === a : a.has(i[1]) : r(i[2]) : !1;
}, qr = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  Ar.test(e) && !Er.test(e)
), za = () => !1, Hr = (e) => Fr.test(e), Xr = (e) => Rr.test(e), pa = () => {
  const e = H("colors"), a = H("spacing"), r = H("blur"), i = H("brightness"), l = H("borderColor"), o = H("borderRadius"), n = H("borderSpacing"), d = H("borderWidth"), p = H("contrast"), u = H("grayscale"), f = H("hueRotate"), c = H("invert"), m = H("gap"), $ = H("gradientColorStops"), h = H("gradientColorStopPositions"), w = H("inset"), g = H("margin"), k = H("opacity"), x = H("padding"), D = H("saturate"), z = H("scale"), I = H("sepia"), B = H("skew"), S = H("space"), N = H("translate"), L = () => ["auto", "contain", "none"], y = () => ["auto", "hidden", "clip", "visible", "scroll"], T = () => ["auto", E, a], P = () => [E, a], M = () => ["", ne, se], F = () => ["auto", $e, E], U = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"], K = () => ["solid", "dashed", "dotted", "double", "none"], X = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], _ = () => ["start", "end", "center", "between", "around", "evenly", "stretch"], q = () => ["", "0", E], R = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], O = () => [$e, E];
  return {
    cacheSize: 500,
    separator: ":",
    theme: {
      colors: [De],
      spacing: [ne, se],
      blur: ["none", "", de, E],
      brightness: O(),
      borderColor: [e],
      borderRadius: ["none", "", "full", de, E],
      borderSpacing: P(),
      borderWidth: M(),
      contrast: O(),
      grayscale: q(),
      hueRotate: O(),
      invert: q(),
      gap: P(),
      gradientColorStops: [e],
      gradientColorStopPositions: [Wr, se],
      inset: T(),
      margin: T(),
      opacity: O(),
      padding: P(),
      saturate: O(),
      scale: O(),
      sepia: q(),
      skew: O(),
      space: P(),
      translate: P()
    },
    classGroups: {
      // Layout
      /**
       * Aspect Ratio
       * @see https://tailwindcss.com/docs/aspect-ratio
       */
      aspect: [{
        aspect: ["auto", "square", "video", E]
      }],
      /**
       * Container
       * @see https://tailwindcss.com/docs/container
       */
      container: ["container"],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [de]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": R()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": R()
      }],
      /**
       * Break Inside
       * @see https://tailwindcss.com/docs/break-inside
       */
      "break-inside": [{
        "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
      }],
      /**
       * Box Decoration Break
       * @see https://tailwindcss.com/docs/box-decoration-break
       */
      "box-decoration": [{
        "box-decoration": ["slice", "clone"]
      }],
      /**
       * Box Sizing
       * @see https://tailwindcss.com/docs/box-sizing
       */
      box: [{
        box: ["border", "content"]
      }],
      /**
       * Display
       * @see https://tailwindcss.com/docs/display
       */
      display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
      /**
       * Floats
       * @see https://tailwindcss.com/docs/float
       */
      float: [{
        float: ["right", "left", "none", "start", "end"]
      }],
      /**
       * Clear
       * @see https://tailwindcss.com/docs/clear
       */
      clear: [{
        clear: ["left", "right", "both", "none", "start", "end"]
      }],
      /**
       * Isolation
       * @see https://tailwindcss.com/docs/isolation
       */
      isolation: ["isolate", "isolation-auto"],
      /**
       * Object Fit
       * @see https://tailwindcss.com/docs/object-fit
       */
      "object-fit": [{
        object: ["contain", "cover", "fill", "none", "scale-down"]
      }],
      /**
       * Object Position
       * @see https://tailwindcss.com/docs/object-position
       */
      "object-position": [{
        object: [...U(), E]
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: y()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": y()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": y()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: L()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": L()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": L()
      }],
      /**
       * Position
       * @see https://tailwindcss.com/docs/position
       */
      position: ["static", "fixed", "absolute", "relative", "sticky"],
      /**
       * Top / Right / Bottom / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      inset: [{
        inset: [w]
      }],
      /**
       * Right / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": [w]
      }],
      /**
       * Top / Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": [w]
      }],
      /**
       * Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      start: [{
        start: [w]
      }],
      /**
       * End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      end: [{
        end: [w]
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: [w]
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: [w]
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: [w]
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: [w]
      }],
      /**
       * Visibility
       * @see https://tailwindcss.com/docs/visibility
       */
      visibility: ["visible", "invisible", "collapse"],
      /**
       * Z-Index
       * @see https://tailwindcss.com/docs/z-index
       */
      z: [{
        z: ["auto", Te, E]
      }],
      // Flexbox and Grid
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: T()
      }],
      /**
       * Flex Direction
       * @see https://tailwindcss.com/docs/flex-direction
       */
      "flex-direction": [{
        flex: ["row", "row-reverse", "col", "col-reverse"]
      }],
      /**
       * Flex Wrap
       * @see https://tailwindcss.com/docs/flex-wrap
       */
      "flex-wrap": [{
        flex: ["wrap", "wrap-reverse", "nowrap"]
      }],
      /**
       * Flex
       * @see https://tailwindcss.com/docs/flex
       */
      flex: [{
        flex: ["1", "auto", "initial", "none", E]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: q()
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: q()
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: ["first", "last", "none", Te, E]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": [De]
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: ["auto", {
          span: ["full", Te, E]
        }, E]
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": F()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": F()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": [De]
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: ["auto", {
          span: [Te, E]
        }, E]
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": F()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": F()
      }],
      /**
       * Grid Auto Flow
       * @see https://tailwindcss.com/docs/grid-auto-flow
       */
      "grid-flow": [{
        "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
      }],
      /**
       * Grid Auto Columns
       * @see https://tailwindcss.com/docs/grid-auto-columns
       */
      "auto-cols": [{
        "auto-cols": ["auto", "min", "max", "fr", E]
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": ["auto", "min", "max", "fr", E]
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: [m]
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": [m]
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": [m]
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: ["normal", ..._()]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": ["start", "end", "center", "stretch"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", "start", "end", "center", "stretch"]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ..._(), "baseline"]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: ["start", "end", "center", "baseline", "stretch"]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", "start", "end", "center", "stretch", "baseline"]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": [..._(), "baseline"]
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": ["start", "end", "center", "baseline", "stretch"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", "start", "end", "center", "stretch"]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: [x]
      }],
      /**
       * Padding X
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: [x]
      }],
      /**
       * Padding Y
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: [x]
      }],
      /**
       * Padding Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: [x]
      }],
      /**
       * Padding End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: [x]
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: [x]
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: [x]
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: [x]
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: [x]
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: [g]
      }],
      /**
       * Margin X
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: [g]
      }],
      /**
       * Margin Y
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: [g]
      }],
      /**
       * Margin Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: [g]
      }],
      /**
       * Margin End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: [g]
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: [g]
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: [g]
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: [g]
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: [g]
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/space
       */
      "space-x": [{
        "space-x": [S]
      }],
      /**
       * Space Between X Reverse
       * @see https://tailwindcss.com/docs/space
       */
      "space-x-reverse": ["space-x-reverse"],
      /**
       * Space Between Y
       * @see https://tailwindcss.com/docs/space
       */
      "space-y": [{
        "space-y": [S]
      }],
      /**
       * Space Between Y Reverse
       * @see https://tailwindcss.com/docs/space
       */
      "space-y-reverse": ["space-y-reverse"],
      // Sizing
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", E, a]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [E, a, "min", "max", "fit"]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [E, a, "none", "full", "min", "max", "fit", "prose", {
          screen: [de]
        }, de]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: [E, a, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": [E, a, "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": [E, a, "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Size
       * @see https://tailwindcss.com/docs/size
       */
      size: [{
        size: [E, a, "auto", "min", "max", "fit"]
      }],
      // Typography
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", de, se]
      }],
      /**
       * Font Smoothing
       * @see https://tailwindcss.com/docs/font-smoothing
       */
      "font-smoothing": ["antialiased", "subpixel-antialiased"],
      /**
       * Font Style
       * @see https://tailwindcss.com/docs/font-style
       */
      "font-style": ["italic", "not-italic"],
      /**
       * Font Weight
       * @see https://tailwindcss.com/docs/font-weight
       */
      "font-weight": [{
        font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", Re]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [De]
      }],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-normal": ["normal-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-ordinal": ["ordinal"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-slashed-zero": ["slashed-zero"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-figure": ["lining-nums", "oldstyle-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-spacing": ["proportional-nums", "tabular-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
      /**
       * Letter Spacing
       * @see https://tailwindcss.com/docs/letter-spacing
       */
      tracking: [{
        tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", E]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": ["none", $e, Re]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose", ne, E]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", E]
      }],
      /**
       * List Style Type
       * @see https://tailwindcss.com/docs/list-style-type
       */
      "list-style-type": [{
        list: ["none", "disc", "decimal", E]
      }],
      /**
       * List Style Position
       * @see https://tailwindcss.com/docs/list-style-position
       */
      "list-style-position": [{
        list: ["inside", "outside"]
      }],
      /**
       * Placeholder Color
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/placeholder-color
       */
      "placeholder-color": [{
        placeholder: [e]
      }],
      /**
       * Placeholder Opacity
       * @see https://tailwindcss.com/docs/placeholder-opacity
       */
      "placeholder-opacity": [{
        "placeholder-opacity": [k]
      }],
      /**
       * Text Alignment
       * @see https://tailwindcss.com/docs/text-align
       */
      "text-alignment": [{
        text: ["left", "center", "right", "justify", "start", "end"]
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: [e]
      }],
      /**
       * Text Opacity
       * @see https://tailwindcss.com/docs/text-opacity
       */
      "text-opacity": [{
        "text-opacity": [k]
      }],
      /**
       * Text Decoration
       * @see https://tailwindcss.com/docs/text-decoration
       */
      "text-decoration": ["underline", "overline", "line-through", "no-underline"],
      /**
       * Text Decoration Style
       * @see https://tailwindcss.com/docs/text-decoration-style
       */
      "text-decoration-style": [{
        decoration: [...K(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: ["auto", "from-font", ne, se]
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": ["auto", ne, E]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: [e]
      }],
      /**
       * Text Transform
       * @see https://tailwindcss.com/docs/text-transform
       */
      "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
      /**
       * Text Overflow
       * @see https://tailwindcss.com/docs/text-overflow
       */
      "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
      /**
       * Text Wrap
       * @see https://tailwindcss.com/docs/text-wrap
       */
      "text-wrap": [{
        text: ["wrap", "nowrap", "balance", "pretty"]
      }],
      /**
       * Text Indent
       * @see https://tailwindcss.com/docs/text-indent
       */
      indent: [{
        indent: P()
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", E]
      }],
      /**
       * Whitespace
       * @see https://tailwindcss.com/docs/whitespace
       */
      whitespace: [{
        whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
      }],
      /**
       * Word Break
       * @see https://tailwindcss.com/docs/word-break
       */
      break: [{
        break: ["normal", "words", "all", "keep"]
      }],
      /**
       * Hyphens
       * @see https://tailwindcss.com/docs/hyphens
       */
      hyphens: [{
        hyphens: ["none", "manual", "auto"]
      }],
      /**
       * Content
       * @see https://tailwindcss.com/docs/content
       */
      content: [{
        content: ["none", E]
      }],
      // Backgrounds
      /**
       * Background Attachment
       * @see https://tailwindcss.com/docs/background-attachment
       */
      "bg-attachment": [{
        bg: ["fixed", "local", "scroll"]
      }],
      /**
       * Background Clip
       * @see https://tailwindcss.com/docs/background-clip
       */
      "bg-clip": [{
        "bg-clip": ["border", "padding", "content", "text"]
      }],
      /**
       * Background Opacity
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/background-opacity
       */
      "bg-opacity": [{
        "bg-opacity": [k]
      }],
      /**
       * Background Origin
       * @see https://tailwindcss.com/docs/background-origin
       */
      "bg-origin": [{
        "bg-origin": ["border", "padding", "content"]
      }],
      /**
       * Background Position
       * @see https://tailwindcss.com/docs/background-position
       */
      "bg-position": [{
        bg: [...U(), Vr]
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: ["no-repeat", {
          repeat: ["", "x", "y", "round", "space"]
        }]
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: ["auto", "cover", "contain", Mr]
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
        }, Kr]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: [e]
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: [h]
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: [h]
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: [h]
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: [$]
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: [$]
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: [$]
      }],
      // Borders
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: [o]
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": [o]
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": [o]
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": [o]
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": [o]
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": [o]
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": [o]
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": [o]
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": [o]
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": [o]
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": [o]
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": [o]
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": [o]
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": [o]
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": [o]
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: [d]
      }],
      /**
       * Border Width X
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": [d]
      }],
      /**
       * Border Width Y
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": [d]
      }],
      /**
       * Border Width Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": [d]
      }],
      /**
       * Border Width End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": [d]
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": [d]
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": [d]
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": [d]
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": [d]
      }],
      /**
       * Border Opacity
       * @see https://tailwindcss.com/docs/border-opacity
       */
      "border-opacity": [{
        "border-opacity": [k]
      }],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...K(), "hidden"]
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-x": [{
        "divide-x": [d]
      }],
      /**
       * Divide Width X Reverse
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-x-reverse": ["divide-x-reverse"],
      /**
       * Divide Width Y
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-y": [{
        "divide-y": [d]
      }],
      /**
       * Divide Width Y Reverse
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-y-reverse": ["divide-y-reverse"],
      /**
       * Divide Opacity
       * @see https://tailwindcss.com/docs/divide-opacity
       */
      "divide-opacity": [{
        "divide-opacity": [k]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/divide-style
       */
      "divide-style": [{
        divide: K()
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: [l]
      }],
      /**
       * Border Color X
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": [l]
      }],
      /**
       * Border Color Y
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": [l]
      }],
      /**
       * Border Color S
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": [l]
      }],
      /**
       * Border Color E
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": [l]
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": [l]
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": [l]
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": [l]
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": [l]
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: [l]
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: ["", ...K()]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [ne, E]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: [ne, se]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: [e]
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/ring-width
       */
      "ring-w": [{
        ring: M()
      }],
      /**
       * Ring Width Inset
       * @see https://tailwindcss.com/docs/ring-width
       */
      "ring-w-inset": ["ring-inset"],
      /**
       * Ring Color
       * @see https://tailwindcss.com/docs/ring-color
       */
      "ring-color": [{
        ring: [e]
      }],
      /**
       * Ring Opacity
       * @see https://tailwindcss.com/docs/ring-opacity
       */
      "ring-opacity": [{
        "ring-opacity": [k]
      }],
      /**
       * Ring Offset Width
       * @see https://tailwindcss.com/docs/ring-offset-width
       */
      "ring-offset-w": [{
        "ring-offset": [ne, se]
      }],
      /**
       * Ring Offset Color
       * @see https://tailwindcss.com/docs/ring-offset-color
       */
      "ring-offset-color": [{
        "ring-offset": [e]
      }],
      // Effects
      /**
       * Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow
       */
      shadow: [{
        shadow: ["", "inner", "none", de, _r]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow-color
       */
      "shadow-color": [{
        shadow: [De]
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [k]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...X(), "plus-lighter", "plus-darker"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": X()
      }],
      // Filters
      /**
       * Filter
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/filter
       */
      filter: [{
        filter: ["", "none"]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: [r]
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [i]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [p]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": ["", "none", de, E]
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: [u]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [f]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: [c]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [D]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: [I]
      }],
      /**
       * Backdrop Filter
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/backdrop-filter
       */
      "backdrop-filter": [{
        "backdrop-filter": ["", "none"]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": [r]
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [i]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [p]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": [u]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [f]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": [c]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [k]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [D]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": [I]
      }],
      // Tables
      /**
       * Border Collapse
       * @see https://tailwindcss.com/docs/border-collapse
       */
      "border-collapse": [{
        border: ["collapse", "separate"]
      }],
      /**
       * Border Spacing
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing": [{
        "border-spacing": [n]
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": [n]
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": [n]
      }],
      /**
       * Table Layout
       * @see https://tailwindcss.com/docs/table-layout
       */
      "table-layout": [{
        table: ["auto", "fixed"]
      }],
      /**
       * Caption Side
       * @see https://tailwindcss.com/docs/caption-side
       */
      caption: [{
        caption: ["top", "bottom"]
      }],
      // Transitions and Animation
      /**
       * Tranisition Property
       * @see https://tailwindcss.com/docs/transition-property
       */
      transition: [{
        transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", E]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: O()
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "in", "out", "in-out", E]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: O()
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", "spin", "ping", "pulse", "bounce", E]
      }],
      // Transforms
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: ["", "gpu", "none"]
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: [z]
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": [z]
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": [z]
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: [Te, E]
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": [N]
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": [N]
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": [B]
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": [B]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", E]
      }],
      // Interactivity
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: ["auto", e]
      }],
      /**
       * Appearance
       * @see https://tailwindcss.com/docs/appearance
       */
      appearance: [{
        appearance: ["none", "auto"]
      }],
      /**
       * Cursor
       * @see https://tailwindcss.com/docs/cursor
       */
      cursor: [{
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", E]
      }],
      /**
       * Caret Color
       * @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
       */
      "caret-color": [{
        caret: [e]
      }],
      /**
       * Pointer Events
       * @see https://tailwindcss.com/docs/pointer-events
       */
      "pointer-events": [{
        "pointer-events": ["none", "auto"]
      }],
      /**
       * Resize
       * @see https://tailwindcss.com/docs/resize
       */
      resize: [{
        resize: ["none", "y", "x", ""]
      }],
      /**
       * Scroll Behavior
       * @see https://tailwindcss.com/docs/scroll-behavior
       */
      "scroll-behavior": [{
        scroll: ["auto", "smooth"]
      }],
      /**
       * Scroll Margin
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-m": [{
        "scroll-m": P()
      }],
      /**
       * Scroll Margin X
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": P()
      }],
      /**
       * Scroll Margin Y
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": P()
      }],
      /**
       * Scroll Margin Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": P()
      }],
      /**
       * Scroll Margin End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": P()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": P()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": P()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": P()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": P()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": P()
      }],
      /**
       * Scroll Padding X
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": P()
      }],
      /**
       * Scroll Padding Y
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": P()
      }],
      /**
       * Scroll Padding Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": P()
      }],
      /**
       * Scroll Padding End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": P()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": P()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": P()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": P()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": P()
      }],
      /**
       * Scroll Snap Align
       * @see https://tailwindcss.com/docs/scroll-snap-align
       */
      "snap-align": [{
        snap: ["start", "end", "center", "align-none"]
      }],
      /**
       * Scroll Snap Stop
       * @see https://tailwindcss.com/docs/scroll-snap-stop
       */
      "snap-stop": [{
        snap: ["normal", "always"]
      }],
      /**
       * Scroll Snap Type
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-type": [{
        snap: ["none", "x", "y", "both"]
      }],
      /**
       * Scroll Snap Type Strictness
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-strictness": [{
        snap: ["mandatory", "proximity"]
      }],
      /**
       * Touch Action
       * @see https://tailwindcss.com/docs/touch-action
       */
      touch: [{
        touch: ["auto", "none", "manipulation"]
      }],
      /**
       * Touch Action X
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-x": [{
        "touch-pan": ["x", "left", "right"]
      }],
      /**
       * Touch Action Y
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-y": [{
        "touch-pan": ["y", "up", "down"]
      }],
      /**
       * Touch Action Pinch Zoom
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-pz": ["touch-pinch-zoom"],
      /**
       * User Select
       * @see https://tailwindcss.com/docs/user-select
       */
      select: [{
        select: ["none", "text", "all", "auto"]
      }],
      /**
       * Will Change
       * @see https://tailwindcss.com/docs/will-change
       */
      "will-change": [{
        "will-change": ["auto", "scroll", "contents", "transform", E]
      }],
      // SVG
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: [e, "none"]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [ne, se, Re]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: [e, "none"]
      }],
      // Accessibility
      /**
       * Screen Readers
       * @see https://tailwindcss.com/docs/screen-readers
       */
      sr: ["sr-only", "not-sr-only"],
      /**
       * Forced Color Adjust
       * @see https://tailwindcss.com/docs/forced-color-adjust
       */
      "forced-color-adjust": [{
        "forced-color-adjust": ["auto", "none"]
      }]
    },
    conflictingClassGroups: {
      overflow: ["overflow-x", "overflow-y"],
      overscroll: ["overscroll-x", "overscroll-y"],
      inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
      "inset-x": ["right", "left"],
      "inset-y": ["top", "bottom"],
      flex: ["basis", "grow", "shrink"],
      gap: ["gap-x", "gap-y"],
      p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
      px: ["pr", "pl"],
      py: ["pt", "pb"],
      m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
      mx: ["mr", "ml"],
      my: ["mt", "mb"],
      size: ["w", "h"],
      "font-size": ["leading"],
      "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
      "fvn-ordinal": ["fvn-normal"],
      "fvn-slashed-zero": ["fvn-normal"],
      "fvn-figure": ["fvn-normal"],
      "fvn-spacing": ["fvn-normal"],
      "fvn-fraction": ["fvn-normal"],
      "line-clamp": ["display", "overflow"],
      rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
      "rounded-s": ["rounded-ss", "rounded-es"],
      "rounded-e": ["rounded-se", "rounded-ee"],
      "rounded-t": ["rounded-tl", "rounded-tr"],
      "rounded-r": ["rounded-tr", "rounded-br"],
      "rounded-b": ["rounded-br", "rounded-bl"],
      "rounded-l": ["rounded-tl", "rounded-bl"],
      "border-spacing": ["border-spacing-x", "border-spacing-y"],
      "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
      "border-w-x": ["border-w-r", "border-w-l"],
      "border-w-y": ["border-w-t", "border-w-b"],
      "border-color": ["border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
      "border-color-x": ["border-color-r", "border-color-l"],
      "border-color-y": ["border-color-t", "border-color-b"],
      "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
      "scroll-mx": ["scroll-mr", "scroll-ml"],
      "scroll-my": ["scroll-mt", "scroll-mb"],
      "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
      "scroll-px": ["scroll-pr", "scroll-pl"],
      "scroll-py": ["scroll-pt", "scroll-pb"],
      touch: ["touch-x", "touch-y", "touch-pz"],
      "touch-x": ["touch"],
      "touch-y": ["touch"],
      "touch-pz": ["touch"]
    },
    conflictingClassGroupModifiers: {
      "font-size": ["leading"]
    }
  };
}, Jr = (e, {
  cacheSize: a,
  prefix: r,
  separator: i,
  experimentalParseClassName: l,
  extend: o = {},
  override: n = {}
}) => {
  Ne(e, "cacheSize", a), Ne(e, "prefix", r), Ne(e, "separator", i), Ne(e, "experimentalParseClassName", l);
  for (const d in n)
    Qr(e[d], n[d]);
  for (const d in o)
    Yr(e[d], o[d]);
  return e;
}, Ne = (e, a, r) => {
  r !== void 0 && (e[a] = r);
}, Qr = (e, a) => {
  if (a)
    for (const r in a)
      Ne(e, r, a[r]);
}, Yr = (e, a) => {
  if (a)
    for (const r in a) {
      const i = a[r];
      i !== void 0 && (e[r] = (e[r] || []).concat(i));
    }
}, Zr = (e, ...a) => typeof e == "function" ? ua(pa, e, ...a) : ua(() => Jr(pa(), e), ...a), ei = Zr({
  extend: {
    classGroups: {
      // Register the project's custom text-size and font-weight utilities.
      "font-size": [{ text: ["12", "13", "15", "18", "24", "28", "38", "46"] }],
      "font-weight": [{ font: ["regular"] }]
    }
  }
}), s = (...e) => ei(Ta(e)), ai = ["default", "label", "outline", "text"], lt = [...ai, "primary", "secondary"], ot = ["default", "sm", "md", "lg"], nt = ["sm", "md", "lg", "xl", "xxl"], st = ["default", "auto", "sm", "md", "lg", "full"], dt = ["circular", "square"], ue = {
  default: "default",
  label: "label",
  outline: "outline",
  text: "text",
  primary: "default",
  secondary: "default",
  outlined: "outline",
  filled: "default",
  standard: "text"
};
function oe(e, a) {
  return e === "primary" || e === "secondary" ? e : a;
}
const La = ["primary", "secondary", "error", "warning", "info", "success"], ae = {
  primary: {
    default: "bg-palette-primary-main",
    defaultState: "enabled:hover:bg-palette-primary-dark enabled:active:bg-palette-primary-dark enabled:focus:bg-palette-primary-dark focus-visible:outline-palette-primary-graphic",
    defaultText: "text-palette-primary-contrast",
    label: "bg-palette-primary-opacity-light",
    labelState: "enabled:hover:bg-palette-primary-opacity-main enabled:active:bg-palette-primary-opacity-main enabled:focus:bg-palette-primary-opacity-main",
    outline: "border-palette-primary-graphic",
    text: "text-palette-primary-text",
    outlineText: "text-palette-primary-outline-text",
    buttonText: "text-palette-primary-button-text",
    mainBorder: "border-palette-primary-main",
    subtleState: "enabled:hover:bg-palette-primary-opacity-lighter enabled:active:bg-palette-primary-opacity-lighter enabled:focus:bg-palette-primary-opacity-lighter",
    fieldBorder: "border-palette-primary-graphic hover:border-palette-primary-graphic focus-within:border-palette-primary-graphic",
    notchBorder: "border-palette-primary-graphic group-hover:border-palette-primary-graphic"
  },
  secondary: {
    default: "bg-palette-secondary-main",
    defaultState: "enabled:hover:bg-palette-secondary-dark enabled:active:bg-palette-secondary-dark enabled:focus:bg-palette-secondary-dark focus-visible:outline-palette-secondary-graphic",
    defaultText: "text-palette-secondary-contrast",
    label: "bg-palette-secondary-opacity-light",
    labelState: "enabled:hover:bg-palette-secondary-opacity-main enabled:active:bg-palette-secondary-opacity-main enabled:focus:bg-palette-secondary-opacity-main",
    outline: "border-palette-secondary-graphic",
    text: "text-palette-secondary-text",
    outlineText: "text-palette-secondary-outline-text",
    buttonText: "text-palette-secondary-button-text",
    mainBorder: "border-palette-secondary-main",
    subtleState: "enabled:hover:bg-palette-secondary-opacity-lighter enabled:active:bg-palette-secondary-opacity-lighter enabled:focus:bg-palette-secondary-opacity-lighter",
    fieldBorder: "border-palette-secondary-graphic hover:border-palette-secondary-graphic focus-within:border-palette-secondary-graphic",
    notchBorder: "border-palette-secondary-graphic group-hover:border-palette-secondary-graphic"
  },
  error: {
    default: "bg-palette-error-main",
    defaultState: "enabled:hover:bg-palette-error-dark enabled:active:bg-palette-error-dark enabled:focus:bg-palette-error-dark focus-visible:outline-palette-error-graphic",
    defaultText: "text-palette-error-contrast",
    label: "bg-palette-error-opacity-light",
    labelState: "enabled:hover:bg-palette-error-opacity-main enabled:active:bg-palette-error-opacity-main enabled:focus:bg-palette-error-opacity-main",
    outline: "border-palette-error-graphic",
    text: "text-palette-error-text",
    outlineText: "text-palette-error-outline-text",
    buttonText: "text-palette-error-button-text",
    mainBorder: "border-palette-error-main",
    subtleState: "enabled:hover:bg-palette-error-opacity-lighter enabled:active:bg-palette-error-opacity-lighter enabled:focus:bg-palette-error-opacity-lighter",
    fieldBorder: "border-palette-error-graphic hover:border-palette-error-graphic focus-within:border-palette-error-graphic",
    notchBorder: "border-palette-error-graphic group-hover:border-palette-error-graphic"
  },
  warning: {
    default: "bg-palette-warning-main",
    defaultState: "enabled:hover:bg-palette-warning-dark enabled:active:bg-palette-warning-dark enabled:focus:bg-palette-warning-dark focus-visible:outline-palette-warning-graphic",
    defaultText: "text-palette-warning-contrast",
    label: "bg-palette-warning-opacity-light",
    labelState: "enabled:hover:bg-palette-warning-opacity-main enabled:active:bg-palette-warning-opacity-main enabled:focus:bg-palette-warning-opacity-main",
    outline: "border-palette-warning-graphic",
    text: "text-palette-warning-text",
    outlineText: "text-palette-warning-outline-text",
    buttonText: "text-palette-warning-button-text",
    mainBorder: "border-palette-warning-main",
    subtleState: "enabled:hover:bg-palette-warning-opacity-lighter enabled:active:bg-palette-warning-opacity-lighter enabled:focus:bg-palette-warning-opacity-lighter",
    fieldBorder: "border-palette-warning-graphic hover:border-palette-warning-graphic focus-within:border-palette-warning-graphic",
    notchBorder: "border-palette-warning-graphic group-hover:border-palette-warning-graphic"
  },
  info: {
    default: "bg-palette-info-main",
    defaultState: "enabled:hover:bg-palette-info-dark enabled:active:bg-palette-info-dark enabled:focus:bg-palette-info-dark focus-visible:outline-palette-info-graphic",
    defaultText: "text-palette-info-contrast",
    label: "bg-palette-info-opacity-light",
    labelState: "enabled:hover:bg-palette-info-opacity-main enabled:active:bg-palette-info-opacity-main enabled:focus:bg-palette-info-opacity-main",
    outline: "border-palette-info-graphic",
    text: "text-palette-info-text",
    outlineText: "text-palette-info-outline-text",
    buttonText: "text-palette-info-button-text",
    mainBorder: "border-palette-info-main",
    subtleState: "enabled:hover:bg-palette-info-opacity-lighter enabled:active:bg-palette-info-opacity-lighter enabled:focus:bg-palette-info-opacity-lighter",
    fieldBorder: "border-palette-info-graphic hover:border-palette-info-graphic focus-within:border-palette-info-graphic",
    notchBorder: "border-palette-info-graphic group-hover:border-palette-info-graphic"
  },
  success: {
    default: "bg-palette-success-main",
    defaultState: "enabled:hover:bg-palette-success-dark enabled:active:bg-palette-success-dark enabled:focus:bg-palette-success-dark focus-visible:outline-palette-success-graphic",
    defaultText: "text-palette-success-contrast",
    label: "bg-palette-success-opacity-light",
    labelState: "enabled:hover:bg-palette-success-opacity-main enabled:active:bg-palette-success-opacity-main enabled:focus:bg-palette-success-opacity-main",
    outline: "border-palette-success-graphic",
    text: "text-palette-success-text",
    outlineText: "text-palette-success-outline-text",
    buttonText: "text-palette-success-button-text",
    mainBorder: "border-palette-success-main",
    subtleState: "enabled:hover:bg-palette-success-opacity-lighter enabled:active:bg-palette-success-opacity-lighter enabled:focus:bg-palette-success-opacity-lighter",
    fieldBorder: "border-palette-success-graphic hover:border-palette-success-graphic focus-within:border-palette-success-graphic",
    notchBorder: "border-palette-success-graphic group-hover:border-palette-success-graphic"
  }
}, ge = (e) => Object.fromEntries(La.map((a) => [a, e(ae[a])])), be = (e, a = "main") => `var(--palette-${e}-${a})`, ee = ge((e) => ({
  default: `${e.default} ${e.defaultText} ${e.defaultState}`,
  label: `${e.label} ${e.text} ${e.labelState}`,
  outline: `border ${e.mainBorder} bg-transparent ${e.outlineText} ${e.subtleState}`,
  text: `bg-transparent ${e.buttonText} ${e.subtleState}`
}));
function ct({
  items: e,
  className: a,
  allowMultiple: r = !1,
  collapsedIcon: i,
  expandedIcon: l,
  iconPosition: o = "right",
  variant: n = "default",
  tone: d = "primary",
  size: p = "normal",
  children: u
}) {
  const [f, c] = j(/* @__PURE__ */ new Set()), m = ie(), $ = oe(n, d), h = ue[n], w = s(
    "flex w-full items-center px-4 text-left text-text-primary outline-none transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current",
    p === "small" ? "min-h-11 gap-2 text-15" : "min-h-12 gap-2.5 text-18",
    ee[$][h],
    "font-medium",
    // Solid focus outlines must match the text, not the tone.
    h === "default" && "focus-visible:outline-current"
  ), g = s(
    "border-t border-border-subtle bg-background-surface px-4 text-text-secondary",
    p === "small" ? "py-3 text-13" : "py-4 text-15"
  ), k = Ke.toArray(u);
  return /* @__PURE__ */ t("div", { className: s("grid gap-2 font-sans", a), "data-variant": n, "data-tone": $, children: e.map((x, D) => {
    const z = f.has(x.id), I = z ? wa : _e, B = k[D] ?? x.content, S = `${m}-button-${x.id}`, N = `${m}-panel-${x.id}`, L = /* @__PURE__ */ t("span", { "aria-hidden": "true", className: "inline-flex size-4 shrink-0 items-center justify-center", children: (z ? l : i) ?? /* @__PURE__ */ t(I, { className: "size-4" }) });
    return /* @__PURE__ */ b("div", { className: "overflow-hidden rounded-md bg-background-surface transition-colors", children: [
      /* @__PURE__ */ b(
        "button",
        {
          type: "button",
          id: S,
          "aria-expanded": z,
          "aria-controls": N,
          className: s(
            w,
            h === "outline" && (z && B != null ? "rounded-t-md" : "rounded-md")
          ),
          onClick: () => c((y) => {
            const T = r ? new Set(y) : /* @__PURE__ */ new Set();
            return y.has(x.id) ? T.delete(x.id) : T.add(x.id), T;
          }),
          children: [
            o === "left" && L,
            /* @__PURE__ */ t("span", { className: "flex-1", children: x.title }),
            o === "right" && L
          ]
        }
      ),
      /* @__PURE__ */ t(
        "div",
        {
          id: N,
          role: "region",
          "aria-labelledby": S,
          hidden: !z || B == null,
          className: g,
          children: z ? B : null
        }
      )
    ] }, x.id);
  }) });
}
const ri = {
  success: er,
  info: Za,
  warning: Ya,
  error: Qa
};
function ut({
  severity: e = "success",
  tone: a = e,
  variant: r = "label",
  title: i,
  icon: l,
  action: o,
  onClose: n,
  closeLabel: d = "Close",
  role: p = "alert",
  children: u,
  className: f,
  ...c
}) {
  const m = ae[a], $ = ri[e], h = {
    default: s(m.default, m.defaultText),
    label: s(m.label, m.text),
    outline: s("border bg-background-surface", m.mainBorder, m.text),
    text: m.text
  };
  return /* @__PURE__ */ b(
    "div",
    {
      ...c,
      role: p,
      className: s(
        "flex items-start gap-3 rounded-md px-4 py-3 font-sans text-15",
        h[r],
        f
      ),
      children: [
        l !== !1 && /* @__PURE__ */ t("span", { "aria-hidden": "true", className: "inline-flex size-5 shrink-0", children: l ?? /* @__PURE__ */ t($, {}) }),
        /* @__PURE__ */ b("div", { className: "min-w-0 flex-1", children: [
          i != null && /* @__PURE__ */ t("div", { className: "font-semibold", children: i }),
          u
        ] }),
        o ?? (n && /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            "aria-label": d,
            onClick: n,
            className: "inline-flex size-6 shrink-0 items-center justify-center rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-current",
            children: /* @__PURE__ */ t(Ee, { "aria-hidden": "true", className: "size-5" })
          }
        ))
      ]
    }
  );
}
function ii({
  options: e,
  activeIndex: a,
  setActiveIndex: r,
  setOpen: i,
  onSelect: l,
  onKeyDown: o
}) {
  return (n) => {
    if (o?.(n), !n.defaultPrevented)
      switch (n.key) {
        case "Enter":
          e.length && (n.preventDefault(), l(e[a] ?? e[0]));
          break;
        case "Escape":
          i(!1);
          break;
        case "ArrowDown":
        case "ArrowUp": {
          n.preventDefault(), i(!0);
          const d = n.key === "ArrowDown" ? 1 : -1;
          r((p) => Math.max(0, Math.min(e.length - 1, p + d)));
          break;
        }
      }
  };
}
const va = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, fa = Ta, Ga = (e, a) => (r) => {
  var i;
  if (a?.variants == null) return fa(e, r?.class, r?.className);
  const { variants: l, defaultVariants: o } = a, n = Object.keys(l).map((u) => {
    const f = r?.[u], c = o?.[u];
    if (f === null) return null;
    const m = va(f) || va(c);
    return l[u][m];
  }), d = r && Object.entries(r).reduce((u, f) => {
    let [c, m] = f;
    return m === void 0 || (u[c] = m), u;
  }, {}), p = a == null || (i = a.compoundVariants) === null || i === void 0 ? void 0 : i.reduce((u, f) => {
    let { class: c, className: m, ...$ } = f;
    return Object.entries($).every((h) => {
      let [w, g] = h;
      return Array.isArray(g) ? g.includes({
        ...o,
        ...d
      }[w]) : {
        ...o,
        ...d
      }[w] === g;
    }) ? [
      ...u,
      c,
      m
    ] : u;
  }, []);
  return fa(e, n, p, r?.class, r?.className);
};
function Xe({
  appearance: e,
  floating: a,
  visible: r,
  iconLeft: i = !1,
  size: l = "normal",
  multiline: o = !1
}) {
  let n;
  return r ? a && e === "outlined" ? n = "left-3 -top-2 px-1 text-13 bg-background-surface" : a && e === "filled" ? n = "left-4 top-1 text-13 leading-14" : o ? n = "left-4 top-2" : n = s("top-1/2 -translate-y-1/2 text-inherit", i ? l === "small" ? "left-9" : "left-[42px]" : "left-4") : n = "sr-only", s(
    "pointer-events-none absolute z-10 mb-0 transition-all",
    n,
    !o && !a && e !== "outlined" && "mt-[0.5px] group-focus-within:mt-px"
  );
}
function Fe(e, a, r) {
  const i = e === "primary" || e === "secondary" ? "outlined" : e, l = r ? "error" : oe(e, a);
  return { appearance: i, accent: l };
}
const Ia = ge((e) => e.fieldBorder), me = ge((e) => e.text);
function Je({
  disabled: e,
  error: a,
  active: r,
  accent: i
}) {
  return e ? "text-text-disabled" : a ? me.error : r ? me[i] : "text-text-secondary";
}
const ti = ge((e) => e.notchBorder), Qe = Ga(
  "relative flex w-full items-center font-sans text-text-primary outline-none transition-colors",
  {
    variants: {
      variant: {
        outlined: "rounded-md border bg-background-surface focus-within:border-2",
        filled: "rounded-t-md border-b bg-action-hover focus-within:border-b-2",
        standard: "border-b bg-transparent focus-within:border-b-2"
      },
      size: { small: "min-h-11 gap-2 px-4 text-15", normal: "min-h-12 gap-2.5 px-4 text-18" },
      disabled: { true: "cursor-not-allowed border-text-disabled text-text-disabled", false: "" },
      iconLeft: { true: "", false: "" },
      iconRight: { true: "", false: "" },
      notched: { true: "border-0 focus-within:border-0", false: "" }
    },
    compoundVariants: [
      { size: "small", iconLeft: !0, class: "pl-2" },
      { size: "normal", iconLeft: !0, class: "pl-3" },
      { size: "small", iconRight: !0, class: "pr-2" },
      { size: "normal", iconRight: !0, class: "pr-3" }
    ],
    defaultVariants: { variant: "outlined", size: "normal", disabled: !1, notched: !1 }
  }
), Ba = "w-full min-w-0 flex-1 border-0 bg-transparent py-2 font-sans text-inherit leading-5 outline-none placeholder:text-text-secondary disabled:cursor-not-allowed disabled:text-text-disabled", Oe = {
  outlined: "",
  filled: "relative top-[0.5px] group-focus-within:top-px",
  standard: "relative top-[0.5px] group-focus-within:top-px"
}, li = "mb-1 block font-sans text-13 font-medium text-text-secondary", oi = s("mt-1 font-sans text-13", ae.error.text), Aa = "absolute z-20 mt-2 max-h-64 w-full overflow-auto rounded-md border border-border-subtle bg-background-surface py-2 font-sans text-15 text-text-primary shadow-lg", Ea = {
  default: "text-text-primary",
  muted: "text-text-secondary",
  ...ge((e) => e.text),
  inverse: "text-misc-bg-white"
}, ni = {
  regular: "font-regular",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold"
}, Fa = {
  ...ni,
  semiBold: "font-semibold",
  light: "font-light",
  extraBold: "font-extrabold"
}, Ra = {
  none: "normal-case",
  capitalize: "capitalize",
  uppercase: "uppercase",
  lowercase: "lowercase"
}, si = {
  xs: "text-12 leading-14",
  sm: "text-13 leading-18",
  md: "text-15 leading-20",
  lg: "text-18 leading-22",
  xl: "text-24 leading-28"
}, di = {
  subtitle1: { size: "lg", weight: "medium" },
  subtitle2: { size: "md", weight: "medium" },
  body1: { size: "md", weight: "regular" },
  body2: { size: "sm", weight: "regular" },
  caption: { size: "xs", weight: "regular" },
  overline: { size: "xs", weight: "medium" }
}, ci = {
  h1: "text-46 leading-56",
  h2: "text-38 leading-42",
  h3: "text-28 leading-38",
  h4: "text-24 leading-28",
  h5: "text-18 leading-22",
  h6: "text-15 leading-20"
}, ui = {
  always: "underline",
  hover: "no-underline hover:underline focus-visible:underline",
  none: "no-underline"
};
function Wa({ level: e, variant: a = "default" } = {}) {
  return e ?? (a === "default" ? "h4" : a);
}
function Ie({
  size: e,
  variant: a = "body1",
  weight: r,
  tone: i = "default",
  textTransform: l = "none"
} = {}) {
  const o = di[a];
  return s(
    "font-sans",
    si[e ?? o.size],
    Fa[r ?? o.weight],
    Ea[i],
    Ra[l],
    // Overline stays uppercase even when another transform is requested.
    a === "overline" && "uppercase tracking-wider"
  );
}
function pi({
  level: e,
  variant: a,
  weight: r = "bold",
  tone: i = "default",
  textTransform: l = "none"
} = {}) {
  return s(
    "font-sans",
    ci[Wa({ level: e, variant: a })],
    Fa[r],
    Ea[i],
    Ra[l]
  );
}
function vi({ underline: e = "always", ...a } = {}) {
  return s(
    Ie(a),
    "rounded-sm underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current",
    ui[e]
  );
}
function fe({
  size: e,
  variant: a,
  weight: r,
  family: i,
  tone: l,
  textTransform: o,
  className: n,
  children: d,
  ...p
}) {
  return /* @__PURE__ */ t(
    "p",
    {
      className: s("m-0", Ie({ size: e, variant: a, weight: r, tone: l, textTransform: o }), n),
      ...p,
      children: d
    }
  );
}
function Pe({ fieldId: e, error: a, helperText: r, describedBy: i }) {
  const l = a ?? r, o = `${e}-${a ? "error" : "helper"}`;
  return {
    messageId: o,
    describedBy: [i, l && o].filter(Boolean).join(" ") || void 0
  };
}
function ke({ id: e, error: a, helperText: r }) {
  const i = a ?? r;
  return i ? /* @__PURE__ */ t(
    fe,
    {
      variant: "body2",
      tone: a ? "error" : "muted",
      id: e,
      role: a ? "alert" : void 0,
      "aria-live": "polite",
      className: s("leading-[inherit]", a ? oi : "mt-1"),
      children: i
    }
  ) : null;
}
function Ye({ width: e, accent: a, disabled: r, borderClass: i }) {
  const l = r ? "border-text-disabled" : i ?? ti[a];
  return /* @__PURE__ */ b(ce, { children: [
    /* @__PURE__ */ t(
      "span",
      {
        "aria-hidden": "true",
        className: s(
          "absolute bottom-0 left-0 top-0 w-3 rounded-l-md border-b border-l border-t group-focus-within:border-b-2 group-focus-within:border-l-2 group-focus-within:border-t-2",
          l
        )
      }
    ),
    /* @__PURE__ */ t(
      "span",
      {
        "aria-hidden": "true",
        className: s("absolute bottom-0 left-3 right-3 border-b group-focus-within:border-b-2", l)
      }
    ),
    /* @__PURE__ */ t(
      "span",
      {
        "aria-hidden": "true",
        className: s(
          "absolute bottom-0 right-0 top-0 rounded-r-md border-b border-r border-t group-focus-within:border-b-2 group-focus-within:border-r-2 group-focus-within:border-t-2",
          l
        ),
        style: { left: 12 + e }
      }
    )
  ] });
}
const ja = (e, a) => ({
  "aria-hidden": e || void 0,
  role: e ? void 0 : "img",
  "aria-label": a
});
function he({ required: e, className: a, children: r, ref: i, ...l }) {
  return /* @__PURE__ */ b("label", { ref: i, className: s(li, a), ...l, children: [
    r,
    e && /* @__PURE__ */ t("span", { className: s("ml-1", ae.error.text), ...ja(!0), children: "*" })
  ] });
}
function Ma({
  inputProps: e,
  appearance: a,
  accent: r,
  size: i,
  label: l,
  error: o,
  floating: n,
  focused: d,
  iconLeft: p,
  iconRight: u,
  trailingAction: f
}) {
  const { id: c, disabled: m, required: $, placeholder: h, className: w } = e, g = re(null), [k, x] = j(), D = n || !h, z = !!(l && a === "standard" && n && D), I = !!(l && n && a === "outlined"), B = I && k !== void 0, S = Je({ disabled: m, error: o, active: d, accent: r }), N = Oe[a], L = s(
    "inline-flex size-5 shrink-0 items-center justify-center text-text-secondary [&_svg]:size-5",
    N
  );
  return le(() => {
    if (!l || !n || a !== "outlined") return;
    const y = g.current?.offsetWidth;
    y && x(y);
  }, [a, n, l, $]), /* @__PURE__ */ b(ce, { children: [
    z && /* @__PURE__ */ t(
      he,
      {
        ref: g,
        htmlFor: c,
        required: $,
        className: s("absolute left-0 top-0 z-10 mb-0 pl-4", S),
        children: l
      }
    ),
    /* @__PURE__ */ b(
      "div",
      {
        className: s(
          Qe({
            variant: a,
            size: typeof i == "number" ? "normal" : i,
            disabled: m,
            iconLeft: !!p,
            iconRight: !!(u || f),
            notched: B
          }),
          "group",
          I && "mt-2 bg-background-surface",
          l && n && a === "standard" && "mt-2",
          !m && Ia[r]
        ),
        children: [
          B && k !== void 0 && /* @__PURE__ */ t(Ye, { width: k, accent: r, disabled: m }),
          l && !z && /* @__PURE__ */ t(
            he,
            {
              ref: g,
              htmlFor: c,
              required: $,
              className: s(
                Xe({ appearance: a, floating: n, visible: D, iconLeft: !!p, size: i }),
                S
              ),
              children: l
            }
          ),
          p && /* @__PURE__ */ t("span", { "aria-hidden": "true", className: L, children: p }),
          /* @__PURE__ */ t(
            "input",
            {
              ...e,
              className: s(
                Ba,
                !n && N,
                a === "filled" && n && l && "self-stretch py-0 pt-[18px]",
                I && "relative z-20",
                w
              )
            }
          ),
          f || u && /* @__PURE__ */ t("span", { "aria-hidden": "true", className: L, children: u })
        ]
      }
    )
  ] });
}
function pt({
  className: e,
  error: a,
  helperText: r,
  iconLeft: i,
  iconRight: l,
  label: o,
  variant: n = "default",
  tone: d = "primary",
  size: p = "normal",
  onChange: u,
  onSelect: f,
  options: c,
  value: m,
  defaultValue: $,
  id: h,
  "aria-describedby": w,
  onFocus: g,
  onBlur: k,
  onKeyDown: x,
  ...D
}) {
  const z = ie(), I = re(null), { appearance: B, accent: S } = Fe(n === "default" ? "outlined" : n, d, a), N = h ?? z, L = `${N}-options`, { messageId: y, describedBy: T } = Pe({
    fieldId: N,
    error: a,
    helperText: r,
    describedBy: w
  }), [P, M] = j(() => String(m ?? $ ?? "")), [F, U] = j(!1), [K, X] = j(!1), [_, q] = j(0), R = m ?? P, O = R.length > 0, A = R.trim().length > 0, W = F && A, J = R.toLowerCase(), G = K && A ? c.filter((v) => v.toLowerCase().includes(J)) : [], te = (v) => {
    M(v), X(!1), f(v);
  };
  return /* @__PURE__ */ b(
    "div",
    {
      className: s("relative w-full max-w-sm font-sans", e),
      onBlur: (v) => {
        v.currentTarget.contains(v.relatedTarget) || U(!1);
      },
      children: [
        /* @__PURE__ */ t(
          Ma,
          {
            appearance: B,
            accent: S,
            size: p,
            label: o,
            error: a,
            floating: O,
            focused: F,
            iconLeft: i,
            iconRight: l,
            inputProps: {
              ...D,
              ref: I,
              size: typeof p == "number" ? p : void 0,
              id: N,
              type: "text",
              role: "combobox",
              "aria-autocomplete": "list",
              "aria-expanded": G.length > 0,
              "aria-controls": L,
              "aria-activedescendant": G[_] ? `${L}-${_}` : void 0,
              "aria-describedby": T,
              "aria-invalid": a ? !0 : D["aria-invalid"],
              value: R,
              onChange: (v) => {
                M(v.target.value), X(!0), q(0), u?.(v);
              },
              onFocus: (v) => {
                U(!0), X(!0), g?.(v);
              },
              onBlur: (v) => {
                X(!1), k?.(v);
              },
              onKeyDown: ii({
                options: G,
                activeIndex: _,
                setActiveIndex: q,
                setOpen: X,
                onSelect: te,
                onKeyDown: x
              })
            },
            trailingAction: W && /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                disabled: D.disabled,
                "aria-label": "Clear input",
                className: s(
                  "inline-flex size-5 items-center justify-center text-text-secondary [&_svg]:size-4",
                  Oe[B]
                ),
                onMouseDown: (v) => v.preventDefault(),
                onClick: () => {
                  te(""), I.current?.focus();
                },
                children: /* @__PURE__ */ t(or, { className: "size-4", "aria-hidden": "true" })
              }
            )
          }
        ),
        G.length > 0 && /* @__PURE__ */ t("ul", { id: L, role: "listbox", className: s(Aa, "relative"), children: G.map((v, C) => /* @__PURE__ */ t(
          "li",
          {
            id: `${L}-${C}`,
            role: "option",
            "aria-selected": _ === C,
            className: s(
              "cursor-pointer px-4 py-2 hover:bg-action-hover",
              _ === C && "bg-action-selected"
            ),
            onMouseDown: (V) => V.preventDefault(),
            onClick: () => te(v),
            children: v
          },
          v
        )) }),
        /* @__PURE__ */ t(ke, { id: y, error: a, helperText: r })
      ]
    }
  );
}
function fi({ name: e, sizePx: a }) {
  const r = e.trim().split(/\s+/u).filter(Boolean), i = r.length > 1 ? `${We(r[0])}${We(r[r.length - 1])}` : We(r[0]);
  return /* @__PURE__ */ t(
    "span",
    {
      "aria-hidden": "true",
      className: "flex size-full items-center justify-center rounded-full bg-action-selected font-bold text-palette-primary-main",
      style: { fontSize: Math.round(a * 0.4) },
      children: i
    }
  );
}
function We(e) {
  return Array.from(e ?? "")[0]?.toLocaleUpperCase() ?? "";
}
function mi({ src: e, fallback: a, ...r }) {
  return e ? /* @__PURE__ */ t(gi, { src: e, fallback: a, ...r }, e) : /* @__PURE__ */ t(ce, { children: a });
}
function gi({ src: e, fallback: a, onError: r, ...i }) {
  const [l, o] = j(!1);
  return l ? /* @__PURE__ */ t(ce, { children: a }) : /* @__PURE__ */ t(
    "img",
    {
      ...i,
      src: e,
      onError: (n) => {
        o(!0), r?.(n);
      }
    }
  );
}
const yi = { sm: 32, md: 42, lg: 56, xl: 72, xxl: 96 };
function vt({
  name: e = "User",
  imageUrl: a,
  size: r = "md",
  status: i,
  onClick: l,
  className: o,
  style: n,
  "aria-label": d,
  ...p
}) {
  const u = yi[r], f = d ?? (l ? `${e}'s profile` : e), c = /* @__PURE__ */ b(ce, { children: [
    /* @__PURE__ */ t(
      mi,
      {
        src: a,
        alt: "",
        className: "size-full rounded-full object-cover",
        fallback: /* @__PURE__ */ t(fi, { name: e, sizePx: u })
      }
    ),
    i && /* @__PURE__ */ t(
      "span",
      {
        "aria-hidden": "true",
        className: s(
          "absolute bottom-0 right-0 rounded-full border-2 border-background-surface",
          i === "online" ? "bg-palette-success-main" : "bg-gray-100"
        ),
        style: { width: Math.round(u * 0.3), height: Math.round(u * 0.3) }
      }
    )
  ] }), m = s(
    "relative inline-flex shrink-0 rounded-full",
    l && "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
    o
  ), $ = { ...n, width: u, height: u };
  return l ? /* @__PURE__ */ t("button", { ...p, type: "button", "aria-label": f, onClick: l, className: m, style: $, children: c }) : /* @__PURE__ */ t("span", { ...p, role: "img", "aria-label": f, className: m, style: $, children: c });
}
function ft({
  children: e,
  badgeContent: a,
  tone: r = "primary",
  variant: i = "standard",
  max: l = 99,
  showZero: o = !1,
  invisible: n = !1,
  anchorOrigin: d = { vertical: "top", horizontal: "right" },
  overlap: p = "rectangular",
  className: u,
  ...f
}) {
  const c = n || i === "standard" && (a == null || a === 0 && !o), m = typeof a == "number" && a > l ? `${l}+` : a, $ = p === "circular" ? "10%" : "0%", h = ae[r];
  return /* @__PURE__ */ b("span", { ...f, className: s("relative inline-flex shrink-0", u), children: [
    e,
    !c && /* @__PURE__ */ t(
      "span",
      {
        "aria-hidden": "true",
        className: s(
          "absolute z-10 inline-flex items-center justify-center rounded-full font-sans text-12 font-semibold ring-1 ring-background-surface",
          h.default,
          h.defaultText,
          i === "dot" ? "size-2" : "min-h-5 min-w-5 px-1"
        ),
        style: {
          [d.vertical]: $,
          [d.horizontal]: $,
          transform: `translate(${d.horizontal === "right" ? "50%" : "-50%"}, ${d.vertical === "top" ? "-50%" : "50%"})`
        },
        children: i === "standard" ? m : null
      }
    )
  ] });
}
function mt({ open: e, children: a, className: r, ...i }) {
  return e ? /* @__PURE__ */ t(
    "div",
    {
      ...i,
      className: s("fixed inset-0 z-40 flex items-center justify-center bg-backdrop-overlay", r),
      children: a
    }
  ) : null;
}
function gt({
  children: e,
  separator: a = "/",
  className: r,
  "aria-label": i = "Breadcrumb",
  ...l
}) {
  const o = Ke.toArray(e);
  return /* @__PURE__ */ t("nav", { ...l, "aria-label": i, className: s("font-sans text-15", r), children: /* @__PURE__ */ t("ol", { className: "m-0 flex list-none flex-wrap items-center gap-2 p-0", children: o.map((n, d) => /* @__PURE__ */ b("li", { className: "flex items-center gap-2", children: [
    d > 0 && /* @__PURE__ */ t("span", { "aria-hidden": "true", className: "text-text-secondary", children: a }),
    n
  ] }, d)) }) });
}
const $i = Ga(
  "inline-flex box-border items-center justify-center rounded-md font-sans font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current",
  {
    variants: {
      size: {
        // "default" preserves the medium size.
        default: "min-h-11 gap-2 px-4 text-15",
        sm: "min-h-9 gap-1.5 px-3 text-13",
        md: "min-h-11 gap-2 px-4 text-15",
        lg: "min-h-12 gap-2.5 px-6 text-18"
      },
      shape: { rectangle: "rounded-md", pill: "rounded-full" },
      width: { default: "w-auto", auto: "w-auto", sm: "w-32", md: "w-48", lg: "w-64", full: "w-full" }
    },
    defaultVariants: { size: "md", shape: "rectangle", width: "default" }
  }
);
function Va({
  className: e,
  label: a,
  iconLeft: r,
  iconRight: i,
  size: l = "md",
  width: o = "default",
  variant: n = "default",
  tone: d = "primary",
  outline: p = !1,
  shape: u = "rectangle",
  children: f,
  ...c
}) {
  const m = oe(n, d), $ = p ? "outline" : ue[n];
  return /* @__PURE__ */ b(
    "button",
    {
      className: s($i({ size: l, width: o, shape: u }), ee[m][$], e),
      "data-size": l,
      "data-variant": n,
      "data-tone": m,
      "data-width": o,
      "data-shape": u,
      "data-outline": p,
      ...c,
      children: [
        r && /* @__PURE__ */ t("span", { className: "inline-flex size-5 shrink-0 items-center justify-center", "aria-hidden": "true", children: r }),
        f ?? a,
        i && /* @__PURE__ */ t("span", { className: "inline-flex size-5 shrink-0 items-center justify-center", "aria-hidden": "true", children: i })
      ]
    }
  );
}
const bi = {
  horizontal: "[&>button:not(:first-child)]:rounded-l-none [&>button:not(:last-child)]:rounded-r-none",
  vertical: "flex-col [&>button:not(:first-child)]:rounded-t-none [&>button:not(:last-child)]:rounded-b-none"
};
function yt({
  orientation: e = "horizontal",
  className: a,
  children: r,
  "aria-label": i,
  ...l
}) {
  return /* @__PURE__ */ t(
    "div",
    {
      ...l,
      role: "group",
      "aria-label": i,
      className: s("inline-flex", bi[e], a),
      children: r
    }
  );
}
function Ua(e) {
  return (a) => {
    a.key !== "Enter" && a.key !== " " || (a.preventDefault(), e(a));
  };
}
function Ze({
  level: e,
  variant: a = "default",
  weight: r = "bold",
  family: i,
  tone: l = "default",
  textTransform: o = "none",
  className: n,
  children: d,
  ...p
}) {
  const u = Wa({ level: e, variant: a });
  return /* @__PURE__ */ t(
    u,
    {
      className: s(
        "m-0",
        pi({ level: e, variant: a, weight: r, tone: l, textTransform: o }),
        n
      ),
      ...p,
      children: d
    }
  );
}
const hi = {
  default: "size-10",
  sm: "size-8",
  md: "size-10",
  lg: "size-12"
}, xi = {
  default: "bg-text-primary text-background-surface enabled:hover:opacity-85 focus-visible:outline-text-primary",
  primary: "",
  secondary: "",
  label: "bg-action-hover text-text-primary enabled:hover:opacity-80",
  outline: "border border-border-subtle bg-background-surface text-text-primary enabled:hover:bg-action-hover",
  text: "bg-transparent text-text-primary enabled:hover:bg-action-hover"
};
function ea({
  children: e,
  className: a,
  size: r = "md",
  shape: i = "circular",
  variant: l = "text",
  tone: o,
  type: n = "button",
  ...d
}) {
  const p = ue[l], u = oe(l, o ?? "primary"), c = o !== void 0 || l === "primary" || l === "secondary" ? ee[u][p] : xi[l];
  return /* @__PURE__ */ t(
    "button",
    {
      ...d,
      type: n,
      className: s(
        "inline-flex shrink-0 items-center justify-center p-0 transition-colors disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current",
        hi[r],
        i === "circular" ? "rounded-full" : "rounded-md",
        c,
        a
      ),
      "data-size": r,
      "data-shape": i,
      "data-variant": l,
      "data-tone": o ?? (l === "primary" || l === "secondary" ? u : void 0),
      children: /* @__PURE__ */ t("span", { className: "inline-flex size-5 items-center justify-center", "aria-hidden": "true", children: e })
    }
  );
}
const Pi = {
  default: "max-w-xl",
  auto: "max-w-fit",
  sm: "max-w-sm",
  md: "max-w-xl",
  lg: "max-w-3xl",
  full: "max-w-none"
}, ma = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';
function aa({
  open: e,
  onClose: a,
  title: r,
  ariaLabel: i,
  description: l,
  children: o,
  size: n = "md",
  closeOnBackdrop: d = !0,
  showCloseButton: p = !0,
  closeButtonLabel: u = "Close dialog",
  className: f,
  panelClassName: c,
  titleClassName: m,
  headerClassName: $,
  contentClassName: h,
  closeButtonClassName: w,
  ...g
}) {
  const k = ie(), x = ie(), D = re(null), z = re(a);
  return z.current = a, le(() => {
    if (!e) return;
    const I = document.activeElement, B = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const S = D.current;
    (S?.querySelectorAll(ma)?.[0] ?? S)?.focus();
    const L = (y) => {
      if (y.key === "Escape") {
        y.preventDefault(), z.current();
        return;
      }
      if (y.key !== "Tab" || !S) return;
      const T = Array.from(S.querySelectorAll(ma)).filter(
        (F) => !F.hasAttribute("hidden") && F.getAttribute("aria-hidden") !== "true"
      ), P = T[0], M = T[T.length - 1];
      P ? y.shiftKey && (document.activeElement === P || document.activeElement === S) ? (y.preventDefault(), M?.focus()) : !y.shiftKey && document.activeElement === M && (y.preventDefault(), P.focus()) : (y.preventDefault(), S.focus());
    };
    return document.addEventListener("keydown", L), () => {
      document.removeEventListener("keydown", L), document.body.style.overflow = B, I instanceof HTMLElement && I.isConnected && I.focus();
    };
  }, [e]), !e || typeof document > "u" ? null : sr(
    /* @__PURE__ */ t(
      "div",
      {
        className: s(
          "fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-backdrop-overlay p-4 sm:p-6",
          f
        ),
        onMouseDown: (I) => {
          d && I.target === I.currentTarget && (I.preventDefault(), a());
        },
        children: /* @__PURE__ */ b(
          "div",
          {
            ...g,
            ref: D,
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": r !== void 0 ? k : void 0,
            "aria-label": r === void 0 ? i : void 0,
            "aria-describedby": l != null ? x : void 0,
            tabIndex: -1,
            className: s(
              "relative my-auto w-full rounded-md border border-border-subtle bg-background-surface p-5 text-text-primary shadow-xl outline-none sm:p-6",
              Pi[n],
              c
            ),
            children: [
              (r !== void 0 || p) && /* @__PURE__ */ b("div", { className: s("mb-4 flex items-start justify-between gap-4", $), children: [
                r !== void 0 && /* @__PURE__ */ t(
                  Ze,
                  {
                    level: "h2",
                    weight: "semibold",
                    id: k,
                    className: s("min-w-0 text-20 leading-[inherit]", m),
                    children: r
                  }
                ),
                p && /* @__PURE__ */ t(
                  ea,
                  {
                    onClick: a,
                    "aria-label": u,
                    className: s("ml-auto size-9", w),
                    children: /* @__PURE__ */ t(Ee, { className: "size-5" })
                  }
                )
              ] }),
              l != null && /* @__PURE__ */ t(fe, { tone: "muted", id: x, className: "mb-4 leading-[inherit]", children: l }),
              /* @__PURE__ */ t("div", { className: h, children: o })
            ]
          }
        )
      }
    ),
    document.body
  );
}
const pe = (e) => e.id || e.src, je = (e, a) => e.alt.trim() || `Product image ${a + 1}`, ye = "inline-flex size-8 shrink-0 items-center justify-center rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-45";
function ki(e, a) {
  if (!Number.isInteger(e))
    throw new RangeError("Carousel initialIndex must be a finite integer.");
  return Math.min(Math.max(e, 0), Math.max(a - 1, 0));
}
function $t({
  images: e,
  className: a,
  likeButton: r = !0,
  variant: i = "outline",
  tone: l = "primary",
  initialIndex: o = 0,
  onImageChange: n,
  showThumbnails: d = !0,
  thumbnailsPosition: p = "bottom",
  showIndicators: u = !0,
  ariaLabel: f = "Product image gallery",
  ofText: c = "of",
  breakpoint: m = "desktop",
  openOnClick: $ = !0
}) {
  const [h, w] = j(() => ki(o, e.length)), [g, k] = j(!1), [x, D] = j(0), [z, I] = j({}), [B, S] = j({}), N = Math.min(h, Math.max(0, e.length - 1)), L = e[N], y = p === "bottom" ? 8 : 5, T = m === "mobile", P = T ? "10rem" : m === "tablet" ? "15rem" : "25rem", M = {
    "--carousel-thumb-size": T ? "3.25rem" : m === "tablet" ? "3.75rem" : "4.5rem"
  }, F = i === "primary" || i === "secondary", U = oe(i, l), K = ue[i], X = s(me[U], "focus-visible:outline-current"), _ = F ? s("bg-background-surface hover:bg-action-hover", X) : ee[U][K], q = F ? "border border-border-subtle bg-background-surface text-text-primary" : ee[U][K];
  if (le(() => {
    w((v) => Math.min(v, Math.max(e.length - 1, 0))), D((v) => Math.min(v, Math.max(e.length - y, 0))), e.length || k(!1);
  }, [e.length, y]), !L)
    return /* @__PURE__ */ t(
      "div",
      {
        className: s("rounded-md px-4 py-6 text-center font-sans text-13", q, a),
        "data-variant": i,
        "data-tone": U,
        children: "No product images available."
      }
    );
  const R = (v) => D((C) => v < C ? v : v >= C + y ? v - y + 1 : C), O = (v) => {
    const C = (v + e.length) % e.length;
    w(C), R(C), n?.(C, e[C]);
  }, A = (v) => {
    const C = getComputedStyle(v), V = {};
    for (const Q of C)
      Q.startsWith("--") && (V[Q] = C.getPropertyValue(Q));
    S(V), v.focus(), R(N), k(!0);
  }, W = s(
    "min-w-0",
    d && p !== "bottom" && !T && (p === "left" ? "grid grid-cols-[var(--carousel-thumb-size)_minmax(0,1fr)] gap-4" : "grid grid-cols-[minmax(0,1fr)_var(--carousel-thumb-size)] gap-4")
  ), J = p === "bottom" ? { gridTemplateColumns: `repeat(${Math.min(y, e.length)}, var(--carousel-thumb-size))` } : { gridTemplateRows: `repeat(${Math.min(y, e.length)}, var(--carousel-thumb-size))` }, G = (v, C = !1) => {
    if (!d || T || p !== v) return null;
    const V = C ? x : 0, Q = e.length - y + 1, Y = /* @__PURE__ */ t(
      "div",
      {
        className: s("grid gap-2.5 overflow-hidden p-1", v === "bottom" ? "justify-center" : "content-start"),
        style: J,
        children: e.slice(V, V + y).map((Z, ta) => {
          const we = V + ta, Ce = !C && $ && e.length > y && ta === y - 1;
          return /* @__PURE__ */ b(
            "button",
            {
              type: "button",
              className: s(
                "relative aspect-square w-full overflow-hidden rounded-md border border-border-subtle bg-background-surface p-0 leading-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
                X,
                !Ce && N === we && "border-current ring-2 ring-current ring-offset-2 ring-offset-background-surface"
              ),
              "aria-label": Ce ? `Open image gallery (${Q} more)` : `Select ${je(Z, we)}`,
              "aria-current": !Ce && N === we ? "true" : void 0,
              onClick: (Ja) => {
                Ce ? A(Ja.currentTarget) : O(we);
              },
              children: [
                /* @__PURE__ */ t(
                  "img",
                  {
                    src: Z.thumbnailSrc || Z.src,
                    alt: "",
                    "aria-hidden": "true",
                    className: "block size-full object-cover"
                  }
                ),
                Ce && /* @__PURE__ */ t("span", { className: "absolute inset-0 flex items-center justify-center bg-backdrop-overlay", children: /* @__PURE__ */ b("span", { className: "rounded-md bg-background-surface px-2 py-1 text-13 font-semibold text-text-primary", children: [
                  "+",
                  Q
                ] }) })
              ]
            },
            `${pe(Z)}-${we}`
          );
        })
      }
    );
    return C ? /* @__PURE__ */ b(
      "div",
      {
        className: s(
          "grid items-center gap-2.5",
          v === "bottom" ? "grid-cols-[auto_minmax(0,1fr)_auto]" : "content-start"
        ),
        children: [
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: s(ye, _, "justify-self-center"),
              "aria-label": "Previous thumbnails",
              disabled: x <= 0,
              onClick: () => D((Z) => Math.max(0, Z - 1)),
              children: v === "bottom" ? /* @__PURE__ */ t(la, { className: "size-4" }) : /* @__PURE__ */ t(wa, { className: "size-4" })
            }
          ),
          Y,
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: s(ye, _, "justify-self-center"),
              "aria-label": "Next thumbnails",
              disabled: x + y >= e.length,
              onClick: () => D((Z) => Math.min(e.length - y, Z + 1)),
              children: v === "bottom" ? /* @__PURE__ */ t(oa, { className: "size-4" }) : /* @__PURE__ */ t(_e, { className: "size-4" })
            }
          )
        ]
      }
    ) : Y;
  }, te = (v = !1) => /* @__PURE__ */ b(
    "div",
    {
      className: "relative flex w-full min-w-0 items-center justify-center overflow-hidden rounded-md border border-border-subtle bg-background-surface",
      style: { height: P },
      children: [
        L.badge && /* @__PURE__ */ t(
          "span",
          {
            className: s(
              "absolute left-4 top-4 z-10 rounded-md px-2 py-1 text-12 font-semibold text-misc-bg-white",
              ee[U].default
            ),
            children: L.badge
          }
        ),
        r && L.likeButton !== !1 && /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            className: s(
              ye,
              z[pe(L)] ? ee.error.label : _,
              "absolute right-4 top-4 z-10 rounded-full"
            ),
            "aria-label": z[pe(L)] ? "Remove from favorites" : "Add to favorites",
            "aria-pressed": !!z[pe(L)],
            onClick: () => I((C) => ({ ...C, [pe(L)]: !C[pe(L)] })),
            children: /* @__PURE__ */ t(nr, { className: "size-6", "aria-hidden": "true" })
          }
        ),
        /* @__PURE__ */ t(
          "img",
          {
            src: L.src,
            alt: je(L, N),
            className: s("block size-full object-cover", !v && $ && "cursor-zoom-in"),
            ...!v && $ ? {
              role: "button",
              "aria-label": `Open image gallery: ${je(L, N)}`,
              tabIndex: 0,
              onClick: (C) => A(C.currentTarget),
              onKeyDown: Ua(
                (C) => A(C.currentTarget)
              )
            } : {}
          }
        ),
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            "aria-label": "Previous image",
            className: s(ye, _, "absolute left-4 top-1/2 -translate-y-1/2"),
            onClick: () => O(N - 1),
            children: /* @__PURE__ */ t(la, { className: "size-4", "aria-hidden": "true" })
          }
        ),
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            "aria-label": "Next image",
            className: s(ye, _, "absolute right-4 top-1/2 -translate-y-1/2"),
            onClick: () => O(N + 1),
            children: /* @__PURE__ */ t(oa, { className: "size-4", "aria-hidden": "true" })
          }
        )
      ]
    }
  );
  return /* @__PURE__ */ b(
    "section",
    {
      "aria-label": f,
      className: s("grid w-full min-w-0 gap-4 rounded-md p-6 font-sans", q, a),
      "data-variant": i,
      "data-tone": U,
      style: M,
      children: [
        /* @__PURE__ */ b("div", { className: W, children: [
          G("left"),
          te(),
          G("right")
        ] }),
        !T && (u || d && p === "bottom") && /* @__PURE__ */ b("div", { className: "grid gap-2 rounded-md border border-border-subtle p-4", children: [
          u && /* @__PURE__ */ t("div", { className: "flex items-center justify-center gap-2", children: e.map((v, C) => /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              "aria-label": `Go to image ${C + 1}`,
              "aria-current": N === C ? "true" : void 0,
              className: s(
                "size-2.5 rounded-full border border-border-subtle p-0",
                N === C ? ee[U].default : "bg-background-surface"
              ),
              onClick: () => O(C)
            },
            `${pe(v)}-${C}`
          )) }),
          G("bottom")
        ] }),
        /* @__PURE__ */ b(
          aa,
          {
            open: g,
            onClose: () => k(!1),
            title: `Image gallery: ${N + 1} ${c} ${e.length}`,
            closeButtonLabel: "Close image gallery",
            className: "z-[1000] p-4 sm:p-4",
            panelClassName: s(
              "grid max-h-[90dvh] grid-rows-[auto_minmax(0,1fr)] overflow-hidden p-0 font-sans sm:p-0",
              m === "tablet" ? "max-w-3xl" : T ? "max-h-dvh max-w-none" : "max-w-5xl"
            ),
            headerClassName: "mb-0 items-center border-b border-border-subtle p-4",
            titleClassName: "text-24 font-medium leading-28",
            closeButtonClassName: s(ye, _),
            contentClassName: s("grid gap-4 overflow-auto p-4", T && "gap-2 p-2"),
            style: { ...B, ...M },
            children: [
              /* @__PURE__ */ b("div", { className: W, children: [
                G("left", !0),
                te(!0),
                G("right", !0)
              ] }),
              G("bottom", !0)
            ]
          }
        )
      ]
    }
  );
}
const wi = {
  default: "size-5",
  sm: "size-4",
  md: "size-5",
  lg: "size-6"
}, Ci = {
  default: "size-3.5",
  sm: "size-3",
  md: "size-3.5",
  lg: "size-4"
}, Ti = {
  default: "size-2",
  sm: "size-1.5",
  md: "size-2",
  lg: "size-2.5"
}, Ka = {
  default: "text-15",
  sm: "text-13",
  md: "text-15",
  lg: "text-18"
};
function ra({
  inputProps: e,
  label: a,
  helperText: r,
  size: i,
  variant: l,
  tone: o,
  className: n,
  controlClassName: d,
  inputClassName: p,
  rounded: u,
  indicator: f,
  children: c
}) {
  const m = ie(), $ = e.id ?? m, h = l ? oe(l, o) : o, w = l ? ue[l] : "default", g = e.disabled, { messageId: k, describedBy: x } = Pe({
    fieldId: $,
    helperText: r,
    describedBy: e["aria-describedby"]
  }), D = /* @__PURE__ */ b(
    "label",
    {
      htmlFor: $,
      className: s(
        "inline-flex items-center gap-2 font-sans text-text-primary",
        Ka[i],
        g ? "cursor-not-allowed opacity-45" : "cursor-pointer",
        n
      ),
      "data-size": i,
      "data-variant": l,
      "data-tone": h,
      children: [
        /* @__PURE__ */ b("span", { className: s("relative inline-flex shrink-0", d ?? wi[i]), children: [
          /* @__PURE__ */ t(
            "input",
            {
              ...e,
              id: $,
              "aria-describedby": x,
              className: s(
                "peer size-full cursor-[inherit] appearance-none border border-border-subtle bg-background-surface transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current",
                u,
                p
              )
            }
          ),
          /* @__PURE__ */ t(
            "span",
            {
              "aria-hidden": "true",
              className: s(
                "pointer-events-none absolute inset-0 hidden items-center justify-center border border-transparent peer-checked:flex",
                u,
                ee[h][w]
              ),
              children: f
            }
          ),
          c
        ] }),
        a
      ]
    }
  );
  return r ? /* @__PURE__ */ b("div", { className: "inline-flex flex-col", children: [
    D,
    /* @__PURE__ */ t(ke, { id: k, helperText: r })
  ] }) : D;
}
function bt({
  label: e,
  helperText: a,
  className: r,
  inputClassName: i,
  size: l = "md",
  tone: o = "primary",
  ...n
}) {
  return /* @__PURE__ */ t(
    ra,
    {
      label: e,
      helperText: a,
      className: r,
      inputClassName: i,
      size: l,
      tone: o,
      rounded: "rounded-sm",
      indicator: /* @__PURE__ */ t(qe, { className: Ci[l] }),
      inputProps: { ...n, type: "checkbox" }
    }
  );
}
function ht({
  label: e,
  variant: a = "default",
  tone: r = "primary",
  size: i = "md",
  icon: l,
  onClick: o,
  onDelete: n,
  deleteLabel: d,
  disabled: p = !1,
  className: u,
  ...f
}) {
  const c = oe(a, r), m = /* @__PURE__ */ b(ce, { children: [
    l && /* @__PURE__ */ t("span", { "aria-hidden": "true", className: "inline-flex size-4 shrink-0", children: l }),
    /* @__PURE__ */ t("span", { children: e })
  ] }), $ = "inline-flex items-center gap-1.5 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed";
  return /* @__PURE__ */ b(
    "span",
    {
      ...f,
      className: s(
        "inline-flex items-center gap-1 rounded-full font-sans font-semibold",
        i === "sm" ? "min-h-6 px-2 text-12" : "min-h-8 px-3 text-13",
        ee[c][ue[a]],
        !p && (o || n) && "transition-opacity hover:opacity-85",
        p && "opacity-45",
        u
      ),
      "data-tone": c,
      "data-variant": a,
      children: [
        o ? /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            disabled: p,
            onClick: o,
            onKeyUp: (h) => {
              n && (h.key === "Delete" || h.key === "Backspace") && (h.preventDefault(), n());
            },
            className: $,
            children: m
          }
        ) : /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1.5", children: m }),
        n && /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            disabled: p,
            "aria-label": d ?? `Remove ${e}`,
            onClick: n,
            className: s($, "justify-center"),
            children: /* @__PURE__ */ t(Ee, { "aria-hidden": "true", className: "size-4" })
          }
        )
      ]
    }
  );
}
function xt({
  orientation: e = "horizontal",
  variant: a = "fullWidth",
  tone: r,
  flexItem: i = !1,
  textAlign: l = "center",
  component: o,
  children: n,
  className: d,
  role: p,
  ...u
}) {
  const f = e === "vertical", c = n != null && o === "hr" ? "div" : o ?? (f || n != null ? "div" : "hr"), m = r ? ae[r].mainBorder : "border-border-subtle", $ = f ? a === "middle" ? "my-4" : a === "inset" ? "mt-4" : "" : a === "middle" ? "mx-4" : a === "inset" ? "ml-16" : "", h = s(f ? "border-l" : "border-t", m);
  return /* @__PURE__ */ t(
    c,
    {
      ...u,
      role: p ?? (n != null ? "presentation" : c === "hr" ? void 0 : "separator"),
      "aria-orientation": n == null && f ? "vertical" : void 0,
      className: s(
        "box-border border-0",
        $,
        n != null ? s("flex items-center gap-3", f && "flex-col") : h,
        f && (i ? "self-stretch" : "h-full"),
        d
      ),
      children: n != null ? /* @__PURE__ */ b(ce, { children: [
        /* @__PURE__ */ t("span", { "aria-hidden": "true", className: s("flex-1", h, l === "left" && "max-w-4") }),
        n,
        /* @__PURE__ */ t("span", { "aria-hidden": "true", className: s("flex-1", h, l === "right" && "max-w-4") })
      ] }) : void 0
    }
  );
}
function Pt({
  className: e,
  inputClassName: a,
  label: r,
  helperText: i,
  error: l,
  variant: o = "outlined",
  tone: n = "primary",
  size: d = "normal",
  iconLeft: p,
  iconRight: u,
  outsideIconLeft: f,
  outsideIconRight: c,
  handleActions: m,
  id: $,
  type: h = "text",
  "aria-describedby": w,
  onFocus: g,
  onBlur: k,
  onChange: x,
  value: D,
  defaultValue: z,
  disabled: I,
  required: B,
  ...S
}) {
  const N = ie(), L = $ ?? N, [y, T] = j(!1), [P, M] = j(z ?? ""), F = String(D ?? P).length > 0, { appearance: U, accent: K } = Fe(o, n, l), { messageId: X, describedBy: _ } = Pe({
    fieldId: L,
    error: l,
    helperText: i,
    describedBy: w
  }), q = (R) => m ? /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      disabled: I,
      onClick: m,
      className: s(
        "inline-flex min-w-[26px] items-center justify-center self-stretch disabled:opacity-45 [&_svg]:size-[26px]",
        me[K]
      ),
      "aria-label": `${r ?? "Input"} action`,
      children: R
    }
  ) : /* @__PURE__ */ t(
    "span",
    {
      "aria-hidden": "true",
      className: s(
        "inline-flex min-w-[26px] items-center justify-center self-stretch [&_svg]:size-[26px]",
        me[K]
      ),
      children: R
    }
  );
  return /* @__PURE__ */ b("div", { className: s("w-full max-w-sm font-sans", e), children: [
    /* @__PURE__ */ b("div", { className: "flex items-stretch gap-2", children: [
      f && q(f),
      /* @__PURE__ */ t("div", { className: "relative min-w-0 flex-1", children: /* @__PURE__ */ t(
        Ma,
        {
          appearance: U,
          accent: K,
          size: d,
          label: r,
          error: l,
          floating: F,
          focused: y,
          iconLeft: p,
          iconRight: u,
          inputProps: {
            ...S,
            id: L,
            type: h,
            disabled: I,
            required: B,
            value: D,
            defaultValue: z,
            "aria-describedby": _,
            "aria-invalid": l ? !0 : S["aria-invalid"],
            className: a,
            onFocus: (R) => {
              T(!0), g?.(R);
            },
            onBlur: (R) => {
              T(!1), k?.(R);
            },
            onChange: (R) => {
              M(R.target.value), x?.(R);
            }
          }
        }
      ) }),
      c && q(c)
    ] }),
    /* @__PURE__ */ t(ke, { id: X, error: l, helperText: i })
  ] });
}
function kt({
  label: e,
  helperText: a,
  className: r,
  inputClassName: i,
  size: l = "md",
  tone: o = "primary",
  ...n
}) {
  return /* @__PURE__ */ t(
    ra,
    {
      label: e,
      helperText: a,
      className: r,
      inputClassName: i,
      size: l,
      tone: o,
      rounded: "rounded-full",
      indicator: /* @__PURE__ */ t("span", { className: s("rounded-full bg-current", Ti[l]) }),
      inputProps: { ...n, type: "radio" }
    }
  );
}
const Di = {
  default: "main",
  label: "opacity-main",
  outline: "graphic",
  text: "text"
}, Si = {
  default: "h-5",
  sm: "h-4",
  md: "h-5",
  lg: "h-6"
}, Ni = {
  default: "w-5 h-48",
  sm: "w-4 h-40",
  md: "w-5 h-48",
  lg: "w-6 h-56"
}, ga = "inline-flex size-5 shrink-0 items-center justify-center text-text-secondary [&_svg]:size-5";
function wt({
  label: e,
  helperText: a,
  className: r,
  inputClassName: i,
  size: l = "md",
  variant: o = "default",
  tone: n = "primary",
  direction: d = "horizontal",
  iconLeft: p,
  iconRight: u,
  marks: f,
  showValue: c = !1,
  getAriaValueText: m,
  disabled: $,
  id: h,
  style: w,
  min: g = 0,
  max: k = 100,
  step: x = 1,
  value: D,
  defaultValue: z,
  onChange: I,
  ...B
}) {
  const S = ie(), N = h ?? S, L = oe(o, n), y = ue[o], T = Number(g), P = Number(k), [M, F] = j(z ?? ""), U = D ?? M, K = U === "" || U == null ? T + (P - T) / 2 : Number(U), X = m?.(K), { messageId: _, describedBy: q } = Pe({
    fieldId: N,
    helperText: a,
    describedBy: B["aria-describedby"]
  });
  let R;
  if (Array.isArray(f))
    R = f;
  else if (f === !0 && Number(x) > 0) {
    R = [];
    for (let G = T; G <= P; G += Number(x))
      R.push({ value: G });
  }
  const O = R?.filter((G) => G.label != null) ?? [], A = (G) => P > T ? (G - T) / (P - T) * 100 : 0, W = d === "vertical", J = /* @__PURE__ */ b(
    "label",
    {
      htmlFor: N,
      className: s(
        "inline-flex flex-col gap-2 font-sans text-text-primary",
        W ? "items-start" : "w-full max-w-sm",
        Ka[l],
        $ ? "cursor-not-allowed opacity-45" : "cursor-pointer",
        r
      ),
      "data-size": l,
      "data-variant": o,
      "data-tone": L,
      "data-direction": d,
      children: [
        (e != null || c) && // Horizontal padding mirrors the size-5 icons plus gap-2 so the row tracks the slide edges.
        /* @__PURE__ */ b(
          "span",
          {
            className: s(
              "flex items-center gap-2",
              W ? "flex-col items-start gap-0.5" : "justify-between",
              !W && p && "pl-7",
              !W && u && "pr-7"
            ),
            children: [
              /* @__PURE__ */ t("span", { children: e }),
              c && // The slider role already announces its value, so the readout stays decorative.
              /* @__PURE__ */ t("span", { "aria-hidden": "true", className: "tabular-nums text-text-secondary", children: X ?? K })
            ]
          }
        ),
        /* @__PURE__ */ b(
          "span",
          {
            className: s(
              "flex items-center gap-2",
              W ? "flex-col" : "w-full",
              O.length > 0 && (W ? "mr-10" : "mb-4")
            ),
            children: [
              p && /* @__PURE__ */ t("span", { "aria-hidden": "true", className: ga, children: p }),
              /* @__PURE__ */ b("span", { className: s("relative flex items-center", W ? "justify-center" : "w-full min-w-0 flex-1"), children: [
                /* @__PURE__ */ t(
                  "input",
                  {
                    ...B,
                    id: N,
                    type: "range",
                    min: g,
                    max: k,
                    step: x,
                    value: D,
                    defaultValue: z,
                    disabled: $,
                    "aria-orientation": W ? "vertical" : void 0,
                    "aria-describedby": q,
                    "aria-valuetext": X ?? B["aria-valuetext"],
                    onChange: (G) => {
                      F(G.target.value), I?.(G);
                    },
                    style: { accentColor: be(L, Di[y]), ...w },
                    className: s(
                      "cursor-[inherit] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current",
                      // Modern engines lay out vertical ranges via writing-mode; rtl keeps the max at the top.
                      W ? s("[direction:rtl] [writing-mode:vertical-lr]", Ni[l]) : s("w-full", Si[l]),
                      i
                    )
                  }
                ),
                R?.map((G) => /* @__PURE__ */ t(
                  "span",
                  {
                    "aria-hidden": "true",
                    "data-mark": "",
                    className: s(
                      "pointer-events-none absolute size-1 rounded-full bg-text-secondary",
                      W ? "left-1/2 -translate-x-1/2 -translate-y-1/2" : "top-1/2 -translate-x-1/2 -translate-y-1/2"
                    ),
                    style: W ? { top: `${100 - A(G.value)}%` } : { left: `${A(G.value)}%` }
                  },
                  G.value
                )),
                O.length > 0 && // Out-of-flow labels keep the icons centered on the track; the row margin reserves their space.
                /* @__PURE__ */ t(
                  "span",
                  {
                    "aria-hidden": "true",
                    className: s(
                      "text-12 text-text-secondary",
                      W ? "absolute left-full top-0 ml-2 block h-full" : "absolute inset-x-0 top-full block h-4"
                    ),
                    children: O.map((G) => /* @__PURE__ */ t(
                      "span",
                      {
                        className: s(
                          "absolute whitespace-nowrap",
                          W ? "left-0 -translate-y-1/2" : "top-0 -translate-x-1/2"
                        ),
                        style: W ? { top: `${100 - A(G.value)}%` } : { left: `${A(G.value)}%` },
                        children: G.label
                      },
                      G.value
                    ))
                  }
                )
              ] }),
              u && /* @__PURE__ */ t("span", { "aria-hidden": "true", className: ga, children: u })
            ]
          }
        )
      ]
    }
  );
  return a ? /* @__PURE__ */ b("div", { className: s("inline-flex flex-col", W ? "items-start" : "w-full max-w-sm"), children: [
    J,
    /* @__PURE__ */ t(ke, { id: _, helperText: a })
  ] }) : J;
}
const Oi = {
  default: "h-6 w-11",
  sm: "h-5 w-9",
  md: "h-6 w-11",
  lg: "h-7 w-[52px]"
}, zi = {
  default: "size-5 peer-checked:translate-x-5",
  sm: "size-4 peer-checked:translate-x-4",
  md: "size-5 peer-checked:translate-x-5",
  lg: "size-6 peer-checked:translate-x-6"
};
function Ct({
  label: e,
  helperText: a,
  className: r,
  inputClassName: i,
  size: l = "md",
  variant: o = "default",
  tone: n = "primary",
  ...d
}) {
  return /* @__PURE__ */ t(
    ra,
    {
      label: e,
      helperText: a,
      className: r,
      size: l,
      variant: o,
      tone: n,
      rounded: "rounded-full",
      controlClassName: Oi[l],
      inputClassName: s("bg-action-hover", i),
      inputProps: { ...d, type: "checkbox", role: "switch" },
      children: /* @__PURE__ */ t(
        "span",
        {
          "aria-hidden": "true",
          className: s(
            "pointer-events-none absolute left-0.5 top-1/2 -translate-y-1/2 rounded-full border border-border-subtle bg-background-surface shadow-sm transition-transform motion-reduce:transition-none",
            zi[l]
          )
        }
      )
    }
  );
}
function Tt({
  className: e,
  label: a,
  helperText: r,
  error: i,
  variant: l = "outlined",
  tone: o = "primary",
  size: n = "normal",
  id: d,
  "aria-describedby": p,
  ...u
}) {
  const f = ie(), { appearance: c, accent: m } = Fe(l, o, i), $ = d ?? f, { messageId: h, describedBy: w } = Pe({
    fieldId: $,
    error: i,
    helperText: r,
    describedBy: p
  }), g = re(null), [k, x] = j(), [D, z] = j(!1), [I, B] = j(String(u.defaultValue ?? "")), S = String(u.value ?? I).length > 0, N = S || !u.placeholder, L = !!(a && S && c === "outlined"), y = !!(L && k !== void 0), T = Je({ disabled: u.disabled, error: i, active: D, accent: m });
  return le(() => {
    if (!a || !S || c !== "outlined") return;
    const P = g.current?.offsetWidth;
    P && x(P);
  }, [c, S, a, u.required]), /* @__PURE__ */ b("div", { className: s("relative w-full max-w-sm font-sans", e), children: [
    a && c === "standard" && S && N && /* @__PURE__ */ t(
      he,
      {
        ref: g,
        htmlFor: $,
        required: u.required,
        className: s("absolute left-0 top-0 z-10 mb-0 pl-4", T),
        children: a
      }
    ),
    /* @__PURE__ */ b(
      "div",
      {
        className: s(
          Qe({ variant: c, size: n, disabled: u.disabled, notched: y }),
          "items-start",
          L && "group mt-2 bg-background-surface",
          a && S && c === "standard" && "mt-2",
          !u.disabled && Ia[m]
        ),
        children: [
          y && k !== void 0 && /* @__PURE__ */ t(Ye, { width: k, accent: m, disabled: u.disabled }),
          a && !(c === "standard" && S && N) && /* @__PURE__ */ t(
            he,
            {
              ref: g,
              htmlFor: $,
              required: u.required,
              className: s(
                Xe({ appearance: c, floating: S, visible: N, multiline: !0 }),
                T
              ),
              children: a
            }
          ),
          /* @__PURE__ */ t(
            "textarea",
            {
              ...u,
              id: $,
              value: u.value,
              defaultValue: u.defaultValue,
              "aria-invalid": i ? !0 : u["aria-invalid"],
              "aria-describedby": w,
              className: s(
                Ba,
                "min-h-12 resize-y",
                S && c === "filled" && a && "pt-5 pb-[3px] focus:pb-[2px]",
                S && c !== "filled" && a && "pt-4",
                S && c === "standard" && a && "pb-[7px] focus:pb-[6px]",
                L && "relative z-20 mt-3 pt-1"
              ),
              onFocus: (P) => {
                z(!0), u.onFocus?.(P);
              },
              onBlur: (P) => {
                z(!1), u.onBlur?.(P);
              },
              onChange: (P) => {
                B(P.target.value), u.onChange?.(P);
              }
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ t(ke, { id: h, error: i, helperText: r })
  ] });
}
function Be(e) {
  return (a) => {
    a.key === "Escape" && e();
  };
}
const ya = ge((e) => e.outline);
function Dt({
  className: e,
  label: a,
  placeholder: r,
  helperText: i,
  error: l,
  variant: o = "default",
  tone: n = "primary",
  size: d = "normal",
  iconLeft: p,
  showSelectionCheck: u = !1,
  id: f,
  children: c,
  defaultValue: m,
  value: $,
  onChange: h,
  "aria-describedby": w,
  ...g
}) {
  const k = ie(), { appearance: x, accent: D } = Fe(o === "default" ? "outlined" : o, n, l), z = f ?? k, I = re(null), B = re(null), S = Ke.toArray(c).filter(ka), [N, L] = j(String(m ?? S[0]?.props.value ?? "")), [y, T] = j(!1), P = String($ ?? N), M = S.find((v) => String(v.props.value ?? "") === P), F = P.length > 0 || !r && !!M?.props.children, U = F || !r, K = !!(a && F && x === "outlined"), X = !!K, { messageId: _, describedBy: q } = Pe({
    fieldId: z,
    error: l,
    helperText: i,
    describedBy: w
  }), [R, O] = j(), A = re(null), W = Je({ disabled: g.disabled, error: l, active: y, accent: D });
  le(() => {
    if (!a || !F || x !== "outlined") return;
    const v = A.current?.offsetWidth;
    v && O(v);
  }, [x, F, a, g.required]);
  const J = (v) => {
    L(v), T(!1), I.current && (I.current.value = v, I.current.dispatchEvent(new Event("change", { bubbles: !0 }))), B.current?.focus();
  }, G = Be(() => T(!1)), te = Be(() => {
    T(!1), B.current?.focus();
  });
  return /* @__PURE__ */ b(
    "div",
    {
      className: s("relative w-full max-w-sm font-sans", e),
      onBlur: (v) => {
        v.currentTarget.contains(v.relatedTarget) || T(!1);
      },
      children: [
        a && x === "standard" && F && U && /* @__PURE__ */ t(
          he,
          {
            ref: A,
            id: `${z}-label`,
            htmlFor: z,
            required: g.required,
            className: s("absolute left-0 top-0 z-10 mb-0 pl-4", W),
            children: a
          }
        ),
        /* @__PURE__ */ t(
          "select",
          {
            ...g,
            size: typeof d == "number" ? d : void 0,
            id: z,
            ref: I,
            className: "sr-only",
            tabIndex: -1,
            value: P,
            "aria-describedby": q,
            "aria-invalid": l ? !0 : g["aria-invalid"],
            onChange: (v) => {
              L(v.target.value), h?.(v);
            },
            children: c
          }
        ),
        /* @__PURE__ */ b(
          "button",
          {
            ref: B,
            type: "button",
            disabled: g.disabled,
            "aria-labelledby": a ? `${z}-label` : void 0,
            "aria-label": a ? void 0 : g["aria-label"] ?? r ?? "Select an option",
            "aria-describedby": q,
            "aria-haspopup": "listbox",
            "aria-expanded": y,
            "aria-controls": y ? `${z}-options` : void 0,
            "aria-invalid": l ? !0 : void 0,
            className: s(
              Qe({
                variant: x,
                size: typeof d == "number" ? "normal" : d,
                disabled: g.disabled,
                iconLeft: !!p,
                iconRight: !0,
                notched: X
              }),
              "group text-left",
              K && "group mt-2 bg-background-surface",
              a && F && x === "standard" && "mt-2",
              !g.disabled && ya[D]
            ),
            onClick: () => T((v) => !v),
            onKeyDown: (v) => {
              G(v), v.key === "ArrowDown" && (v.preventDefault(), T(!0));
            },
            onBlur: (v) => {
              v.currentTarget.parentElement?.contains(v.relatedTarget) || T(!1);
            },
            children: [
              X && R !== void 0 && /* @__PURE__ */ t(
                Ye,
                {
                  width: R,
                  accent: D,
                  disabled: g.disabled,
                  borderClass: ya[D]
                }
              ),
              a && !(x === "standard" && F && U) && /* @__PURE__ */ t(
                he,
                {
                  ref: A,
                  id: `${z}-label`,
                  htmlFor: z,
                  required: g.required,
                  className: s(
                    Xe({ appearance: x, floating: F, visible: U, iconLeft: !!p, size: d }),
                    W
                  ),
                  children: a
                }
              ),
              p && /* @__PURE__ */ t(
                "span",
                {
                  className: s(
                    "inline-flex size-5 shrink-0 items-center justify-center [&_svg]:size-5",
                    Oe[x]
                  ),
                  "aria-hidden": "true",
                  children: p
                }
              ),
              /* @__PURE__ */ t(
                "span",
                {
                  className: s(
                    "flex flex-1 items-center py-2 leading-5",
                    !F && Oe[x],
                    x === "filled" && F && a && "self-stretch py-0 pt-[18px]",
                    K && "relative z-20"
                  ),
                  children: M?.props.children ?? r ?? "Select an option"
                }
              ),
              /* @__PURE__ */ t(
                "span",
                {
                  className: s(
                    "inline-flex size-5 shrink-0 items-center justify-center",
                    Oe[x]
                  ),
                  "aria-hidden": "true",
                  children: /* @__PURE__ */ t(_e, { className: "size-4" })
                }
              )
            ]
          }
        ),
        y && /* @__PURE__ */ t("ul", { id: `${z}-options`, role: "listbox", "aria-label": a ?? "Options", className: Aa, children: S.map((v) => {
          const C = String(v.props.value ?? ""), V = C !== "" && C === P, Q = Ua(() => J(C));
          return /* @__PURE__ */ b(
            "li",
            {
              role: "option",
              "aria-selected": V,
              "aria-disabled": v.props.disabled,
              tabIndex: v.props.disabled ? void 0 : 0,
              className: s(
                "flex cursor-pointer items-center justify-between px-4 py-2 hover:bg-action-hover focus:bg-action-hover focus:outline-none",
                V && "bg-action-selected",
                v.props.disabled && "cursor-not-allowed text-text-secondary"
              ),
              onMouseDown: (Y) => Y.preventDefault(),
              onClick: () => {
                v.props.disabled || J(C);
              },
              onKeyDown: (Y) => {
                v.props.disabled || Q(Y), te(Y);
              },
              children: [
                v.props.children,
                u && V && /* @__PURE__ */ t(qe, { className: s("size-4", me[D]), "aria-hidden": "true" })
              ]
            },
            C
          );
        }) }),
        /* @__PURE__ */ t(ke, { id: _, error: l, helperText: i })
      ]
    }
  );
}
function St({
  variant: e = "text",
  animation: a = "pulse",
  width: r,
  height: i,
  style: l,
  className: o,
  ...n
}) {
  return /* @__PURE__ */ t(
    "span",
    {
      ...n,
      "aria-hidden": "true",
      className: s(
        "block bg-action-selected",
        e === "text" && "h-4 rounded",
        e === "circular" && "rounded-full",
        e === "rounded" && "rounded-md",
        a === "pulse" && "motion-safe:animate-pulse",
        o
      ),
      style: { ...l, width: r ?? l?.width, height: i ?? l?.height }
    }
  );
}
const Li = (e) => [e, ...La.filter((a) => a !== e)].map((a) => be(a, "graphic"));
function Gi({
  x: e,
  y: a,
  children: r,
  horizontalOffset: i,
  verticalOffset: l,
  textColor: o
}) {
  const n = re(null), [d, p] = j({ width: 1, height: 1 });
  return tr(() => {
    const u = n.current;
    if (!u) return;
    const f = (m, $) => {
      m = Math.ceil(m), $ = Math.ceil($), p((h) => h.width === m && h.height === $ ? h : { width: m, height: $ });
    };
    f(u.offsetWidth, u.offsetHeight);
    const c = new ResizeObserver(([m]) => {
      f(m.contentRect.width + 2, m.contentRect.height + 2);
    });
    return c.observe(u), () => c.disconnect();
  }, []), /* @__PURE__ */ t(
    "foreignObject",
    {
      x: Number(e) - d.width * i,
      y: Number(a) - d.height * l,
      width: d.width,
      height: d.height,
      overflow: "visible",
      children: /* @__PURE__ */ t(
        "div",
        {
          ref: n,
          className: "w-max whitespace-nowrap bg-background-surface p-px font-sans text-13 leading-20 text-text-primary",
          style: o ? { color: o } : void 0,
          children: r
        }
      )
    }
  );
}
const Nt = ({
  type: e = "line",
  tone: a = "primary",
  data: r,
  series: i,
  colors: l,
  gridColor: o,
  textColor: n,
  tooltipBgColor: d,
  tooltipBorderColor: p,
  xAxisKey: u = "name",
  title: f,
  description: c,
  ariaLabel: m,
  height: $ = 300,
  strokeWidth: h = 2,
  dot: w = { r: 4 },
  activeDot: g = { r: 6 },
  fillOpacity: k = 0.2,
  barRadius: x = [4, 4, 0, 0],
  outerRadius: D = 80,
  innerRadius: z,
  showGrid: I = !0,
  showTooltip: B = !0,
  showLegend: S = !0,
  isAnimationActive: N = !0,
  className: L
}) => {
  const y = ie(), T = `${y}-title`, P = `${y}-desc`, M = Ge(() => l && l.length > 0 ? l : Li(a), [l, a]), F = Ve(
    (v, C) => v.color || M[C % M.length],
    [M]
  ), { gridColor: U, textColor: K, customTooltipStyle: X, tooltipItemStyle: _, tooltipLabelStyle: q, legendStyle: R } = Ge(() => {
    const v = o || "var(--border-subtle)", C = n || "var(--text-primary)", V = d || "var(--background-surface)", Q = p || "var(--border-subtle)", Y = "var(--font-family)", Z = "var(--font-size-13)";
    return {
      gridColor: v,
      textColor: C,
      customTooltipStyle: {
        backgroundColor: V,
        borderColor: Q,
        borderRadius: "var(--radius-md)",
        color: C,
        fontSize: Z,
        fontFamily: Y
      },
      tooltipItemStyle: {
        color: C,
        fontSize: Z,
        fontFamily: Y
      },
      tooltipLabelStyle: {
        color: be(a, "text"),
        fontSize: Z,
        fontFamily: Y,
        fontWeight: 600
      },
      legendStyle: {
        color: C,
        fontSize: Z,
        fontFamily: Y
      }
    };
  }, [o, n, d, p, a]), O = Ve(
    (v) => /* @__PURE__ */ t("span", { style: { color: K, backgroundColor: "var(--background-surface)" }, children: v }),
    [K]
  ), A = (v, C, V, Q, Y) => /* @__PURE__ */ t(
    Gi,
    {
      x: v,
      y: C,
      horizontalOffset: Q,
      verticalOffset: Y,
      textColor: n,
      children: V
    }
  ), W = ({ x: v, y: C, payload: V }, Q) => A(v, C, V.value, Q === "x" ? 0.5 : 1, Q === "x" ? 0 : 0.5), J = ({ x: v, y: C, value: V, textAnchor: Q }) => A(v, C, V, Q === "start" ? 0 : 1, 0.5), G = () => [
    I ? /* @__PURE__ */ t($r, { strokeDasharray: "3 3", stroke: U }, "grid") : null,
    /* @__PURE__ */ t(br, { dataKey: u, stroke: K, tick: (v) => W(v, "x") }, "xaxis"),
    /* @__PURE__ */ t(hr, { stroke: K, tick: (v) => W(v, "y") }, "yaxis"),
    B ? /* @__PURE__ */ t(
      na,
      {
        isAnimationActive: N,
        contentStyle: X,
        itemStyle: _,
        labelStyle: q
      },
      "tooltip"
    ) : null,
    S ? /* @__PURE__ */ t(sa, { wrapperStyle: R, formatter: O }, "legend") : null
  ], te = () => {
    switch (e) {
      case "pie": {
        const C = i[0]?.dataKey || "value", V = u || "name", Q = r.map((Y, Z) => ({
          ...Y,
          fill: Y.fill || Y.color || i[Z]?.color || M[Z % M.length]
        }));
        return /* @__PURE__ */ b(gr, { children: [
          B && /* @__PURE__ */ t(
            na,
            {
              isAnimationActive: N,
              contentStyle: X,
              itemStyle: _,
              labelStyle: q
            }
          ),
          S && /* @__PURE__ */ t(sa, { wrapperStyle: R, formatter: O }),
          /* @__PURE__ */ t(
            yr,
            {
              isAnimationActive: N,
              data: Q,
              dataKey: C,
              nameKey: V,
              cx: "50%",
              cy: "50%",
              innerRadius: z,
              outerRadius: D,
              label: J
            }
          )
        ] });
      }
      case "bar":
        return /* @__PURE__ */ b(fr, { data: r, children: [
          G(),
          i.map((v, C) => /* @__PURE__ */ t(
            mr,
            {
              isAnimationActive: N,
              dataKey: v.dataKey,
              name: v.name || v.dataKey,
              fill: F(v, C),
              radius: v.radius ?? x
            },
            v.dataKey
          ))
        ] });
      case "area":
        return /* @__PURE__ */ b(pr, { data: r, children: [
          G(),
          i.map((v, C) => {
            const V = F(v, C);
            return /* @__PURE__ */ t(
              vr,
              {
                isAnimationActive: N,
                type: "monotone",
                dataKey: v.dataKey,
                name: v.name || v.dataKey,
                stroke: V,
                strokeWidth: v.strokeWidth ?? h,
                fill: V,
                fillOpacity: v.fillOpacity ?? k
              },
              v.dataKey
            );
          })
        ] });
      default:
        return /* @__PURE__ */ b(cr, { data: r, children: [
          G(),
          i.map((v, C) => /* @__PURE__ */ t(
            ur,
            {
              isAnimationActive: N,
              type: "monotone",
              dataKey: v.dataKey,
              name: v.name || v.dataKey,
              stroke: F(v, C),
              strokeWidth: v.strokeWidth ?? h,
              dot: v.dot ?? w,
              activeDot: v.activeDot ?? g
            },
            v.dataKey
          ))
        ] });
    }
  };
  return /* @__PURE__ */ b(
    "div",
    {
      className: s(
        "w-full rounded-md border border-border-subtle bg-background-surface p-6 font-sans text-text-primary",
        L
      ),
      "data-tone": a,
      role: "region",
      "aria-label": f ? void 0 : m || "Chart",
      "aria-labelledby": f ? T : void 0,
      "aria-describedby": c ? P : void 0,
      children: [
        (f || c) && /* @__PURE__ */ b("div", { className: "mb-4", children: [
          f && /* @__PURE__ */ t(Ze, { id: T, level: "h3", weight: "semiBold", children: f }),
          c && /* @__PURE__ */ t(fe, { variant: "body2", tone: "muted", className: "mt-1 leading-[inherit]", id: P, children: c })
        ] }),
        /* @__PURE__ */ t("div", { className: "sr-only", children: /* @__PURE__ */ b("table", { "aria-label": f ? `${f} data` : m || "Chart data", children: [
          /* @__PURE__ */ t("thead", { children: /* @__PURE__ */ b("tr", { children: [
            /* @__PURE__ */ t("th", { scope: "col", children: u }),
            i.map((v) => /* @__PURE__ */ t("th", { scope: "col", children: v.name || v.dataKey }, v.dataKey))
          ] }) }),
          /* @__PURE__ */ t("tbody", { children: r.map((v, C) => /* @__PURE__ */ b("tr", { children: [
            /* @__PURE__ */ t("td", { children: String(v[u] ?? "") }),
            i.map((V) => /* @__PURE__ */ t("td", { children: String(v[V.dataKey] ?? "") }, V.dataKey))
          ] }, C)) })
        ] }) }),
        /* @__PURE__ */ t(
          "div",
          {
            className: "min-h-48 w-full rounded-md bg-background-surface text-text-primary",
            style: { height: $ },
            ...ja(!1, `${f || m || "Chart"} visualization`),
            children: /* @__PURE__ */ t(dr, { width: "100%", height: "100%", children: te() })
          }
        )
      ]
    }
  );
}, Ii = { 0: "shadow-none", 1: "shadow-sm", 2: "shadow-md", 3: "shadow-lg" };
function Ot({
  variant: e = "default",
  elevation: a = 1,
  square: r = !1,
  className: i,
  children: l,
  ...o
}) {
  return /* @__PURE__ */ t(
    "div",
    {
      ...o,
      className: s(
        "bg-background-surface font-sans text-text-primary",
        !r && "rounded-md",
        e === "outline" ? "border border-border-subtle" : Ii[a],
        i
      ),
      children: l
    }
  );
}
function Bi(e, a) {
  const r = /* @__PURE__ */ new Set([1, e, a - 1, a, a + 1]), i = [];
  let l = 0;
  for (const o of [...r].filter((n) => n >= 1 && n <= e).sort((n, d) => n - d))
    l && o - l === 2 && i.push(l + 1), l && o - l > 2 && i.push(l === 1 ? "start-ellipsis" : "end-ellipsis"), i.push(o), l = o;
  return i;
}
const Ai = (e) => typeof e == "number" ? `Go to page ${e}` : `Go to ${e} page`;
function zt({
  count: e,
  page: a,
  defaultPage: r = 1,
  onChange: i,
  tone: l = "primary",
  disabled: o = !1,
  getItemLabel: n = Ai,
  className: d,
  "aria-label": p = "Pagination",
  ...u
}) {
  const [f, c] = j(r);
  if (!Number.isSafeInteger(e) || e < 1) throw new RangeError("Pagination count must be a positive integer.");
  const m = a ?? Math.min(f, e);
  if (!Number.isSafeInteger(m) || m < 1 || m > e)
    throw new RangeError("Pagination page must be within the page count.");
  const $ = ae[l], h = (g) => {
    a === void 0 && c(g), i?.(g);
  }, w = "inline-flex size-9 items-center justify-center rounded-full font-sans text-13 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-45";
  return /* @__PURE__ */ t("nav", { ...u, "aria-label": p, className: d, children: /* @__PURE__ */ b("ul", { className: "m-0 flex list-none items-center gap-1 p-0", children: [
    /* @__PURE__ */ t("li", { children: /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        "aria-label": n("previous"),
        disabled: o || m === 1,
        className: s(w, "enabled:hover:bg-action-hover"),
        onClick: () => h(m - 1),
        children: /* @__PURE__ */ t(xa, { "aria-hidden": "true", className: "size-4" })
      }
    ) }),
    Bi(e, m).map((g) => /* @__PURE__ */ t("li", { children: typeof g == "number" ? /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        "aria-label": n(g),
        "aria-current": g === m ? "page" : void 0,
        disabled: o,
        onClick: () => h(g),
        className: s(
          w,
          g === m ? s($.default, $.defaultText, "enabled:hover:opacity-90") : "enabled:hover:bg-action-hover"
        ),
        children: g
      }
    ) : /* @__PURE__ */ t("span", { "aria-hidden": "true", className: "inline-flex size-9 items-center justify-center", children: "..." }) }, g)),
    /* @__PURE__ */ t("li", { children: /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        "aria-label": n("next"),
        disabled: o || m === e,
        className: s(w, "enabled:hover:bg-action-hover"),
        onClick: () => h(m + 1),
        children: /* @__PURE__ */ t(Pa, { "aria-hidden": "true", className: "size-4" })
      }
    ) })
  ] }) });
}
function _a(e) {
  if (e !== void 0 && (!Number.isFinite(e) || e < 0 || e > 100))
    throw new RangeError("Progress value must be between 0 and 100.");
}
function Lt({ value: e, tone: a = "primary", className: r, ...i }) {
  _a(e);
  const l = ae[a];
  return /* @__PURE__ */ t(
    "span",
    {
      ...i,
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": e,
      className: s("relative block h-1 w-full overflow-hidden rounded-full", l.label, r),
      children: /* @__PURE__ */ t(
        "span",
        {
          "aria-hidden": "true",
          className: s("block h-full rounded-full", l.default, e === void 0 && "motion-safe:animate-pulse"),
          style: { width: e === void 0 ? "50%" : `${e}%` }
        }
      )
    }
  );
}
function Gt({
  value: e,
  tone: a = "primary",
  size: r = 40,
  className: i,
  style: l,
  ...o
}) {
  _a(e);
  const n = ae[a];
  return /* @__PURE__ */ t(
    "span",
    {
      ...o,
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": e,
      className: s("inline-flex", n.text, e === void 0 && "motion-safe:animate-spin", i),
      style: { ...l, width: r, height: r },
      children: /* @__PURE__ */ t("svg", { viewBox: "0 0 40 40", className: "size-full -rotate-90", "aria-hidden": "true", children: /* @__PURE__ */ t(
        "circle",
        {
          cx: "20",
          cy: "20",
          r: "18",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "4",
          strokeDasharray: `${(e ?? 75) * 1.13097} 113.097`
        }
      ) })
    }
  );
}
function ze({
  variant: e,
  size: a,
  weight: r,
  family: i,
  tone: l,
  textTransform: o,
  underline: n = "always",
  className: d,
  children: p,
  target: u,
  rel: f,
  ...c
}) {
  return /* @__PURE__ */ t(
    "a",
    {
      ...c,
      target: u,
      rel: u === "_blank" ? [.../* @__PURE__ */ new Set([...f?.split(/\s+/).filter(Boolean) ?? [], "noopener", "noreferrer"])].join(" ") : f,
      className: s(
        vi({ variant: e, size: a, weight: r, tone: l, textTransform: o, underline: n }),
        d
      ),
      children: p
    }
  );
}
const Ei = { sm: "max-w-screen-sm", md: "max-w-screen-md", lg: "max-w-screen-lg", xl: "max-w-screen-xl" };
function It({ maxWidth: e = "lg", disableGutters: a = !1, className: r, children: i, ...l }) {
  return /* @__PURE__ */ t(
    "div",
    {
      ...l,
      className: s("mx-auto w-full", e && Ei[e], !a && "px-4 sm:px-6", r),
      children: i
    }
  );
}
function Bt({ direction: e = "column", spacing: a = 8, style: r, className: i, children: l, ...o }) {
  return /* @__PURE__ */ t(
    "div",
    {
      ...o,
      className: s("flex", e === "column" ? "flex-col" : "flex-row", i),
      style: { ...r, gap: a },
      children: l
    }
  );
}
function At({ dense: e = !1, className: a, children: r, ...i }) {
  return /* @__PURE__ */ t(
    "ul",
    {
      ...i,
      className: s("m-0 list-none p-0 font-sans text-text-primary", e && "text-13 [&>li]:py-1", a),
      children: r
    }
  );
}
function Et({
  dense: e = !1,
  disableGutters: a = !1,
  divider: r = !1,
  className: i,
  children: l,
  ...o
}) {
  return /* @__PURE__ */ t(
    "li",
    {
      ...o,
      className: s(
        "flex items-center gap-3",
        e ? "py-1" : "py-2",
        !a && "px-4",
        r && "border-b border-border-subtle",
        i
      ),
      children: l
    }
  );
}
function Ft({
  selected: e = !1,
  tone: a = "primary",
  type: r = "button",
  className: i,
  children: l,
  ...o
}) {
  const n = ae[a];
  return /* @__PURE__ */ t(
    "button",
    {
      ...o,
      type: r,
      className: s(
        "flex w-full items-center gap-3 rounded-md px-4 py-2 text-left transition-colors hover:bg-action-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-45",
        e && s(n.label, n.text),
        i
      ),
      children: l
    }
  );
}
function Rt({ primary: e, secondary: a, children: r, className: i, ...l }) {
  return /* @__PURE__ */ b("div", { ...l, className: s("min-w-0 flex-1", i), children: [
    e != null && /* @__PURE__ */ t("div", { children: e }),
    a != null && /* @__PURE__ */ t("div", { className: "text-13 text-text-secondary", children: a }),
    r
  ] });
}
function Fi({ pagination: e, size: a, tone: r, ariaLabel: i }) {
  const { onPageChange: l, previousIcon: o, nextIcon: n, pageStatus: d } = e, p = Math.max(1, Math.ceil(Math.max(0, e.total) / Math.max(1, e.pageSize))), u = Math.min(Math.max(e.page, 1), p), f = s(
    "inline-flex min-h-9 items-center gap-1 rounded-md px-2 text-13 font-semibold disabled:cursor-not-allowed disabled:opacity-45",
    me[r],
    "hover:enabled:bg-action-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
  );
  return /* @__PURE__ */ b(
    "nav",
    {
      "aria-label": i,
      className: s(
        "flex items-center justify-end gap-2 border-t border-table-divider",
        a === "small" ? "px-4 py-3" : "px-4 py-4"
      ),
      children: [
        /* @__PURE__ */ b("button", { type: "button", onClick: () => l(u - 1), disabled: u <= 1, className: f, children: [
          o && /* @__PURE__ */ t("span", { className: "inline-flex size-4", "aria-hidden": "true", children: o }),
          /* @__PURE__ */ t("span", { children: "Previous" })
        ] }),
        d != null && /* @__PURE__ */ t("span", { "aria-live": "polite", className: "text-13 text-text-secondary", children: d }),
        /* @__PURE__ */ b(
          "button",
          {
            type: "button",
            onClick: () => l(u + 1),
            disabled: u >= p,
            className: f,
            children: [
              /* @__PURE__ */ t("span", { children: "Next" }),
              n && /* @__PURE__ */ t("span", { className: "inline-flex size-4", "aria-hidden": "true", children: n })
            ]
          }
        )
      ]
    }
  );
}
const Ri = { left: "text-left", center: "text-center", right: "text-right" }, Wi = {
  default: "rounded-md",
  label: "rounded-md",
  outline: "rounded-md border",
  text: "rounded-md"
}, ji = ge((e) => e.outline);
function Me(e) {
  return {
    backgroundColor: `var(--table-cell-overlay, ${e})`
  };
}
function Mi(e) {
  return e ? ka(e) && typeof e.props.onClick == "function" ? e : /* @__PURE__ */ t("span", { className: "inline-flex size-4 shrink-0 items-center justify-center", "aria-hidden": "true", children: e }) : null;
}
function Wt({
  className: e,
  columns: a,
  data: r,
  getRowKey: i,
  pagination: l,
  emptyMessage: o = "No results found.",
  variant: n = "outline",
  tone: d = "primary",
  size: p = "default",
  stickyFirstColumn: u = !1,
  stickyLastColumn: f = !1,
  stickyHeader: c = !1,
  showColumnBorders: m = !1,
  striped: $ = !1,
  breakpoint: h,
  ...w
}) {
  const g = ie().replace(/:/g, ""), [k, x] = j(!1), [D, z] = j(!1), I = w["aria-label"] ?? "Data table", B = oe(n, d), S = a.some((O) => O.header != null && O.header !== ""), N = S ? ue[n] : "label", L = ee[B][N], y = h !== "mobile", T = "bg-background-surface", P = (O) => y && u && O === 0, M = (O) => y && f && O === a.length - 1, F = (O) => P(O) || M(O), U = {
    label: be(B, "surface"),
    default: be(B),
    outline: "var(--background-surface)",
    text: "var(--background-surface)"
  }, K = Me(U[N]), X = Me("var(--background-surface)"), _ = Me("var(--action-hover-surface)"), q = (O, A, W = 0) => {
    if (!F(O) && !(A && c)) return;
    const J = [
      P(O) && (S || D) && "6px 0 6px -6px var(--action-focus)",
      M(O) && "-6px 0 6px -6px var(--action-focus)"
    ].filter(Boolean);
    return {
      ...A ? K : $ && W % 2 === 1 ? _ : X,
      boxShadow: J.length ? J.join(", ") : void 0
    };
  }, R = (O, A) => s(
    "border-table-divider",
    p === "small" ? "px-4 py-3 text-13" : "px-4 py-4 text-[0.875rem] leading-[1.43]",
    Ri[O.align ?? "left"],
    m && A > 0 && !(y && u && A === 1) && !(y && f && A === a.length - 1) && "border-l",
    P(A) && "sticky left-0 z-10",
    !S && P(A) && !D && "border-r border-table-divider",
    M(A) && "sticky right-0 z-10"
  );
  return /* @__PURE__ */ b(
    "div",
    {
      className: s(
        "w-full rounded-lg border border-table-divider bg-background-surface p-4 font-sans shadow-sm",
        e
      ),
      "data-variant": S ? n : "label",
      "data-tone": B,
      "data-size": p,
      children: [
        /* @__PURE__ */ t("div", { className: "relative isolate", children: /* @__PURE__ */ t(
          "div",
          {
            tabIndex: 0,
            role: "region",
            "aria-label": `Scrollable ${I} ${g}`,
            onScroll: (O) => {
              x(O.currentTarget.scrollTop > 0), z(O.currentTarget.scrollLeft > 0);
            },
            className: s(
              "overflow-x-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-current",
              c && "max-h-80 overflow-auto",
              Wi[N],
              ji[B]
            ),
            children: /* @__PURE__ */ b(
              "table",
              {
                ...w,
                "aria-label": I,
                className: s("w-max min-w-full border-separate border-spacing-0 text-text-primary", T),
                children: [
                  S && /* @__PURE__ */ t("thead", { children: /* @__PURE__ */ t("tr", { children: a.map((O, A) => /* @__PURE__ */ b(
                    "th",
                    {
                      scope: "col",
                      style: {
                        ...q(A, !0),
                        borderColor: N === "default" ? be(B, "contrast") : void 0
                      },
                      className: s(
                        R(O, A),
                        "z-10 border-b border-table-divider font-medium text-text-primary",
                        L,
                        N === "outline" && "border-x-0 border-t-0 border-b",
                        F(A) && "z-20",
                        c && "sticky top-0 z-20",
                        c && N !== "label" && "border-b-0",
                        c && F(A) && "z-30",
                        "first:rounded-tl-md last:rounded-tr-md"
                      ),
                      children: [
                        /* @__PURE__ */ b("span", { className: "grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-1", children: [
                          O.header,
                          Mi(O.sortIcon)
                        ] }),
                        c && /* @__PURE__ */ t(
                          "span",
                          {
                            "aria-hidden": "true",
                            className: s(
                              "pointer-events-none absolute inset-x-0 -bottom-1.5 h-1.5 bg-gradient-to-b from-action-focus to-transparent",
                              N === "label" && !k && "hidden"
                            )
                          }
                        )
                      ]
                    },
                    O.key
                  )) }) }),
                  /* @__PURE__ */ t("tbody", { children: r.length ? r.map((O, A) => /* @__PURE__ */ t("tr", { className: "group", children: a.map((W, J) => {
                    const G = !S && J === 0, te = G ? "th" : "td", v = W.fontWeight ?? ((!S || y && u) && J === 0 ? "semiBold" : "normal"), C = G ? L : s(T, $ && A % 2 === 1 && "bg-action-hover");
                    return /* @__PURE__ */ t(
                      te,
                      {
                        scope: G ? "row" : void 0,
                        style: q(J, G, A),
                        className: s(
                          R(W, J),
                          "border-b border-table-divider align-middle",
                          C,
                          !G && "group-hover:bg-action-hover",
                          !G && F(J) && "group-hover:[--table-cell-overlay:var(--action-hover-surface)]",
                          v === "semiBold" ? "font-semibold" : "font-regular",
                          A === r.length - 1 && "border-b-0",
                          !S && A === 0 && J === 0 && "rounded-tl-md",
                          !S && A === 0 && J === a.length - 1 && "rounded-tr-md",
                          G && A === r.length - 1 && "rounded-bl-md"
                        ),
                        children: W.render ? W.render(O, A) : String(O[W.key] ?? "")
                      },
                      W.key
                    );
                  }) }, i?.(O, A) ?? A)) : /* @__PURE__ */ t("tr", { children: /* @__PURE__ */ t(
                    "td",
                    {
                      colSpan: Math.max(a.length, 1),
                      className: s(
                        "text-center",
                        p === "small" ? "px-4 py-6 text-13" : "px-4 py-8 text-[0.875rem] leading-[1.43]"
                      ),
                      children: o
                    }
                  ) }) })
                ]
              }
            )
          }
        ) }),
        l && /* @__PURE__ */ t(
          Fi,
          {
            pagination: l,
            size: p === "default" ? "normal" : p,
            tone: B,
            ariaLabel: `Pagination for ${I} ${g}`
          }
        )
      ]
    }
  );
}
function jt({
  title: e,
  description: a,
  actions: r,
  variant: i = "default",
  tone: l,
  className: o,
  headerClassName: n,
  contentClassName: d,
  children: p,
  ...u
}) {
  const f = oe(i, l ?? "primary"), c = ee[f], m = {
    // Default cards stay neutral unless a tone is provided.
    default: s(
      "border border-border-subtle bg-background-surface shadow-sm",
      l !== void 0 && c.label,
      l !== void 0 && "text-text-primary"
    ),
    primary: c.default,
    secondary: c.default,
    label: c.label,
    outline: s(c.outline, "bg-background-surface"),
    text: "border-0 bg-transparent shadow-none"
  }, $ = s(
    "flex min-h-12 items-start justify-between gap-2.5 px-4 py-4",
    p != null && "border-b border-border-subtle",
    n
  );
  return /* @__PURE__ */ b(
    "section",
    {
      ...u,
      className: s(
        "overflow-hidden rounded-md font-sans text-text-primary transition-colors",
        m[i],
        o
      ),
      "data-variant": i,
      "data-tone": l !== void 0 || i === "primary" || i === "secondary" ? f : void 0,
      children: [
        (e != null || a != null || r != null) && /* @__PURE__ */ b("header", { className: $, children: [
          /* @__PURE__ */ b("div", { className: "min-w-0", children: [
            e != null && /* @__PURE__ */ t("div", { className: s(Ie({ variant: "subtitle1" }), "text-inherit leading-[inherit]"), children: e }),
            a != null && /* @__PURE__ */ t("div", { className: s(Ie({ tone: "muted" }), "mt-1 leading-[inherit]"), children: a })
          ] }),
          r != null && /* @__PURE__ */ t("div", { className: "flex shrink-0 items-center gap-2", children: r })
        ] }),
        p != null && /* @__PURE__ */ t("div", { className: s("px-4 py-4 text-15", d), children: p })
      ]
    }
  );
}
function Vi(e, a) {
  return (r) => {
    e()?.contains(r.target) || a();
  };
}
function Ui(e) {
  return (a) => {
    const r = e();
    if (r.length === 0) return;
    const i = r.indexOf(document.activeElement);
    let l;
    a.key === "ArrowDown" ? l = (i + 1) % r.length : a.key === "ArrowUp" ? l = (i - 1 + r.length) % r.length : a.key === "Home" ? l = 0 : a.key === "End" && (l = r.length - 1), l !== void 0 && (a.preventDefault(), r[l]?.focus());
  };
}
const $a = '[role="menuitem"]:not(:disabled)', Ki = {
  default: () => "border border-border-subtle bg-background-surface shadow-lg",
  primary: (e) => ee[e].default,
  secondary: (e) => ee[e].default,
  label: (e) => ee[e].label,
  // The popup keeps a solid surface, overriding the outline tone's transparent background.
  outline: (e) => s("shadow-md", ee[e].outline, "border bg-background-surface"),
  text: () => "border-0 bg-background-surface shadow-md"
};
function Mt({
  label: e,
  items: a,
  triggerIcon: r,
  triggerAriaLabel: i,
  variant: l = "default",
  tone: o = "primary",
  disabled: n = !1,
  className: d,
  menuClassName: p,
  ...u
}) {
  const [f, c] = j(!1), m = re(null), $ = re(null), h = re(null), w = oe(l, o);
  le(() => {
    if (!f) return;
    h.current?.querySelector($a)?.focus();
    const k = Vi(
      () => m.current,
      () => c(!1)
    ), x = Be(() => {
      c(!1), $.current?.focus();
    });
    return document.addEventListener("pointerdown", k), document.addEventListener("keydown", x), () => {
      document.removeEventListener("pointerdown", k), document.removeEventListener("keydown", x);
    };
  }, [f]);
  const g = Ui(
    () => Array.from(h.current?.querySelectorAll($a) ?? [])
  );
  return /* @__PURE__ */ b("div", { ...u, ref: m, className: s("relative inline-flex font-sans", d), children: [
    /* @__PURE__ */ b(
      Va,
      {
        ref: $,
        variant: l,
        tone: o,
        disabled: n,
        "aria-label": e ? void 0 : i || "Open menu",
        "aria-haspopup": "menu",
        "aria-expanded": f,
        onClick: () => c((k) => !k),
        className: "min-h-10 font-medium",
        children: [
          e,
          r && /* @__PURE__ */ t("span", { className: "inline-flex size-4 items-center justify-center", "aria-hidden": "true", children: r })
        ]
      }
    ),
    f && /* @__PURE__ */ t(
      "div",
      {
        ref: h,
        role: "menu",
        "aria-label": e || i || "Menu options",
        onKeyDown: g,
        className: s(
          "absolute right-0 top-full z-50 mt-2 min-w-48 overflow-hidden rounded-md py-1",
          Ki[l](w),
          p
        ),
        "data-variant": l,
        "data-tone": w,
        children: a.map((k, x) => /* @__PURE__ */ b("div", { children: [
          k.dividerBefore && /* @__PURE__ */ t("div", { role: "separator", className: "my-1 border-t border-border-subtle" }),
          /* @__PURE__ */ b(
            "button",
            {
              type: "button",
              role: "menuitem",
              disabled: k.disabled,
              onClick: () => {
                k.onSelect?.(), c(!1), $.current?.focus();
              },
              className: "flex min-h-10 w-full items-center gap-3 px-4 text-left text-15 text-text-primary transition-colors hover:bg-action-hover focus-visible:bg-action-hover focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-45",
              children: [
                k.icon && /* @__PURE__ */ t("span", { className: "inline-flex size-5 shrink-0 items-center justify-center", "aria-hidden": "true", children: k.icon }),
                /* @__PURE__ */ t("span", { className: "flex-1", children: k.label })
              ]
            }
          )
        ] }, x))
      }
    )
  ] });
}
const _i = {
  left: "items-stretch justify-start",
  right: "items-stretch justify-end",
  top: "items-start justify-center",
  bottom: "items-end justify-center"
};
function Vt({
  anchor: e = "left",
  width: a = 320,
  height: r = "auto",
  className: i,
  panelClassName: l,
  titleClassName: o,
  style: n,
  open: d,
  closeButtonLabel: p = "Close drawer",
  ...u
}) {
  const f = re(null), [c, m] = j({}), $ = e === "left" || e === "right";
  return le(() => {
    if (!d || !f.current) return;
    const h = getComputedStyle(f.current), w = {};
    for (const g of h)
      g.startsWith("--") && (w[g] = h.getPropertyValue(g));
    m(w);
  }, [d]), /* @__PURE__ */ b(ce, { children: [
    /* @__PURE__ */ t("span", { ref: f, hidden: !0 }),
    /* @__PURE__ */ t(
      aa,
      {
        ...u,
        open: d,
        size: "full",
        closeButtonLabel: p,
        titleClassName: s("self-center text-[19px] leading-22", o),
        className: s("overflow-hidden p-0 sm:p-0", _i[e], i),
        panelClassName: s(
          "m-0 max-h-full max-w-full shrink-0 overflow-y-auto overscroll-contain rounded-none font-sans",
          // Modal's base w-full covers the full-width dimension of top/bottom drawers.
          $ && "h-full",
          l
        ),
        style: {
          ...c,
          // Prop-driven dimensions are runtime values, so they must stay inline.
          ...$ ? { width: a } : { height: r },
          // Explicit styles take precedence over inherited tokens and dimensions.
          ...n
        },
        "data-anchor": e
      }
    )
  ] });
}
function Ut({
  brand: e,
  links: a,
  brandHref: r = "#top",
  activeHref: i,
  ariaLabel: l = "Main navigation",
  className: o,
  ...n
}) {
  const [d, p] = j(!1), u = ie();
  le(() => {
    if (!d) return;
    const c = Be(() => p(!1));
    return document.addEventListener("keydown", c), () => document.removeEventListener("keydown", c);
  }, [d]);
  const f = () => a.map((c) => /* @__PURE__ */ t(
    ze,
    {
      underline: "none",
      weight: "medium",
      href: c.href,
      "aria-current": i === c.href ? "page" : void 0,
      onClick: () => p(!1),
      className: s(
        "rounded-sm leading-[inherit] transition-colors hover:text-palette-primary-main focus-visible:outline-offset-4",
        i === c.href ? "text-palette-primary-main" : "text-text-primary"
      ),
      children: c.label
    },
    c.href
  ));
  return /* @__PURE__ */ b(
    "header",
    {
      ...n,
      className: s(
        "sticky top-0 z-40 w-full min-w-0 border-b border-border-subtle bg-background-surface [container-type:inline-size]",
        o
      ),
      children: [
        /* @__PURE__ */ b("div", { className: "mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8", children: [
          /* @__PURE__ */ t(
            ze,
            {
              underline: "none",
              size: "lg",
              weight: "bold",
              href: r,
              className: "min-w-0 truncate rounded-sm leading-[inherit] focus-visible:outline-offset-4",
              children: e
            }
          ),
          /* @__PURE__ */ t("nav", { "aria-label": l, className: "hidden items-center gap-8 [@container(min-width:768px)]:flex", children: f() }),
          /* @__PURE__ */ t(
            ea,
            {
              shape: "square",
              className: "size-11 [@container(min-width:768px)]:hidden",
              "aria-label": d ? "Close navigation menu" : "Open navigation menu",
              "aria-expanded": d,
              "aria-controls": u,
              onClick: () => p((c) => !c),
              children: d ? /* @__PURE__ */ t(Ee, { className: "size-6" }) : /* @__PURE__ */ t(ar, { className: "size-6" })
            }
          )
        ] }),
        d && /* @__PURE__ */ t(
          "nav",
          {
            id: u,
            "aria-label": l,
            className: "flex flex-col gap-1 border-t border-border-subtle px-4 py-3 [@container(min-width:768px)]:hidden",
            children: a.map((c) => /* @__PURE__ */ t(
              ze,
              {
                underline: "none",
                weight: "medium",
                href: c.href,
                "aria-current": i === c.href ? "page" : void 0,
                onClick: () => p(!1),
                className: s(
                  "flex min-h-11 items-center rounded-md px-3 py-2.5 leading-[inherit] transition-colors hover:bg-action-hover",
                  i === c.href ? "text-palette-primary-main" : "text-text-primary"
                ),
                children: c.label
              },
              c.href
            ))
          }
        )
      ]
    }
  );
}
function qi(e) {
  return (a) => {
    a.key !== "ArrowLeft" && a.key !== "ArrowRight" || (a.preventDefault(), e(a.key === "ArrowLeft" ? -1 : 1));
  };
}
const ba = "pointer-events-auto [@media(hover:hover)]:pointer-events-none group-hover:pointer-events-auto group-focus-within:pointer-events-auto", Hi = [
  { label: "Previous project", direction: -1, position: "left-3", Icon: xa },
  { label: "Next project", direction: 1, position: "right-3", Icon: Pa }
];
function Kt({
  items: e,
  heading: a = "Portfolio",
  allLabel: r = "All",
  ariaLabel: i = "Portfolio projects",
  className: l,
  gridClassName: o,
  showHoverActions: n = !1,
  filterStyle: d = "default",
  onFilterChange: p,
  onProjectClick: u,
  onPreviewOpen: f,
  onPreviewClose: c,
  onPreviewChange: m,
  ...$
}) {
  const [h, w] = j(null), [g, k] = j(null), x = Ge(
    () => h === null ? e : e.filter((y) => y.category === h),
    [e, h]
  ), D = g === null ? void 0 : x[g], z = D !== void 0, I = Ge(() => Array.from(new Set(e.map((y) => y.category))), [e]), B = d === "default" || d === "underline", S = Ve(
    (y) => {
      if (g === null || !x.length) return;
      const T = (g + y + x.length) % x.length;
      k(T), m?.(x[T]);
    },
    [g, x, m]
  );
  le(() => {
    if (!z) return;
    const y = qi(S);
    return document.addEventListener("keydown", y), () => document.removeEventListener("keydown", y);
  }, [z, S]), le(() => {
    k(null);
  }, [h]);
  const N = () => {
    k(null), D && c?.(D);
  }, L = (y, T) => {
    T.focus(), k(y), f?.(x[y]);
  };
  return /* @__PURE__ */ b(
    "section",
    {
      ...$,
      "aria-label": i,
      className: s("mx-auto w-full max-w-7xl px-4 py-12 font-sans sm:px-6 lg:px-8", l),
      children: [
        /* @__PURE__ */ t(Ze, { level: "h2", className: "mb-6 text-center text-28 leading-[inherit]", children: a }),
        /* @__PURE__ */ t("div", { className: "mb-8 flex flex-wrap justify-center gap-2", role: "group", "aria-label": "Filter projects", children: [null, ...I].map((y) => /* @__PURE__ */ t(
          Va,
          {
            type: "button",
            size: "sm",
            shape: d === "pill" ? "pill" : "rectangle",
            variant: B ? "text" : h === y ? "default" : "label",
            className: s(
              B && "rounded-none border-b-2 border-transparent text-text-primary",
              B && h === y && "border-palette-primary-text"
            ),
            "aria-pressed": h === y,
            onClick: () => {
              w(y), p?.(y);
            },
            children: y ?? r
          },
          y ?? r
        )) }),
        x.length > 0 ? /* @__PURE__ */ t("ul", { className: s("grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3", o), children: x.map((y, T) => /* @__PURE__ */ t("li", { children: /* @__PURE__ */ b("div", { className: "group relative", children: [
          /* @__PURE__ */ b(
            "button",
            {
              type: "button",
              onClick: (P) => L(T, P.currentTarget),
              "aria-label": `View ${y.title}`,
              className: "block w-full overflow-hidden rounded-md border border-border-subtle bg-background-surface text-left shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current",
              children: [
                /* @__PURE__ */ t("span", { className: "relative block aspect-[4/3] overflow-hidden bg-action-hover", children: /* @__PURE__ */ t(
                  "img",
                  {
                    src: y.image,
                    alt: y.alt,
                    loading: "lazy",
                    className: "size-full object-cover transition-transform duration-300 group-hover:scale-105"
                  }
                ) }),
                /* @__PURE__ */ b("span", { className: s("block p-4", n && "sr-only"), children: [
                  /* @__PURE__ */ t("span", { className: "block text-18 font-semibold text-text-primary", children: y.title }),
                  /* @__PURE__ */ t("span", { className: "mt-1 block text-13 text-text-secondary", children: y.category })
                ] })
              ]
            }
          ),
          n && /* @__PURE__ */ b("div", { className: "pointer-events-none absolute inset-1.5 flex flex-col items-center justify-center gap-4 rounded-sm bg-background-surface text-text-primary transition-opacity duration-300 motion-reduce:transition-none [@media(hover:hover)]:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100", children: [
            /* @__PURE__ */ t(
              fe,
              {
                size: "sm",
                weight: "semibold",
                textTransform: "uppercase",
                "aria-hidden": "true",
                className: "bg-background-surface text-center tracking-widest transition-transform duration-300 motion-reduce:transition-none [@media(hover:hover)]:invisible [@media(hover:hover)]:group-hover:visible [@media(hover:hover)]:group-focus-within:visible [@media(hover:hover)]:-translate-y-2 group-hover:translate-y-0 group-focus-within:translate-y-0",
                children: y.title
              }
            ),
            /* @__PURE__ */ b("div", { className: "flex items-center justify-center gap-2 transition-transform duration-300 motion-reduce:transition-none [@media(hover:hover)]:translate-y-2 group-hover:translate-y-0 group-focus-within:translate-y-0", children: [
              y.href && /* @__PURE__ */ t(
                ze,
                {
                  href: y.href,
                  onClick: () => u?.(y),
                  underline: "none",
                  "aria-label": `Visit ${y.title}`,
                  title: "Visit project",
                  className: s(
                    ba,
                    "inline-flex size-10 items-center justify-center rounded-full transition-colors hover:bg-palette-primary-dark focus:bg-palette-primary-dark focus-visible:outline-palette-primary-graphic",
                    ae.primary.default,
                    ae.primary.defaultText
                  ),
                  children: /* @__PURE__ */ t(rr, { "aria-hidden": "true", className: "size-4" })
                }
              ),
              /* @__PURE__ */ t(
                ea,
                {
                  type: "button",
                  variant: "default",
                  tone: "primary",
                  title: "Preview project",
                  className: ba,
                  "aria-label": `Preview ${y.title}`,
                  onClick: (P) => L(T, P.currentTarget),
                  children: /* @__PURE__ */ t(ir, { "aria-hidden": "true", className: "size-4" })
                }
              )
            ] })
          ] })
        ] }) }, y.id ?? `${y.image}-${y.title}`)) }) : /* @__PURE__ */ t(fe, { tone: "muted", className: "py-8 text-center", children: "No projects in this category." }),
        D && /* @__PURE__ */ b(
          aa,
          {
            open: !0,
            onClose: N,
            title: D.title,
            description: D.category,
            closeButtonLabel: "Close project preview",
            panelClassName: "max-w-5xl p-4 sm:p-6",
            className: "font-sans sm:p-8",
            children: [
              /* @__PURE__ */ b("div", { className: "relative", children: [
                /* @__PURE__ */ t(
                  "img",
                  {
                    src: D.image,
                    alt: D.alt,
                    className: "max-h-[70vh] w-full rounded-md object-contain"
                  }
                ),
                x.length > 1 && Hi.map(({ label: y, direction: T, position: P, Icon: M }) => /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    "aria-label": y,
                    onClick: () => S(T),
                    className: s(
                      "absolute top-1/2 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-background-surface/90 text-text-primary shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current",
                      P
                    ),
                    children: /* @__PURE__ */ t(M, { "aria-hidden": "true", className: "size-6" })
                  },
                  T
                ))
              ] }),
              D.description && /* @__PURE__ */ t(fe, { tone: "muted", className: "mt-4", children: D.description }),
              /* @__PURE__ */ b(fe, { variant: "body2", tone: "muted", className: "mt-3 text-right", "aria-live": "polite", children: [
                (g ?? 0) + 1,
                " of ",
                x.length
              ] })
            ]
          }
        )
      ]
    }
  );
}
const Xi = {
  top: "bottom-full left-1/2 -translate-x-1/2 pb-2",
  bottom: "top-full left-1/2 -translate-x-1/2 pt-2",
  left: "right-full top-1/2 -translate-y-1/2 pr-2",
  right: "left-full top-1/2 -translate-y-1/2 pl-2"
};
function _t({ children: e, title: a, placement: r = "top", tone: i, className: l }) {
  const o = ie(), [n, d] = j(!1), [p, u] = j(!1), [f, c] = j(!1), m = !f && (n || p) && a != null && a !== "";
  le(() => {
    if (!m) return;
    const w = (g) => {
      g.key === "Escape" && c(!0);
    };
    return document.addEventListener("keydown", w), () => document.removeEventListener("keydown", w);
  }, [m]);
  const $ = [e.props["aria-describedby"], m ? o : void 0].filter(Boolean).join(" ") || void 0, h = i ? ae[i] : void 0;
  return /* @__PURE__ */ b(
    "span",
    {
      className: "relative inline-flex",
      onMouseEnter: () => {
        d(!0), p || c(!1);
      },
      onMouseLeave: () => {
        d(!1), p || c(!1);
      },
      onFocus: () => {
        u(!0), n || c(!1);
      },
      onBlur: (w) => {
        w.currentTarget.contains(w.relatedTarget) || (u(!1), n || c(!1));
      },
      children: [
        lr(e, { "aria-describedby": $ }),
        m && /* @__PURE__ */ t("span", { className: s("absolute z-50", Xi[r]), children: /* @__PURE__ */ t(
          "span",
          {
            id: o,
            role: "tooltip",
            className: s(
              "block w-max max-w-60 rounded-md px-2 py-1 font-sans text-12 shadow-md",
              h ? s(h.default, h.defaultText) : "bg-text-primary text-background-surface",
              l
            ),
            children: a
          }
        ) })
      ]
    }
  );
}
const ha = "bg-action-disabled", Ji = "text-13 font-semibold text-misc-bg-white";
function qa(e, a, r) {
  if (!Number.isSafeInteger(a) || a < 0 || a >= r)
    throw new RangeError(`Stepper ${e} must be within the step count.`);
}
function Qi({
  steps: e,
  tone: a = "primary",
  completedIcon: r,
  getStepLabel: i,
  className: l,
  activeIndex: o,
  onSelect: n,
  ...d
}) {
  qa("activeStep", o, e.length);
  const p = ae[a], u = (f, c) => `Step ${c + 1}: ${f.title}`;
  return /* @__PURE__ */ t(
    "ol",
    {
      ...d,
      className: s("m-0 list-none p-4 font-sans", l),
      "aria-label": d["aria-label"] ?? "Progress",
      children: e.map((f, c) => {
        const m = c < o, $ = c === o, h = c === e.length - 1, w = m || $ ? p.default : ha, g = m ? p.default : ha, k = $ ? p.text : m ? "text-text-primary" : "text-text-secondary", x = (i ?? u)(f, c), D = m ? r ?? /* @__PURE__ */ t("span", { "aria-hidden": "true", className: "inline-flex size-4 items-center justify-center", children: /* @__PURE__ */ t(qe, { className: "size-4" }) }) : f.icon ?? /* @__PURE__ */ t("span", { className: Ji, children: c + 1 });
        return /* @__PURE__ */ b("li", { className: "flex", children: [
          /* @__PURE__ */ b("div", { className: "mr-3 flex items-center flex-col", children: [
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                "aria-label": `Select ${x.toLowerCase()}`,
                "aria-current": $ ? "step" : void 0,
                onClick: () => n(c),
                className: s(
                  "relative z-10 inline-flex size-8 shrink-0 items-center justify-center rounded-full outline-none",
                  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
                  p.outlineText,
                  w
                ),
                children: D
              }
            ),
            h ? null : /* @__PURE__ */ t("span", { "aria-hidden": "true", className: s("my-1 min-h-8 w-0.5 flex-1", g) })
          ] }),
          /* @__PURE__ */ b("div", { className: "min-w-0 flex-1 pb-6", children: [
            /* @__PURE__ */ b(
              "button",
              {
                type: "button",
                "aria-label": x,
                "aria-current": $ ? "step" : void 0,
                onClick: () => n(c),
                className: s(
                  "block w-full rounded-sm text-left outline-none",
                  f.description ? "" : "min-h-8 flex items-center",
                  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                ),
                children: [
                  /* @__PURE__ */ t("span", { className: s("block text-15 font-semibold", k), children: f.title }),
                  f.description ? /* @__PURE__ */ t("span", { className: "mt-0.5 block text-13 text-text-secondary", children: f.description }) : null
                ]
              }
            ),
            $ && f.content ? /* @__PURE__ */ t("div", { className: "mt-3", children: f.content }) : null
          ] })
        ] }, c);
      })
    }
  );
}
function qt({
  steps: e,
  activeStep: a,
  defaultStep: r = 0,
  onStepPress: i,
  ...l
}) {
  if (e.length === 0) throw new RangeError("Stepper steps must contain at least one step.");
  const [o, n] = j(r);
  return qa("defaultStep", a ?? o, e.length), /* @__PURE__ */ t(Qi, { ...l, steps: e, activeIndex: a ?? o, onSelect: (u) => {
    a === void 0 && n(u), i?.(u);
  } });
}
const Ae = {
  Variables: {
    Dark: {
      Theme: {
        "chip-background": {
          $value: "#e1def514"
        },
        "input-border": {
          $value: "#e1def538",
          $description: "Border style for standard variant Text Field & Select"
        },
        "filled-input-bg": {
          $value: "#e1def50f"
        },
        "backdrop-overlay": {
          $value: "#17192599",
          $description: "Backdrop overlay style"
        },
        "outline-border": {
          $value: "#e1def53d"
        },
        divider: {
          $value: "#e1def51f",
          $description: "Divider fill color"
        },
        "action-focus": {
          $value: "#e1def51a",
          $description: "Fill background for components in focus state (List, Table, etc)"
        },
        "action-disabled-bg": {
          $value: "#e1def529",
          $description: "Fill background for components in disabled state (List, Table, etc)"
        },
        "action-disabled": {
          $value: "#e1def54d",
          $description: "Content color for components in disabled state (Button, List, Table, etc)"
        },
        "action-selected": {
          $value: "#e1def514",
          $description: "Fill background for components in selected state (List, Table, etc)"
        },
        "action-hover": {
          $value: "#e1def50f",
          $description: "Fill background for components in hover state (List, Table, etc)"
        },
        "text-disabled": {
          $value: "#e1def566"
        },
        "text-subtitle": {
          $value: "#e1def58c",
          $description: "Text primary"
        },
        "action-active": {
          $value: "#e1def599",
          $description: "Fill color for components in active state (List, Table, etc)"
        },
        "text-secondary": {
          $value: "#e1def5b2",
          $description: "Text secondary"
        },
        "text-primary": {
          $value: "#e1def5e5",
          $description: "Text primary"
        },
        $type: "color"
      },
      "Color-Palette": {
        "gray-opacity-darker": {
          $value: "{Primitives.Dark.Opacity-Color.Gray.gray-38}"
        },
        "gray-opacity-dark": {
          $value: "{Primitives.Dark.Opacity-Color.Gray.gray-32}"
        },
        "gray-opacity-main": {
          $value: "{Primitives.Dark.Opacity-Color.Gray.gray-24}"
        },
        "gray-opacity-light": {
          $value: "{Primitives.Dark.Opacity-Color.Gray.gray-16}"
        },
        "gray-opacity-lighter": {
          $value: "{Primitives.Dark.Opacity-Color.Gray.gray-8}"
        },
        "success-opacity-darker": {
          $value: "{Primitives.Dark.Opacity-Color.Success.success-38}"
        },
        "success-opacity-dark": {
          $value: "{Primitives.Dark.Opacity-Color.Success.success-32}"
        },
        "success-opacity-main": {
          $value: "{Primitives.Dark.Opacity-Color.Success.success-24}"
        },
        "success-opacity-light": {
          $value: "{Primitives.Dark.Opacity-Color.Success.success-16}"
        },
        "success-opacity-lighter": {
          $value: "{Primitives.Dark.Opacity-Color.Success.success-8}"
        },
        "success-dark": {
          $value: "{Primitives.Dark.Color.Success.success-600}",
          $description: "Alternative dark shade"
        },
        "success-main": {
          $value: "{Primitives.Dark.Color.Success.success-500}",
          $description: "Used for alert component"
        },
        "success-light": {
          $value: "{Primitives.Dark.Color.Success.success-400}",
          $description: "Alternative light shade"
        },
        "info-opacity-darker": {
          $value: "{Primitives.Dark.Opacity-Color.Info.info-38}"
        },
        "info-opacity-dark": {
          $value: "{Primitives.Dark.Opacity-Color.Info.info-32}"
        },
        "info-opacity-main": {
          $value: "{Primitives.Dark.Opacity-Color.Info.info-24}"
        },
        "info-opacity-light": {
          $value: "{Primitives.Dark.Opacity-Color.Info.info-16}"
        },
        "info-opacity-lighter": {
          $value: "{Primitives.Dark.Opacity-Color.Info.info-8}"
        },
        "info-dark": {
          $value: "{Primitives.Dark.Color.Info.info-600}",
          $description: "Alternative dark shade"
        },
        "info-main": {
          $value: "{Primitives.Dark.Color.Info.info-500}",
          $description: "Used for alert component"
        },
        "info-light": {
          $value: "{Primitives.Dark.Color.Info.info-400}",
          $description: "Alternative light shade"
        },
        "warning-opacity-darker": {
          $value: "{Primitives.Dark.Opacity-Color.Warning.warning-38}"
        },
        "warning-opacity-dark": {
          $value: "{Primitives.Dark.Opacity-Color.Warning.warning-32}"
        },
        "warning-opacity-main": {
          $value: "{Primitives.Dark.Opacity-Color.Warning.warning-24}"
        },
        "warning-opacity-light": {
          $value: "{Primitives.Dark.Opacity-Color.Warning.warning-16}"
        },
        "warning-opacity-lighter": {
          $value: "{Primitives.Dark.Opacity-Color.Warning.warning-8}"
        },
        "warning-dark": {
          $value: "{Primitives.Dark.Color.Warning.warning-600}",
          $description: "Alternative dark shade"
        },
        "warning-main": {
          $value: "{Primitives.Dark.Color.Warning.warning-500}",
          $description: "Used for alert component"
        },
        "warning-light": {
          $value: "{Primitives.Dark.Color.Warning.warning-400}",
          $description: "Alternative light shade"
        },
        "error-opacity-darker": {
          $value: "{Primitives.Dark.Opacity-Color.Error.error-38}"
        },
        "error-opacity-dark": {
          $value: "{Primitives.Dark.Opacity-Color.Error.error-32}"
        },
        "error-opacity-main": {
          $value: "{Primitives.Dark.Opacity-Color.Error.error-24}"
        },
        "error-opacity-light": {
          $value: "{Primitives.Dark.Opacity-Color.Error.error-16}"
        },
        "error-opacity-lighter": {
          $value: "{Primitives.Dark.Opacity-Color.Error.error-8}"
        },
        "error-dark": {
          $value: "{Primitives.Dark.Color.Error.error-600}",
          $description: "Alternative dark shade"
        },
        "error-main": {
          $value: "{Primitives.Dark.Color.Error.error-500}",
          $description: "Used for alert component"
        },
        "error-light": {
          $value: "{Primitives.Dark.Color.Error.error-400}",
          $description: "Alternative light shade"
        },
        "secondary-opacity-darker": {
          $value: "{Primitives.Dark.Opacity-Color.Secondary.secondary-38}"
        },
        "secondary-opacity-dark": {
          $value: "{Primitives.Dark.Opacity-Color.Secondary.secondary-32}"
        },
        "secondary-opacity-main": {
          $value: "{Primitives.Dark.Opacity-Color.Secondary.secondary-24}"
        },
        "secondary-opacity-light": {
          $value: "{Primitives.Dark.Opacity-Color.Secondary.secondary-16}"
        },
        "secondary-opacity-lighter": {
          $value: "{Primitives.Dark.Opacity-Color.Secondary.secondary-8}"
        },
        "secondary-dark": {
          $value: "{Primitives.Dark.Color.Secondary.secondary-600}",
          $description: "Alternative dark shade"
        },
        "secondary-main": {
          $value: "{Primitives.Dark.Color.Secondary.secondary-500}",
          $description: "Secondary color used by most components"
        },
        "secondary-light": {
          $value: "{Primitives.Dark.Color.Secondary.secondary-400}",
          $description: "Alternative light shade"
        },
        "primary-opacity-darker": {
          $value: "{Primitives.Dark.Opacity-Color.Primary.primary-38}"
        },
        "primary-opacity-dark": {
          $value: "{Primitives.Dark.Opacity-Color.Primary.primary-32}"
        },
        "primary-opacity-main": {
          $value: "{Primitives.Dark.Opacity-Color.Primary.primary-24}"
        },
        "primary-opacity-light": {
          $value: "{Primitives.Dark.Opacity-Color.Primary.primary-16}"
        },
        "primary-opacity-lighter": {
          $value: "{Primitives.Dark.Opacity-Color.Primary.primary-8}"
        },
        "primary-dark": {
          $value: "{Primitives.Dark.Color.Primary.primary-600}",
          $description: "Alternative dark shade"
        },
        "primary-main": {
          $value: "{Primitives.Dark.Color.Primary.primary-500}",
          $description: "Main color used by most components"
        },
        "primary-light": {
          $value: "{Primitives.Dark.Color.Primary.primary-400}",
          $description: "Alternative light shade"
        },
        $type: "color"
      },
      Padding: {
        "p-1": {
          $value: "{Primitives.Dark.Padding.padding-1}"
        },
        "p-2": {
          $value: "{Primitives.Dark.Padding.padding-2}"
        },
        "p-3": {
          $value: "{Primitives.Dark.Padding.padding-3}"
        },
        "p-4": {
          $value: "{Primitives.Dark.Padding.padding-4}"
        },
        "p-5": {
          $value: "{Primitives.Dark.Padding.padding-5}"
        },
        "p-6": {
          $value: "{Primitives.Dark.Padding.padding-6}"
        },
        "p-7": {
          $value: "{Primitives.Dark.Padding.padding-7}"
        },
        "p-8": {
          $value: "{Primitives.Dark.Padding.padding-8}"
        },
        "p-9": {
          $value: "{Primitives.Dark.Padding.padding-9}"
        },
        "p-10": {
          $value: "{Primitives.Dark.Padding.padding-10}"
        },
        "p-11": {
          $value: "{Primitives.Dark.Padding.padding-11}"
        },
        "p-12": {
          $value: "{Primitives.Dark.Padding.padding-12}"
        },
        "p-13": {
          $value: "{Primitives.Dark.Padding.padding-13}"
        },
        "p-14": {
          $value: "{Primitives.Dark.Padding.padding-14}"
        },
        "p-15": {
          $value: "{Primitives.Dark.Padding.padding-15}"
        },
        "p-16": {
          $value: "{Primitives.Dark.Padding.padding-16}"
        },
        "p-25": {
          $value: "{Primitives.Dark.Padding.padding-25}"
        },
        $type: "dimension"
      },
      Gap: {
        "gap-1": {
          $value: "{Primitives.Dark.Gap.gap-1}"
        },
        "gap-2": {
          $value: "{Primitives.Dark.Gap.gap-2}"
        },
        "gap-3": {
          $value: "{Primitives.Dark.Gap.gap-3}"
        },
        "gap-4": {
          $value: "{Primitives.Dark.Gap.gap-4}"
        },
        "gap-5": {
          $value: "{Primitives.Dark.Gap.gap-5}"
        },
        "gap-6": {
          $value: "{Primitives.Dark.Gap.gap-6}"
        },
        "gap-7": {
          $value: "{Primitives.Dark.Gap.gap-7}"
        },
        "gap-8": {
          $value: "{Primitives.Dark.Gap.gap-8}"
        },
        "gap-9": {
          $value: "{Primitives.Dark.Gap.gap-9}"
        },
        "gap-10": {
          $value: "{Primitives.Dark.Gap.gap-10}"
        },
        "gap-11": {
          $value: "{Primitives.Dark.Gap.gap-11}"
        },
        "gap-12": {
          $value: "{Primitives.Dark.Gap.gap-12}"
        },
        "gap-13": {
          $value: "{Primitives.Dark.Gap.gap-13}"
        },
        "gap-14": {
          $value: "{Primitives.Dark.Gap.gap-14}"
        },
        "gap-15": {
          $value: "{Primitives.Dark.Gap.gap-15}"
        },
        "gap-16": {
          $value: "{Primitives.Dark.Gap.gap-16}"
        },
        $type: "dimension"
      },
      "Border-Radius": {
        "border-radius-xs": {
          $value: "{Primitives.Dark.Border-Radius.border-radius-xs}"
        },
        "border-radius-sm": {
          $value: "{Primitives.Dark.Border-Radius.border-radius-sm}"
        },
        "border-radius-md": {
          $value: "{Primitives.Dark.Border-Radius.border-radius-md}"
        },
        "border-radius-lg": {
          $value: "{Primitives.Dark.Border-Radius.border-radius-lg}"
        },
        "border-radius-xl": {
          $value: "{Primitives.Dark.Border-Radius.border-radius-xl}"
        },
        "border-round": {
          $value: "{Primitives.Dark.Border-Radius.border-round}"
        },
        $type: "dimension"
      },
      Misc: {
        "card-header": {
          $value: "24px",
          $type: "dimension"
        },
        "card-padding": {
          $value: "24px",
          $type: "dimension"
        },
        "card-footer": {
          $value: "24px",
          $type: "dimension"
        },
        "form-gap": {
          $value: "24px",
          $type: "dimension"
        },
        "container-xl": {
          $value: "1140px",
          $type: "dimension"
        },
        paper: {
          $value: "#2f3349",
          $type: "color"
        },
        "body-bg": {
          $value: "#25293c",
          $type: "color"
        },
        "grey-light": {
          $value: "#353a52",
          $type: "color"
        },
        "bg-white": {
          $value: "#ffffff",
          $type: "color"
        },
        "bg-black": {
          $value: "#000000",
          $type: "color"
        },
        "chat-bg": {
          $value: "#202534",
          $type: "color"
        },
        "bg-facebook": {
          $value: "#4267b2",
          $type: "color"
        },
        "bg-twitter": {
          $value: "#1da1f2",
          $type: "color"
        },
        "bg-linkedin": {
          $value: "#007bb6",
          $type: "color"
        },
        "track-bg": {
          $value: "#3a3f57",
          $type: "color"
        },
        "table-header": {
          $value: "#2f3349",
          $type: "color"
        },
        "avatar-bg": {
          $value: "#373b50",
          $type: "color"
        },
        snackbar: {
          $value: "#f7f4ff",
          $type: "color",
          $description: "Snackbar background color"
        }
      }
    },
    Light: {
      Theme: {
        "chip-background": {
          $value: "#2f2b3d14"
        },
        "input-border": {
          $value: "#2f2b3d38",
          $description: "Border style for standard variant Text Field & Select"
        },
        "filled-input-bg": {
          $value: "#2f2b3d0f"
        },
        "backdrop-overlay": {
          $value: "#2f2b3d80",
          $description: "Backdrop overlay style"
        },
        "outline-border": {
          $value: "#2f2b3d3d"
        },
        divider: {
          $value: "#2f2b3d1f",
          $description: "Divider fill color"
        },
        "action-focus": {
          $value: "#2f2b3d1a",
          $description: "Fill background for components in focus state (List, Table, etc)"
        },
        "action-disabled-bg": {
          $value: "#2f2b3d29",
          $description: "Fill background for components in disabled state (List, Table, etc)"
        },
        "action-disabled": {
          $value: "#2f2b3d4d",
          $description: "Content color for components in disabled state (Button, List, Table, etc)"
        },
        "action-selected": {
          $value: "#2f2b3d14",
          $description: "Fill background for components in selected state (List, Table, etc)"
        },
        "action-hover": {
          $value: "#2f2b3d0f",
          $description: "Fill background for components in hover state (List, Table, etc)"
        },
        "text-disabled": {
          $value: "#2f2b3d66"
        },
        "text-subtitle": {
          $value: "#2f2b3d8c",
          $description: "Text primary"
        },
        "action-active": {
          $value: "#2f2b3d99",
          $description: "Fill color for components in active state (List, Table, etc)"
        },
        "text-secondary": {
          $value: "#2f2b3db2",
          $description: "Text secondary"
        },
        "text-primary": {
          $value: "#2f2b3de5",
          $description: "Text primary"
        },
        $type: "color"
      },
      "Color-Palette": {
        "gray-opacity-darker": {
          $value: "{Primitives.Light.Opacity-Color.Gray.gray-38}"
        },
        "gray-opacity-dark": {
          $value: "{Primitives.Light.Opacity-Color.Gray.gray-32}"
        },
        "gray-opacity-main": {
          $value: "{Primitives.Light.Opacity-Color.Gray.gray-24}"
        },
        "gray-opacity-light": {
          $value: "{Primitives.Light.Opacity-Color.Gray.gray-16}"
        },
        "gray-opacity-lighter": {
          $value: "{Primitives.Light.Opacity-Color.Gray.gray-8}"
        },
        "success-opacity-darker": {
          $value: "{Primitives.Light.Opacity-Color.Success.success-38}"
        },
        "success-opacity-dark": {
          $value: "{Primitives.Light.Opacity-Color.Success.success-32}"
        },
        "success-opacity-main": {
          $value: "{Primitives.Light.Opacity-Color.Success.success-24}"
        },
        "success-opacity-light": {
          $value: "{Primitives.Light.Opacity-Color.Success.success-16}"
        },
        "success-opacity-lighter": {
          $value: "{Primitives.Light.Opacity-Color.Success.success-8}"
        },
        "success-dark": {
          $value: "{Primitives.Light.Color.Success.success-600}",
          $description: "Alternative dark shade"
        },
        "success-main": {
          $value: "{Primitives.Light.Color.Success.success-500}",
          $description: "Used for alert component"
        },
        "success-light": {
          $value: "{Primitives.Light.Color.Success.success-400}",
          $description: "Alternative light shade"
        },
        "info-opacity-darker": {
          $value: "{Primitives.Light.Opacity-Color.Info.info-38}"
        },
        "info-opacity-dark": {
          $value: "{Primitives.Light.Opacity-Color.Info.info-32}"
        },
        "info-opacity-main": {
          $value: "{Primitives.Light.Opacity-Color.Info.info-24}"
        },
        "info-opacity-light": {
          $value: "{Primitives.Light.Opacity-Color.Info.info-16}"
        },
        "info-opacity-lighter": {
          $value: "{Primitives.Light.Opacity-Color.Info.info-8}"
        },
        "info-dark": {
          $value: "{Primitives.Light.Color.Info.info-600}",
          $description: "Alternative dark shade"
        },
        "info-main": {
          $value: "{Primitives.Light.Color.Info.info-500}",
          $description: "Used for alert component"
        },
        "info-light": {
          $value: "{Primitives.Light.Color.Info.info-400}",
          $description: "Alternative light shade"
        },
        "warning-opacity-darker": {
          $value: "{Primitives.Light.Opacity-Color.Warning.warning-38}"
        },
        "warning-opacity-dark": {
          $value: "{Primitives.Light.Opacity-Color.Warning.warning-32}"
        },
        "warning-opacity-main": {
          $value: "{Primitives.Light.Opacity-Color.Warning.warning-24}"
        },
        "warning-opacity-light": {
          $value: "{Primitives.Light.Opacity-Color.Warning.warning-16}"
        },
        "warning-opacity-lighter": {
          $value: "{Primitives.Light.Opacity-Color.Warning.warning-8}"
        },
        "warning-dark": {
          $value: "{Primitives.Light.Color.Warning.warning-600}",
          $description: "Alternative dark shade"
        },
        "warning-main": {
          $value: "{Primitives.Light.Color.Warning.warning-500}",
          $description: "Used for alert component"
        },
        "warning-light": {
          $value: "{Primitives.Light.Color.Warning.warning-400}",
          $description: "Alternative light shade"
        },
        "error-opacity-darker": {
          $value: "{Primitives.Light.Opacity-Color.Error.error-38}"
        },
        "error-opacity-dark": {
          $value: "{Primitives.Light.Opacity-Color.Error.error-32}"
        },
        "error-opacity-main": {
          $value: "{Primitives.Light.Opacity-Color.Error.error-24}"
        },
        "error-opacity-light": {
          $value: "{Primitives.Light.Opacity-Color.Error.error-16}"
        },
        "error-opacity-lighter": {
          $value: "{Primitives.Light.Opacity-Color.Error.error-8}"
        },
        "error-dark": {
          $value: "{Primitives.Light.Color.Error.error-600}",
          $description: "Alternative dark shade"
        },
        "error-main": {
          $value: "{Primitives.Light.Color.Error.error-500}",
          $description: "Used for alert component"
        },
        "error-light": {
          $value: "{Primitives.Light.Color.Error.error-400}",
          $description: "Alternative light shade"
        },
        "secondary-opacity-darker": {
          $value: "{Primitives.Light.Opacity-Color.Secondary.secondary-38}"
        },
        "secondary-opacity-dark": {
          $value: "{Primitives.Light.Opacity-Color.Secondary.secondary-32}"
        },
        "secondary-opacity-main": {
          $value: "{Primitives.Light.Opacity-Color.Secondary.secondary-24}"
        },
        "secondary-opacity-light": {
          $value: "{Primitives.Light.Opacity-Color.Secondary.secondary-16}"
        },
        "secondary-opacity-lighter": {
          $value: "{Primitives.Light.Opacity-Color.Secondary.secondary-8}"
        },
        "secondary-dark": {
          $value: "{Primitives.Light.Color.Secondary.secondary-600}",
          $description: "Alternative dark shade"
        },
        "secondary-main": {
          $value: "{Primitives.Light.Color.Secondary.secondary-500}",
          $description: "Secondary color used by most components"
        },
        "secondary-light": {
          $value: "{Primitives.Light.Color.Secondary.secondary-400}",
          $description: "Alternative light shade"
        },
        "primary-opacity-darker": {
          $value: "{Primitives.Light.Opacity-Color.Primary.primary-38}"
        },
        "primary-opacity-dark": {
          $value: "{Primitives.Light.Opacity-Color.Primary.primary-32}"
        },
        "primary-opacity-main": {
          $value: "{Primitives.Light.Opacity-Color.Primary.primary-24}"
        },
        "primary-opacity-light": {
          $value: "{Primitives.Light.Opacity-Color.Primary.primary-16}"
        },
        "primary-opacity-lighter": {
          $value: "{Primitives.Light.Opacity-Color.Primary.primary-8}"
        },
        "primary-dark": {
          $value: "{Primitives.Light.Color.Primary.primary-600}",
          $description: "Alternative dark shade"
        },
        "primary-main": {
          $value: "{Primitives.Light.Color.Primary.primary-500}",
          $description: "Main color used by most components"
        },
        "primary-light": {
          $value: "{Primitives.Light.Color.Primary.primary-400}",
          $description: "Alternative light shade"
        },
        $type: "color"
      },
      Padding: {
        "p-1": {
          $value: "{Primitives.Light.Padding.padding-1}"
        },
        "p-2": {
          $value: "{Primitives.Light.Padding.padding-2}"
        },
        "p-3": {
          $value: "{Primitives.Light.Padding.padding-3}"
        },
        "p-4": {
          $value: "{Primitives.Light.Padding.padding-4}"
        },
        "p-5": {
          $value: "{Primitives.Light.Padding.padding-5}"
        },
        "p-6": {
          $value: "{Primitives.Light.Padding.padding-6}"
        },
        "p-7": {
          $value: "{Primitives.Light.Padding.padding-7}"
        },
        "p-8": {
          $value: "{Primitives.Light.Padding.padding-8}"
        },
        "p-9": {
          $value: "{Primitives.Light.Padding.padding-9}"
        },
        "p-10": {
          $value: "{Primitives.Light.Padding.padding-10}"
        },
        "p-11": {
          $value: "{Primitives.Light.Padding.padding-11}"
        },
        "p-12": {
          $value: "{Primitives.Light.Padding.padding-12}"
        },
        "p-13": {
          $value: "{Primitives.Light.Padding.padding-13}"
        },
        "p-14": {
          $value: "{Primitives.Light.Padding.padding-14}"
        },
        "p-15": {
          $value: "{Primitives.Light.Padding.padding-15}"
        },
        "p-16": {
          $value: "{Primitives.Light.Padding.padding-16}"
        },
        "p-25": {
          $value: "{Primitives.Light.Padding.padding-25}"
        },
        $type: "dimension"
      },
      Gap: {
        "gap-1": {
          $value: "{Primitives.Light.Gap.gap-1}"
        },
        "gap-2": {
          $value: "{Primitives.Light.Gap.gap-2}"
        },
        "gap-3": {
          $value: "{Primitives.Light.Gap.gap-3}"
        },
        "gap-4": {
          $value: "{Primitives.Light.Gap.gap-4}"
        },
        "gap-5": {
          $value: "{Primitives.Light.Gap.gap-5}"
        },
        "gap-6": {
          $value: "{Primitives.Light.Gap.gap-6}"
        },
        "gap-7": {
          $value: "{Primitives.Light.Gap.gap-7}"
        },
        "gap-8": {
          $value: "{Primitives.Light.Gap.gap-8}"
        },
        "gap-9": {
          $value: "{Primitives.Light.Gap.gap-9}"
        },
        "gap-10": {
          $value: "{Primitives.Light.Gap.gap-10}"
        },
        "gap-11": {
          $value: "{Primitives.Light.Gap.gap-11}"
        },
        "gap-12": {
          $value: "{Primitives.Light.Gap.gap-12}"
        },
        "gap-13": {
          $value: "{Primitives.Light.Gap.gap-13}"
        },
        "gap-14": {
          $value: "{Primitives.Light.Gap.gap-14}"
        },
        "gap-15": {
          $value: "{Primitives.Light.Gap.gap-15}"
        },
        "gap-16": {
          $value: "{Primitives.Light.Gap.gap-16}"
        },
        $type: "dimension"
      },
      "Border-Radius": {
        "border-radius-xs": {
          $value: "{Primitives.Light.Border-Radius.border-radius-xs}"
        },
        "border-radius-sm": {
          $value: "{Primitives.Light.Border-Radius.border-radius-sm}"
        },
        "border-radius-md": {
          $value: "{Primitives.Light.Border-Radius.border-radius-md}"
        },
        "border-radius-lg": {
          $value: "{Primitives.Light.Border-Radius.border-radius-lg}"
        },
        "border-radius-xl": {
          $value: "{Primitives.Light.Border-Radius.border-radius-xl}"
        },
        "border-round": {
          $value: "{Primitives.Light.Border-Radius.border-round}"
        },
        $type: "dimension"
      },
      Misc: {
        "card-header": {
          $value: "24px",
          $type: "dimension"
        },
        "card-padding": {
          $value: "24px",
          $type: "dimension"
        },
        "card-footer": {
          $value: "24px",
          $type: "dimension"
        },
        "form-gap": {
          $value: "24px",
          $type: "dimension"
        },
        "container-xl": {
          $value: "1140px",
          $type: "dimension"
        },
        paper: {
          $value: "#ffffff",
          $type: "color"
        },
        "body-bg": {
          $value: "#f8f7fa",
          $type: "color"
        },
        "grey-light": {
          $value: "#fafafa",
          $type: "color"
        },
        "bg-white": {
          $value: "#ffffff",
          $type: "color"
        },
        "bg-black": {
          $value: "#000000",
          $type: "color"
        },
        "chat-bg": {
          $value: "#f3f2f5",
          $type: "color"
        },
        "bg-facebook": {
          $value: "#4267b2",
          $type: "color"
        },
        "bg-twitter": {
          $value: "#1da1f2",
          $type: "color"
        },
        "bg-linkedin": {
          $value: "#007bb6",
          $type: "color"
        },
        "track-bg": {
          $value: "#f1f0f2",
          $type: "color"
        },
        "table-header": {
          $value: "#ffffff",
          $type: "color"
        },
        "avatar-bg": {
          $value: "#eeedf0",
          $type: "color"
        },
        snackbar: {
          $value: "#2f2b3d",
          $type: "color",
          $description: "Snackbar background color"
        }
      }
    },
    "Pulse-Dark": {
      Theme: {
        "chip-background": {
          $value: "#f6f7f914"
        },
        "input-border": {
          $value: "#f6f7f938",
          $description: "Border style for standard variant Text Field & Select"
        },
        "filled-input-bg": {
          $value: "#f6f7f90f"
        },
        "backdrop-overlay": {
          $value: "#16181d99",
          $description: "Backdrop overlay style"
        },
        "outline-border": {
          $value: "#f6f7f93d"
        },
        divider: {
          $value: "#f6f7f91f",
          $description: "Divider fill color"
        },
        "action-focus": {
          $value: "#f6f7f91a",
          $description: "Fill background for components in focus state (List, Table, etc)"
        },
        "action-disabled-bg": {
          $value: "#f6f7f929",
          $description: "Fill background for components in disabled state (List, Table, etc)"
        },
        "action-disabled": {
          $value: "#f6f7f94d",
          $description: "Content color for components in disabled state (Button, List, Table, etc)"
        },
        "action-selected": {
          $value: "#f6f7f914",
          $description: "Fill background for components in selected state (List, Table, etc)"
        },
        "action-hover": {
          $value: "#f6f7f90f",
          $description: "Fill background for components in hover state (List, Table, etc)"
        },
        "text-disabled": {
          $value: "#99a1b366"
        },
        "text-subtitle": {
          $value: "#99a1b3",
          $description: "Text primary"
        },
        "action-active": {
          $value: "#f6f7f999",
          $description: "Fill color for components in active state (List, Table, etc)"
        },
        "text-secondary": {
          $value: "#ebecf0",
          $description: "Text secondary"
        },
        "text-primary": {
          $value: "#f6f7f9",
          $description: "Text primary"
        },
        $type: "color"
      },
      "Color-Palette": {
        "gray-opacity-darker": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Gray.gray-38}"
        },
        "gray-opacity-dark": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Gray.gray-32}"
        },
        "gray-opacity-main": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Gray.gray-24}"
        },
        "gray-opacity-light": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Gray.gray-16}"
        },
        "gray-opacity-lighter": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Gray.gray-8}"
        },
        "success-opacity-darker": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Success.success-38}"
        },
        "success-opacity-dark": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Success.success-32}"
        },
        "success-opacity-main": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Success.success-24}"
        },
        "success-opacity-light": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Success.success-16}"
        },
        "success-opacity-lighter": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Success.success-8}"
        },
        "success-dark": {
          $value: "{Primitives.Pulse-Dark.Color.Success.success-600}",
          $description: "Alternative dark shade"
        },
        "success-main": {
          $value: "{Primitives.Pulse-Dark.Color.Success.success-500}",
          $description: "Used for alert component"
        },
        "success-light": {
          $value: "{Primitives.Pulse-Dark.Color.Success.success-400}",
          $description: "Alternative light shade"
        },
        "info-opacity-darker": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Info.info-38}"
        },
        "info-opacity-dark": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Info.info-32}"
        },
        "info-opacity-main": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Info.info-24}"
        },
        "info-opacity-light": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Info.info-16}"
        },
        "info-opacity-lighter": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Info.info-8}"
        },
        "info-dark": {
          $value: "{Primitives.Pulse-Dark.Color.Info.info-600}",
          $description: "Alternative dark shade"
        },
        "info-main": {
          $value: "{Primitives.Pulse-Dark.Color.Info.info-500}",
          $description: "Used for alert component"
        },
        "info-light": {
          $value: "{Primitives.Pulse-Dark.Color.Info.info-400}",
          $description: "Alternative light shade"
        },
        "warning-opacity-darker": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Warning.warning-38}"
        },
        "warning-opacity-dark": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Warning.warning-32}"
        },
        "warning-opacity-main": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Warning.warning-24}"
        },
        "warning-opacity-light": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Warning.warning-16}"
        },
        "warning-opacity-lighter": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Warning.warning-8}"
        },
        "warning-dark": {
          $value: "{Primitives.Pulse-Dark.Color.Warning.warning-600}",
          $description: "Alternative dark shade"
        },
        "warning-main": {
          $value: "{Primitives.Pulse-Dark.Color.Warning.warning-500}",
          $description: "Used for alert component"
        },
        "warning-light": {
          $value: "{Primitives.Pulse-Dark.Color.Warning.warning-400}",
          $description: "Alternative light shade"
        },
        "error-opacity-darker": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Error.error-38}"
        },
        "error-opacity-dark": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Error.error-32}"
        },
        "error-opacity-main": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Error.error-24}"
        },
        "error-opacity-light": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Error.error-16}"
        },
        "error-opacity-lighter": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Error.error-8}"
        },
        "error-dark": {
          $value: "{Primitives.Pulse-Dark.Color.Error.error-600}",
          $description: "Alternative dark shade"
        },
        "error-main": {
          $value: "{Primitives.Pulse-Dark.Color.Error.error-500}",
          $description: "Used for alert component"
        },
        "error-light": {
          $value: "{Primitives.Pulse-Dark.Color.Error.error-400}",
          $description: "Alternative light shade"
        },
        "secondary-opacity-darker": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Secondary.secondary-38}"
        },
        "secondary-opacity-dark": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Secondary.secondary-32}"
        },
        "secondary-opacity-main": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Secondary.secondary-24}"
        },
        "secondary-opacity-light": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Secondary.secondary-16}"
        },
        "secondary-opacity-lighter": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Secondary.secondary-8}"
        },
        "secondary-dark": {
          $value: "{Primitives.Pulse-Dark.Color.Secondary.secondary-600}",
          $description: "Alternative dark shade"
        },
        "secondary-main": {
          $value: "{Primitives.Pulse-Dark.Color.Secondary.secondary-500}",
          $description: "Secondary color used by most components"
        },
        "secondary-light": {
          $value: "{Primitives.Pulse-Dark.Color.Secondary.secondary-400}",
          $description: "Alternative light shade"
        },
        "primary-opacity-darker": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Primary.primary-38}"
        },
        "primary-opacity-dark": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Primary.primary-32}"
        },
        "primary-opacity-main": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Primary.primary-24}"
        },
        "primary-opacity-light": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Primary.primary-16}"
        },
        "primary-opacity-lighter": {
          $value: "{Primitives.Pulse-Dark.Opacity-Color.Primary.primary-8}"
        },
        "primary-dark": {
          $value: "{Primitives.Pulse-Dark.Color.Primary.primary-600}",
          $description: "Alternative dark shade"
        },
        "primary-main": {
          $value: "{Primitives.Pulse-Dark.Color.Primary.primary-500}",
          $description: "Main color used by most components"
        },
        "primary-light": {
          $value: "{Primitives.Pulse-Dark.Color.Primary.primary-400}",
          $description: "Alternative light shade"
        },
        $type: "color"
      },
      Padding: {
        "p-1": {
          $value: "{Primitives.Pulse-Dark.Padding.padding-1}"
        },
        "p-2": {
          $value: "{Primitives.Pulse-Dark.Padding.padding-2}"
        },
        "p-3": {
          $value: "{Primitives.Pulse-Dark.Padding.padding-3}"
        },
        "p-4": {
          $value: "{Primitives.Pulse-Dark.Padding.padding-4}"
        },
        "p-5": {
          $value: "{Primitives.Pulse-Dark.Padding.padding-5}"
        },
        "p-6": {
          $value: "{Primitives.Pulse-Dark.Padding.padding-6}"
        },
        "p-7": {
          $value: "{Primitives.Pulse-Dark.Padding.padding-7}"
        },
        "p-8": {
          $value: "{Primitives.Pulse-Dark.Padding.padding-8}"
        },
        "p-9": {
          $value: "{Primitives.Pulse-Dark.Padding.padding-9}"
        },
        "p-10": {
          $value: "{Primitives.Pulse-Dark.Padding.padding-10}"
        },
        "p-11": {
          $value: "{Primitives.Pulse-Dark.Padding.padding-11}"
        },
        "p-12": {
          $value: "{Primitives.Pulse-Dark.Padding.padding-12}"
        },
        "p-13": {
          $value: "{Primitives.Pulse-Dark.Padding.padding-13}"
        },
        "p-14": {
          $value: "{Primitives.Pulse-Dark.Padding.padding-14}"
        },
        "p-15": {
          $value: "{Primitives.Pulse-Dark.Padding.padding-15}"
        },
        "p-16": {
          $value: "{Primitives.Pulse-Dark.Padding.padding-16}"
        },
        "p-25": {
          $value: "{Primitives.Pulse-Dark.Padding.padding-25}"
        },
        $type: "dimension"
      },
      Gap: {
        "gap-1": {
          $value: "{Primitives.Pulse-Dark.Gap.gap-1}"
        },
        "gap-2": {
          $value: "{Primitives.Pulse-Dark.Gap.gap-2}"
        },
        "gap-3": {
          $value: "{Primitives.Pulse-Dark.Gap.gap-3}"
        },
        "gap-4": {
          $value: "{Primitives.Pulse-Dark.Gap.gap-4}"
        },
        "gap-5": {
          $value: "{Primitives.Pulse-Dark.Gap.gap-5}"
        },
        "gap-6": {
          $value: "{Primitives.Pulse-Dark.Gap.gap-6}"
        },
        "gap-7": {
          $value: "{Primitives.Pulse-Dark.Gap.gap-7}"
        },
        "gap-8": {
          $value: "{Primitives.Pulse-Dark.Gap.gap-8}"
        },
        "gap-9": {
          $value: "{Primitives.Pulse-Dark.Gap.gap-9}"
        },
        "gap-10": {
          $value: "{Primitives.Pulse-Dark.Gap.gap-10}"
        },
        "gap-11": {
          $value: "{Primitives.Pulse-Dark.Gap.gap-11}"
        },
        "gap-12": {
          $value: "{Primitives.Pulse-Dark.Gap.gap-12}"
        },
        "gap-13": {
          $value: "{Primitives.Pulse-Dark.Gap.gap-13}"
        },
        "gap-14": {
          $value: "{Primitives.Pulse-Dark.Gap.gap-14}"
        },
        "gap-15": {
          $value: "{Primitives.Pulse-Dark.Gap.gap-15}"
        },
        "gap-16": {
          $value: "{Primitives.Pulse-Dark.Gap.gap-16}"
        },
        $type: "dimension"
      },
      "Border-Radius": {
        "border-radius-xs": {
          $value: "{Primitives.Pulse-Dark.Border-Radius.border-radius-xs}"
        },
        "border-radius-sm": {
          $value: "{Primitives.Pulse-Dark.Border-Radius.border-radius-sm}"
        },
        "border-radius-md": {
          $value: "{Primitives.Pulse-Dark.Border-Radius.border-radius-md}"
        },
        "border-radius-lg": {
          $value: "{Primitives.Pulse-Dark.Border-Radius.border-radius-lg}"
        },
        "border-radius-xl": {
          $value: "{Primitives.Pulse-Dark.Border-Radius.border-radius-xl}"
        },
        "border-round": {
          $value: "{Primitives.Pulse-Dark.Border-Radius.border-round}"
        },
        $type: "dimension"
      },
      Misc: {
        "card-header": {
          $value: "24px",
          $type: "dimension"
        },
        "card-padding": {
          $value: "24px",
          $type: "dimension"
        },
        "card-footer": {
          $value: "24px",
          $type: "dimension"
        },
        "form-gap": {
          $value: "24px",
          $type: "dimension"
        },
        "container-xl": {
          $value: "1140px",
          $type: "dimension"
        },
        paper: {
          $value: "#343a46",
          $type: "color"
        },
        "body-bg": {
          $value: "#23272f",
          $type: "color"
        },
        "grey-light": {
          $value: "#404756",
          $type: "color"
        },
        "bg-white": {
          $value: "#ffffff",
          $type: "color"
        },
        "bg-black": {
          $value: "#000000",
          $type: "color"
        },
        "chat-bg": {
          $value: "#23272f",
          $type: "color"
        },
        "bg-facebook": {
          $value: "#4267b2",
          $type: "color"
        },
        "bg-twitter": {
          $value: "#1da1f2",
          $type: "color"
        },
        "bg-linkedin": {
          $value: "#007bb6",
          $type: "color"
        },
        "track-bg": {
          $value: "#404756",
          $type: "color"
        },
        "table-header": {
          $value: "#343a46",
          $type: "color"
        },
        "avatar-bg": {
          $value: "#4e5769",
          $type: "color"
        },
        snackbar: {
          $value: "#16181d",
          $type: "color",
          $description: "Snackbar background color"
        }
      }
    },
    Pulse: {
      Theme: {
        "chip-background": {
          $value: "#23272f14"
        },
        "input-border": {
          $value: "#23272f38",
          $description: "Border style for standard variant Text Field & Select"
        },
        "filled-input-bg": {
          $value: "#23272f0f"
        },
        "backdrop-overlay": {
          $value: "#23272f80",
          $description: "Backdrop overlay style"
        },
        "outline-border": {
          $value: "#23272f3d"
        },
        divider: {
          $value: "#23272f1f",
          $description: "Divider fill color"
        },
        "action-focus": {
          $value: "#23272f1a",
          $description: "Fill background for components in focus state (List, Table, etc)"
        },
        "action-disabled-bg": {
          $value: "#23272f29",
          $description: "Fill background for components in disabled state (List, Table, etc)"
        },
        "action-disabled": {
          $value: "#23272f4d",
          $description: "Content color for components in disabled state (Button, List, Table, etc)"
        },
        "action-selected": {
          $value: "#23272f14",
          $description: "Fill background for components in selected state (List, Table, etc)"
        },
        "action-hover": {
          $value: "#23272f0f",
          $description: "Fill background for components in hover state (List, Table, etc)"
        },
        "text-disabled": {
          $value: "#23272f66"
        },
        "text-subtitle": {
          $value: "#23272f8c",
          $description: "Text primary"
        },
        "action-active": {
          $value: "#23272f99",
          $description: "Fill color for components in active state (List, Table, etc)"
        },
        "text-secondary": {
          $value: "#23272fb2",
          $description: "Text secondary"
        },
        "text-primary": {
          $value: "#23272fe5",
          $description: "Text primary"
        },
        $type: "color"
      },
      "Color-Palette": {
        "gray-opacity-darker": {
          $value: "{Primitives.Pulse.Opacity-Color.Gray.gray-38}"
        },
        "gray-opacity-dark": {
          $value: "{Primitives.Pulse.Opacity-Color.Gray.gray-32}"
        },
        "gray-opacity-main": {
          $value: "{Primitives.Pulse.Opacity-Color.Gray.gray-24}"
        },
        "gray-opacity-light": {
          $value: "{Primitives.Pulse.Opacity-Color.Gray.gray-16}"
        },
        "gray-opacity-lighter": {
          $value: "{Primitives.Pulse.Opacity-Color.Gray.gray-8}"
        },
        "success-opacity-darker": {
          $value: "{Primitives.Pulse.Opacity-Color.Success.success-38}"
        },
        "success-opacity-dark": {
          $value: "{Primitives.Pulse.Opacity-Color.Success.success-32}"
        },
        "success-opacity-main": {
          $value: "{Primitives.Pulse.Opacity-Color.Success.success-24}"
        },
        "success-opacity-light": {
          $value: "{Primitives.Pulse.Opacity-Color.Success.success-16}"
        },
        "success-opacity-lighter": {
          $value: "{Primitives.Pulse.Opacity-Color.Success.success-8}"
        },
        "success-dark": {
          $value: "{Primitives.Pulse.Color.Success.success-600}",
          $description: "Alternative dark shade"
        },
        "success-main": {
          $value: "{Primitives.Pulse.Color.Success.success-500}",
          $description: "Used for alert component"
        },
        "success-light": {
          $value: "{Primitives.Pulse.Color.Success.success-400}",
          $description: "Alternative light shade"
        },
        "info-opacity-darker": {
          $value: "{Primitives.Pulse.Opacity-Color.Info.info-38}"
        },
        "info-opacity-dark": {
          $value: "{Primitives.Pulse.Opacity-Color.Info.info-32}"
        },
        "info-opacity-main": {
          $value: "{Primitives.Pulse.Opacity-Color.Info.info-24}"
        },
        "info-opacity-light": {
          $value: "{Primitives.Pulse.Opacity-Color.Info.info-16}"
        },
        "info-opacity-lighter": {
          $value: "{Primitives.Pulse.Opacity-Color.Info.info-8}"
        },
        "info-dark": {
          $value: "{Primitives.Pulse.Color.Info.info-600}",
          $description: "Alternative dark shade"
        },
        "info-main": {
          $value: "{Primitives.Pulse.Color.Info.info-500}",
          $description: "Used for alert component"
        },
        "info-light": {
          $value: "{Primitives.Pulse.Color.Info.info-400}",
          $description: "Alternative light shade"
        },
        "warning-opacity-darker": {
          $value: "{Primitives.Pulse.Opacity-Color.Warning.warning-38}"
        },
        "warning-opacity-dark": {
          $value: "{Primitives.Pulse.Opacity-Color.Warning.warning-32}"
        },
        "warning-opacity-main": {
          $value: "{Primitives.Pulse.Opacity-Color.Warning.warning-24}"
        },
        "warning-opacity-light": {
          $value: "{Primitives.Pulse.Opacity-Color.Warning.warning-16}"
        },
        "warning-opacity-lighter": {
          $value: "{Primitives.Pulse.Opacity-Color.Warning.warning-8}"
        },
        "warning-dark": {
          $value: "{Primitives.Pulse.Color.Warning.warning-600}",
          $description: "Alternative dark shade"
        },
        "warning-main": {
          $value: "{Primitives.Pulse.Color.Warning.warning-500}",
          $description: "Used for alert component"
        },
        "warning-light": {
          $value: "{Primitives.Pulse.Color.Warning.warning-400}",
          $description: "Alternative light shade"
        },
        "error-opacity-darker": {
          $value: "{Primitives.Pulse.Opacity-Color.Error.error-38}"
        },
        "error-opacity-dark": {
          $value: "{Primitives.Pulse.Opacity-Color.Error.error-32}"
        },
        "error-opacity-main": {
          $value: "{Primitives.Pulse.Opacity-Color.Error.error-24}"
        },
        "error-opacity-light": {
          $value: "{Primitives.Pulse.Opacity-Color.Error.error-16}"
        },
        "error-opacity-lighter": {
          $value: "{Primitives.Pulse.Opacity-Color.Error.error-8}"
        },
        "error-dark": {
          $value: "{Primitives.Pulse.Color.Error.error-600}",
          $description: "Alternative dark shade"
        },
        "error-main": {
          $value: "{Primitives.Pulse.Color.Error.error-500}",
          $description: "Used for alert component"
        },
        "error-light": {
          $value: "{Primitives.Pulse.Color.Error.error-400}",
          $description: "Alternative light shade"
        },
        "secondary-opacity-darker": {
          $value: "{Primitives.Pulse.Opacity-Color.Secondary.secondary-38}"
        },
        "secondary-opacity-dark": {
          $value: "{Primitives.Pulse.Opacity-Color.Secondary.secondary-32}"
        },
        "secondary-opacity-main": {
          $value: "{Primitives.Pulse.Opacity-Color.Secondary.secondary-24}"
        },
        "secondary-opacity-light": {
          $value: "{Primitives.Pulse.Opacity-Color.Secondary.secondary-16}"
        },
        "secondary-opacity-lighter": {
          $value: "{Primitives.Pulse.Opacity-Color.Secondary.secondary-8}"
        },
        "secondary-dark": {
          $value: "{Primitives.Pulse.Color.Secondary.secondary-600}",
          $description: "Alternative dark shade"
        },
        "secondary-main": {
          $value: "{Primitives.Pulse.Color.Secondary.secondary-500}",
          $description: "Secondary color used by most components"
        },
        "secondary-light": {
          $value: "{Primitives.Pulse.Color.Secondary.secondary-400}",
          $description: "Alternative light shade"
        },
        "primary-opacity-darker": {
          $value: "{Primitives.Pulse.Opacity-Color.Primary.primary-38}"
        },
        "primary-opacity-dark": {
          $value: "{Primitives.Pulse.Opacity-Color.Primary.primary-32}"
        },
        "primary-opacity-main": {
          $value: "{Primitives.Pulse.Opacity-Color.Primary.primary-24}"
        },
        "primary-opacity-light": {
          $value: "{Primitives.Pulse.Opacity-Color.Primary.primary-16}"
        },
        "primary-opacity-lighter": {
          $value: "{Primitives.Pulse.Opacity-Color.Primary.primary-8}"
        },
        "primary-dark": {
          $value: "{Primitives.Pulse.Color.Primary.primary-600}",
          $description: "Alternative dark shade"
        },
        "primary-main": {
          $value: "{Primitives.Pulse.Color.Primary.primary-500}",
          $description: "Main color used by most components"
        },
        "primary-light": {
          $value: "{Primitives.Pulse.Color.Primary.primary-400}",
          $description: "Alternative light shade"
        },
        $type: "color"
      },
      Padding: {
        "p-1": {
          $value: "{Primitives.Pulse.Padding.padding-1}"
        },
        "p-2": {
          $value: "{Primitives.Pulse.Padding.padding-2}"
        },
        "p-3": {
          $value: "{Primitives.Pulse.Padding.padding-3}"
        },
        "p-4": {
          $value: "{Primitives.Pulse.Padding.padding-4}"
        },
        "p-5": {
          $value: "{Primitives.Pulse.Padding.padding-5}"
        },
        "p-6": {
          $value: "{Primitives.Pulse.Padding.padding-6}"
        },
        "p-7": {
          $value: "{Primitives.Pulse.Padding.padding-7}"
        },
        "p-8": {
          $value: "{Primitives.Pulse.Padding.padding-8}"
        },
        "p-9": {
          $value: "{Primitives.Pulse.Padding.padding-9}"
        },
        "p-10": {
          $value: "{Primitives.Pulse.Padding.padding-10}"
        },
        "p-11": {
          $value: "{Primitives.Pulse.Padding.padding-11}"
        },
        "p-12": {
          $value: "{Primitives.Pulse.Padding.padding-12}"
        },
        "p-13": {
          $value: "{Primitives.Pulse.Padding.padding-13}"
        },
        "p-14": {
          $value: "{Primitives.Pulse.Padding.padding-14}"
        },
        "p-15": {
          $value: "{Primitives.Pulse.Padding.padding-15}"
        },
        "p-16": {
          $value: "{Primitives.Pulse.Padding.padding-16}"
        },
        "p-25": {
          $value: "{Primitives.Pulse.Padding.padding-25}"
        },
        $type: "dimension"
      },
      Gap: {
        "gap-1": {
          $value: "{Primitives.Pulse.Gap.gap-1}"
        },
        "gap-2": {
          $value: "{Primitives.Pulse.Gap.gap-2}"
        },
        "gap-3": {
          $value: "{Primitives.Pulse.Gap.gap-3}"
        },
        "gap-4": {
          $value: "{Primitives.Pulse.Gap.gap-4}"
        },
        "gap-5": {
          $value: "{Primitives.Pulse.Gap.gap-5}"
        },
        "gap-6": {
          $value: "{Primitives.Pulse.Gap.gap-6}"
        },
        "gap-7": {
          $value: "{Primitives.Pulse.Gap.gap-7}"
        },
        "gap-8": {
          $value: "{Primitives.Pulse.Gap.gap-8}"
        },
        "gap-9": {
          $value: "{Primitives.Pulse.Gap.gap-9}"
        },
        "gap-10": {
          $value: "{Primitives.Pulse.Gap.gap-10}"
        },
        "gap-11": {
          $value: "{Primitives.Pulse.Gap.gap-11}"
        },
        "gap-12": {
          $value: "{Primitives.Pulse.Gap.gap-12}"
        },
        "gap-13": {
          $value: "{Primitives.Pulse.Gap.gap-13}"
        },
        "gap-14": {
          $value: "{Primitives.Pulse.Gap.gap-14}"
        },
        "gap-15": {
          $value: "{Primitives.Pulse.Gap.gap-15}"
        },
        "gap-16": {
          $value: "{Primitives.Pulse.Gap.gap-16}"
        },
        $type: "dimension"
      },
      "Border-Radius": {
        "border-radius-xs": {
          $value: "{Primitives.Pulse.Border-Radius.border-radius-xs}"
        },
        "border-radius-sm": {
          $value: "{Primitives.Pulse.Border-Radius.border-radius-sm}"
        },
        "border-radius-md": {
          $value: "{Primitives.Pulse.Border-Radius.border-radius-md}"
        },
        "border-radius-lg": {
          $value: "{Primitives.Pulse.Border-Radius.border-radius-lg}"
        },
        "border-radius-xl": {
          $value: "{Primitives.Pulse.Border-Radius.border-radius-xl}"
        },
        "border-round": {
          $value: "{Primitives.Pulse.Border-Radius.border-round}"
        },
        $type: "dimension"
      },
      Misc: {
        "card-header": {
          $value: "24px",
          $type: "dimension"
        },
        "card-padding": {
          $value: "24px",
          $type: "dimension"
        },
        "card-footer": {
          $value: "24px",
          $type: "dimension"
        },
        "form-gap": {
          $value: "24px",
          $type: "dimension"
        },
        "container-xl": {
          $value: "1140px",
          $type: "dimension"
        },
        paper: {
          $value: "#ffffff",
          $type: "color"
        },
        "body-bg": {
          $value: "#F6F7F9",
          $type: "color"
        },
        "grey-light": {
          $value: "#F6F7F9",
          $type: "color"
        },
        "bg-white": {
          $value: "#ffffff",
          $type: "color"
        },
        "bg-black": {
          $value: "#000000",
          $type: "color"
        },
        "chat-bg": {
          $value: "#F6F7F9",
          $type: "color"
        },
        "bg-facebook": {
          $value: "#4267b2",
          $type: "color"
        },
        "bg-twitter": {
          $value: "#1da1f2",
          $type: "color"
        },
        "bg-linkedin": {
          $value: "#007bb6",
          $type: "color"
        },
        "track-bg": {
          $value: "#EBECF0",
          $type: "color"
        },
        "table-header": {
          $value: "#ffffff",
          $type: "color"
        },
        "avatar-bg": {
          $value: "#D0D3DC",
          $type: "color"
        },
        snackbar: {
          $value: "#23272F",
          $type: "color",
          $description: "Snackbar background color"
        }
      }
    },
    "Teal-Dark": {
      Theme: {
        "chip-background": {
          $value: "#f6f7f914"
        },
        "input-border": {
          $value: "#f6f7f938",
          $description: "Border style for standard variant Text Field & Select"
        },
        "filled-input-bg": {
          $value: "#f6f7f90f"
        },
        "backdrop-overlay": {
          $value: "#16181d99",
          $description: "Backdrop overlay style"
        },
        "outline-border": {
          $value: "#f6f7f93d"
        },
        divider: {
          $value: "#f6f7f91f",
          $description: "Divider fill color"
        },
        "action-focus": {
          $value: "#f6f7f91a",
          $description: "Fill background for components in focus state (List, Table, etc)"
        },
        "action-disabled-bg": {
          $value: "#f6f7f929",
          $description: "Fill background for components in disabled state (List, Table, etc)"
        },
        "action-disabled": {
          $value: "#f6f7f94d",
          $description: "Content color for components in disabled state (Button, List, Table, etc)"
        },
        "action-selected": {
          $value: "#f6f7f914",
          $description: "Fill background for components in selected state (List, Table, etc)"
        },
        "action-hover": {
          $value: "#f6f7f90f",
          $description: "Fill background for components in hover state (List, Table, etc)"
        },
        "text-disabled": {
          $value: "#99a1b366"
        },
        "text-subtitle": {
          $value: "#99c4be",
          $description: "Text primary"
        },
        "action-active": {
          $value: "#f6f7f999",
          $description: "Fill color for components in active state (List, Table, etc)"
        },
        "text-secondary": {
          $value: "#ccfbf1",
          $description: "Text secondary"
        },
        "text-primary": {
          $value: "#f0fdfa",
          $description: "Text primary"
        },
        $type: "color"
      },
      "Color-Palette": {
        "gray-opacity-darker": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Gray.gray-38}"
        },
        "gray-opacity-dark": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Gray.gray-32}"
        },
        "gray-opacity-main": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Gray.gray-24}"
        },
        "gray-opacity-light": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Gray.gray-16}"
        },
        "gray-opacity-lighter": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Gray.gray-8}"
        },
        "success-opacity-darker": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Success.success-38}"
        },
        "success-opacity-dark": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Success.success-32}"
        },
        "success-opacity-main": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Success.success-24}"
        },
        "success-opacity-light": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Success.success-16}"
        },
        "success-opacity-lighter": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Success.success-8}"
        },
        "success-dark": {
          $value: "{Primitives.Teal-Dark.Color.Success.success-500}",
          $description: "Alternative dark shade"
        },
        "success-main": {
          $value: "{Primitives.Teal-Dark.Color.Success.success-400}",
          $description: "Used for alert component"
        },
        "success-light": {
          $value: "{Primitives.Teal-Dark.Color.Success.success-300}",
          $description: "Alternative light shade"
        },
        "info-opacity-darker": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Info.info-38}"
        },
        "info-opacity-dark": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Info.info-32}"
        },
        "info-opacity-main": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Info.info-24}"
        },
        "info-opacity-light": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Info.info-16}"
        },
        "info-opacity-lighter": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Info.info-8}"
        },
        "info-dark": {
          $value: "{Primitives.Teal-Dark.Color.Info.info-500}",
          $description: "Alternative dark shade"
        },
        "info-main": {
          $value: "{Primitives.Teal-Dark.Color.Info.info-400}",
          $description: "Used for alert component"
        },
        "info-light": {
          $value: "{Primitives.Teal-Dark.Color.Info.info-300}",
          $description: "Alternative light shade"
        },
        "warning-opacity-darker": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Warning.warning-38}"
        },
        "warning-opacity-dark": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Warning.warning-32}"
        },
        "warning-opacity-main": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Warning.warning-24}"
        },
        "warning-opacity-light": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Warning.warning-16}"
        },
        "warning-opacity-lighter": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Warning.warning-8}"
        },
        "warning-dark": {
          $value: "{Primitives.Teal-Dark.Color.Warning.warning-500}",
          $description: "Alternative dark shade"
        },
        "warning-main": {
          $value: "{Primitives.Teal-Dark.Color.Warning.warning-400}",
          $description: "Used for alert component"
        },
        "warning-light": {
          $value: "{Primitives.Teal-Dark.Color.Warning.warning-300}",
          $description: "Alternative light shade"
        },
        "error-opacity-darker": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Error.error-38}"
        },
        "error-opacity-dark": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Error.error-32}"
        },
        "error-opacity-main": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Error.error-24}"
        },
        "error-opacity-light": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Error.error-16}"
        },
        "error-opacity-lighter": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Error.error-8}"
        },
        "error-dark": {
          $value: "{Primitives.Teal-Dark.Color.Error.error-500}",
          $description: "Alternative dark shade"
        },
        "error-main": {
          $value: "{Primitives.Teal-Dark.Color.Error.error-400}",
          $description: "Used for alert component"
        },
        "error-light": {
          $value: "{Primitives.Teal-Dark.Color.Error.error-300}",
          $description: "Alternative light shade"
        },
        "secondary-opacity-darker": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Secondary.secondary-38}"
        },
        "secondary-opacity-dark": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Secondary.secondary-32}"
        },
        "secondary-opacity-main": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Secondary.secondary-24}"
        },
        "secondary-opacity-light": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Secondary.secondary-16}"
        },
        "secondary-opacity-lighter": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Secondary.secondary-8}"
        },
        "secondary-dark": {
          $value: "{Primitives.Teal-Dark.Color.Secondary.secondary-500}",
          $description: "Alternative dark shade"
        },
        "secondary-main": {
          $value: "{Primitives.Teal-Dark.Color.Secondary.secondary-400}",
          $description: "Secondary color used by most components"
        },
        "secondary-light": {
          $value: "{Primitives.Teal-Dark.Color.Secondary.secondary-300}",
          $description: "Alternative light shade"
        },
        "primary-opacity-darker": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Primary.primary-38}"
        },
        "primary-opacity-dark": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Primary.primary-32}"
        },
        "primary-opacity-main": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Primary.primary-24}"
        },
        "primary-opacity-light": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Primary.primary-16}"
        },
        "primary-opacity-lighter": {
          $value: "{Primitives.Teal-Dark.Opacity-Color.Primary.primary-8}"
        },
        "primary-dark": {
          $value: "{Primitives.Teal-Dark.Color.Primary.primary-500}",
          $description: "Alternative dark shade"
        },
        "primary-main": {
          $value: "{Primitives.Teal-Dark.Color.Primary.primary-400}",
          $description: "Main color used by most components"
        },
        "primary-light": {
          $value: "{Primitives.Teal-Dark.Color.Primary.primary-300}",
          $description: "Alternative light shade"
        },
        $type: "color"
      },
      Padding: {
        "p-1": {
          $value: "{Primitives.Teal-Dark.Padding.padding-1}"
        },
        "p-2": {
          $value: "{Primitives.Teal-Dark.Padding.padding-2}"
        },
        "p-3": {
          $value: "{Primitives.Teal-Dark.Padding.padding-3}"
        },
        "p-4": {
          $value: "{Primitives.Teal-Dark.Padding.padding-4}"
        },
        "p-5": {
          $value: "{Primitives.Teal-Dark.Padding.padding-5}"
        },
        "p-6": {
          $value: "{Primitives.Teal-Dark.Padding.padding-6}"
        },
        "p-7": {
          $value: "{Primitives.Teal-Dark.Padding.padding-7}"
        },
        "p-8": {
          $value: "{Primitives.Teal-Dark.Padding.padding-8}"
        },
        "p-9": {
          $value: "{Primitives.Teal-Dark.Padding.padding-9}"
        },
        "p-10": {
          $value: "{Primitives.Teal-Dark.Padding.padding-10}"
        },
        "p-11": {
          $value: "{Primitives.Teal-Dark.Padding.padding-11}"
        },
        "p-12": {
          $value: "{Primitives.Teal-Dark.Padding.padding-12}"
        },
        "p-13": {
          $value: "{Primitives.Teal-Dark.Padding.padding-13}"
        },
        "p-14": {
          $value: "{Primitives.Teal-Dark.Padding.padding-14}"
        },
        "p-15": {
          $value: "{Primitives.Teal-Dark.Padding.padding-15}"
        },
        "p-16": {
          $value: "{Primitives.Teal-Dark.Padding.padding-16}"
        },
        "p-25": {
          $value: "{Primitives.Teal-Dark.Padding.padding-25}"
        },
        $type: "dimension"
      },
      Gap: {
        "gap-1": {
          $value: "{Primitives.Teal-Dark.Gap.gap-1}"
        },
        "gap-2": {
          $value: "{Primitives.Teal-Dark.Gap.gap-2}"
        },
        "gap-3": {
          $value: "{Primitives.Teal-Dark.Gap.gap-3}"
        },
        "gap-4": {
          $value: "{Primitives.Teal-Dark.Gap.gap-4}"
        },
        "gap-5": {
          $value: "{Primitives.Teal-Dark.Gap.gap-5}"
        },
        "gap-6": {
          $value: "{Primitives.Teal-Dark.Gap.gap-6}"
        },
        "gap-7": {
          $value: "{Primitives.Teal-Dark.Gap.gap-7}"
        },
        "gap-8": {
          $value: "{Primitives.Teal-Dark.Gap.gap-8}"
        },
        "gap-9": {
          $value: "{Primitives.Teal-Dark.Gap.gap-9}"
        },
        "gap-10": {
          $value: "{Primitives.Teal-Dark.Gap.gap-10}"
        },
        "gap-11": {
          $value: "{Primitives.Teal-Dark.Gap.gap-11}"
        },
        "gap-12": {
          $value: "{Primitives.Teal-Dark.Gap.gap-12}"
        },
        "gap-13": {
          $value: "{Primitives.Teal-Dark.Gap.gap-13}"
        },
        "gap-14": {
          $value: "{Primitives.Teal-Dark.Gap.gap-14}"
        },
        "gap-15": {
          $value: "{Primitives.Teal-Dark.Gap.gap-15}"
        },
        "gap-16": {
          $value: "{Primitives.Teal-Dark.Gap.gap-16}"
        },
        $type: "dimension"
      },
      "Border-Radius": {
        "border-radius-xs": {
          $value: "{Primitives.Teal-Dark.Border-Radius.border-radius-xs}"
        },
        "border-radius-sm": {
          $value: "{Primitives.Teal-Dark.Border-Radius.border-radius-sm}"
        },
        "border-radius-md": {
          $value: "{Primitives.Teal-Dark.Border-Radius.border-radius-md}"
        },
        "border-radius-lg": {
          $value: "{Primitives.Teal-Dark.Border-Radius.border-radius-lg}"
        },
        "border-radius-xl": {
          $value: "{Primitives.Teal-Dark.Border-Radius.border-radius-xl}"
        },
        "border-round": {
          $value: "{Primitives.Teal-Dark.Border-Radius.border-round}"
        },
        $type: "dimension"
      },
      Misc: {
        "card-header": {
          $value: "24px",
          $type: "dimension"
        },
        "card-padding": {
          $value: "24px",
          $type: "dimension"
        },
        "card-footer": {
          $value: "24px",
          $type: "dimension"
        },
        "form-gap": {
          $value: "24px",
          $type: "dimension"
        },
        "container-xl": {
          $value: "1140px",
          $type: "dimension"
        },
        paper: {
          $value: "#152e32",
          $type: "color"
        },
        "body-bg": {
          $value: "#0b2023",
          $type: "color"
        },
        "grey-light": {
          $value: "#203c40",
          $type: "color"
        },
        "bg-white": {
          $value: "#ffffff",
          $type: "color"
        },
        "bg-black": {
          $value: "#000000",
          $type: "color"
        },
        "chat-bg": {
          $value: "#0b2023",
          $type: "color"
        },
        "bg-facebook": {
          $value: "#4267b2",
          $type: "color"
        },
        "bg-twitter": {
          $value: "#1da1f2",
          $type: "color"
        },
        "bg-linkedin": {
          $value: "#007bb6",
          $type: "color"
        },
        "track-bg": {
          $value: "#203c40",
          $type: "color"
        },
        "table-header": {
          $value: "#152e32",
          $type: "color"
        },
        "avatar-bg": {
          $value: "#2d4d52",
          $type: "color"
        },
        snackbar: {
          $value: "#f0fdfa",
          $type: "color",
          $description: "Snackbar background color"
        }
      }
    },
    Teal: {
      Theme: {
        "chip-background": {
          $value: "#1e293b14"
        },
        "input-border": {
          $value: "#1e293b38",
          $description: "Border style for standard variant Text Field & Select"
        },
        "filled-input-bg": {
          $value: "#1e293b0f"
        },
        "backdrop-overlay": {
          $value: "#1e293b80",
          $description: "Backdrop overlay style"
        },
        "outline-border": {
          $value: "#1e293b3d"
        },
        divider: {
          $value: "#1e293b1f",
          $description: "Divider fill color"
        },
        "action-focus": {
          $value: "#1e293b1a",
          $description: "Fill background for components in focus state (List, Table, etc)"
        },
        "action-disabled-bg": {
          $value: "#1e293b29",
          $description: "Fill background for components in disabled state (List, Table, etc)"
        },
        "action-disabled": {
          $value: "#1e293b4d",
          $description: "Content color for components in disabled state (Button, List, Table, etc)"
        },
        "action-selected": {
          $value: "#1e293b14",
          $description: "Fill background for components in selected state (List, Table, etc)"
        },
        "action-hover": {
          $value: "#1e293b0f",
          $description: "Fill background for components in hover state (List, Table, etc)"
        },
        "text-disabled": {
          $value: "#1e293b66"
        },
        "text-subtitle": {
          $value: "#1e293b8c",
          $description: "Text primary"
        },
        "action-active": {
          $value: "#1e293b99",
          $description: "Fill color for components in active state (List, Table, etc)"
        },
        "text-secondary": {
          $value: "#1e293bb2",
          $description: "Text secondary"
        },
        "text-primary": {
          $value: "#1e293be5",
          $description: "Text primary"
        },
        $type: "color"
      },
      "Color-Palette": {
        "gray-opacity-darker": {
          $value: "{Primitives.Teal.Opacity-Color.Gray.gray-38}"
        },
        "gray-opacity-dark": {
          $value: "{Primitives.Teal.Opacity-Color.Gray.gray-32}"
        },
        "gray-opacity-main": {
          $value: "{Primitives.Teal.Opacity-Color.Gray.gray-24}"
        },
        "gray-opacity-light": {
          $value: "{Primitives.Teal.Opacity-Color.Gray.gray-16}"
        },
        "gray-opacity-lighter": {
          $value: "{Primitives.Teal.Opacity-Color.Gray.gray-8}"
        },
        "success-opacity-darker": {
          $value: "{Primitives.Teal.Opacity-Color.Success.success-38}"
        },
        "success-opacity-dark": {
          $value: "{Primitives.Teal.Opacity-Color.Success.success-32}"
        },
        "success-opacity-main": {
          $value: "{Primitives.Teal.Opacity-Color.Success.success-24}"
        },
        "success-opacity-light": {
          $value: "{Primitives.Teal.Opacity-Color.Success.success-16}"
        },
        "success-opacity-lighter": {
          $value: "{Primitives.Teal.Opacity-Color.Success.success-8}"
        },
        "success-dark": {
          $value: "{Primitives.Teal.Color.Success.success-600}",
          $description: "Alternative dark shade"
        },
        "success-main": {
          $value: "{Primitives.Teal.Color.Success.success-500}",
          $description: "Used for alert component"
        },
        "success-light": {
          $value: "{Primitives.Teal.Color.Success.success-400}",
          $description: "Alternative light shade"
        },
        "info-opacity-darker": {
          $value: "{Primitives.Teal.Opacity-Color.Info.info-38}"
        },
        "info-opacity-dark": {
          $value: "{Primitives.Teal.Opacity-Color.Info.info-32}"
        },
        "info-opacity-main": {
          $value: "{Primitives.Teal.Opacity-Color.Info.info-24}"
        },
        "info-opacity-light": {
          $value: "{Primitives.Teal.Opacity-Color.Info.info-16}"
        },
        "info-opacity-lighter": {
          $value: "{Primitives.Teal.Opacity-Color.Info.info-8}"
        },
        "info-dark": {
          $value: "{Primitives.Teal.Color.Info.info-600}",
          $description: "Alternative dark shade"
        },
        "info-main": {
          $value: "{Primitives.Teal.Color.Info.info-500}",
          $description: "Used for alert component"
        },
        "info-light": {
          $value: "{Primitives.Teal.Color.Info.info-400}",
          $description: "Alternative light shade"
        },
        "warning-opacity-darker": {
          $value: "{Primitives.Teal.Opacity-Color.Warning.warning-38}"
        },
        "warning-opacity-dark": {
          $value: "{Primitives.Teal.Opacity-Color.Warning.warning-32}"
        },
        "warning-opacity-main": {
          $value: "{Primitives.Teal.Opacity-Color.Warning.warning-24}"
        },
        "warning-opacity-light": {
          $value: "{Primitives.Teal.Opacity-Color.Warning.warning-16}"
        },
        "warning-opacity-lighter": {
          $value: "{Primitives.Teal.Opacity-Color.Warning.warning-8}"
        },
        "warning-dark": {
          $value: "{Primitives.Teal.Color.Warning.warning-600}",
          $description: "Alternative dark shade"
        },
        "warning-main": {
          $value: "{Primitives.Teal.Color.Warning.warning-500}",
          $description: "Used for alert component"
        },
        "warning-light": {
          $value: "{Primitives.Teal.Color.Warning.warning-400}",
          $description: "Alternative light shade"
        },
        "error-opacity-darker": {
          $value: "{Primitives.Teal.Opacity-Color.Error.error-38}"
        },
        "error-opacity-dark": {
          $value: "{Primitives.Teal.Opacity-Color.Error.error-32}"
        },
        "error-opacity-main": {
          $value: "{Primitives.Teal.Opacity-Color.Error.error-24}"
        },
        "error-opacity-light": {
          $value: "{Primitives.Teal.Opacity-Color.Error.error-16}"
        },
        "error-opacity-lighter": {
          $value: "{Primitives.Teal.Opacity-Color.Error.error-8}"
        },
        "error-dark": {
          $value: "{Primitives.Teal.Color.Error.error-600}",
          $description: "Alternative dark shade"
        },
        "error-main": {
          $value: "{Primitives.Teal.Color.Error.error-500}",
          $description: "Used for alert component"
        },
        "error-light": {
          $value: "{Primitives.Teal.Color.Error.error-400}",
          $description: "Alternative light shade"
        },
        "secondary-opacity-darker": {
          $value: "{Primitives.Teal.Opacity-Color.Secondary.secondary-38}"
        },
        "secondary-opacity-dark": {
          $value: "{Primitives.Teal.Opacity-Color.Secondary.secondary-32}"
        },
        "secondary-opacity-main": {
          $value: "{Primitives.Teal.Opacity-Color.Secondary.secondary-24}"
        },
        "secondary-opacity-light": {
          $value: "{Primitives.Teal.Opacity-Color.Secondary.secondary-16}"
        },
        "secondary-opacity-lighter": {
          $value: "{Primitives.Teal.Opacity-Color.Secondary.secondary-8}"
        },
        "secondary-dark": {
          $value: "{Primitives.Teal.Color.Secondary.secondary-600}",
          $description: "Alternative dark shade"
        },
        "secondary-main": {
          $value: "{Primitives.Teal.Color.Secondary.secondary-500}",
          $description: "Secondary color used by most components"
        },
        "secondary-light": {
          $value: "{Primitives.Teal.Color.Secondary.secondary-400}",
          $description: "Alternative light shade"
        },
        "primary-opacity-darker": {
          $value: "{Primitives.Teal.Opacity-Color.Primary.primary-38}"
        },
        "primary-opacity-dark": {
          $value: "{Primitives.Teal.Opacity-Color.Primary.primary-32}"
        },
        "primary-opacity-main": {
          $value: "{Primitives.Teal.Opacity-Color.Primary.primary-24}"
        },
        "primary-opacity-light": {
          $value: "{Primitives.Teal.Opacity-Color.Primary.primary-16}"
        },
        "primary-opacity-lighter": {
          $value: "{Primitives.Teal.Opacity-Color.Primary.primary-8}"
        },
        "primary-dark": {
          $value: "{Primitives.Teal.Color.Primary.primary-600}",
          $description: "Alternative dark shade"
        },
        "primary-main": {
          $value: "{Primitives.Teal.Color.Primary.primary-500}",
          $description: "Main color used by most components"
        },
        "primary-light": {
          $value: "{Primitives.Teal.Color.Primary.primary-400}",
          $description: "Alternative light shade"
        },
        $type: "color"
      },
      Padding: {
        "p-1": {
          $value: "{Primitives.Teal.Padding.padding-1}"
        },
        "p-2": {
          $value: "{Primitives.Teal.Padding.padding-2}"
        },
        "p-3": {
          $value: "{Primitives.Teal.Padding.padding-3}"
        },
        "p-4": {
          $value: "{Primitives.Teal.Padding.padding-4}"
        },
        "p-5": {
          $value: "{Primitives.Teal.Padding.padding-5}"
        },
        "p-6": {
          $value: "{Primitives.Teal.Padding.padding-6}"
        },
        "p-7": {
          $value: "{Primitives.Teal.Padding.padding-7}"
        },
        "p-8": {
          $value: "{Primitives.Teal.Padding.padding-8}"
        },
        "p-9": {
          $value: "{Primitives.Teal.Padding.padding-9}"
        },
        "p-10": {
          $value: "{Primitives.Teal.Padding.padding-10}"
        },
        "p-11": {
          $value: "{Primitives.Teal.Padding.padding-11}"
        },
        "p-12": {
          $value: "{Primitives.Teal.Padding.padding-12}"
        },
        "p-13": {
          $value: "{Primitives.Teal.Padding.padding-13}"
        },
        "p-14": {
          $value: "{Primitives.Teal.Padding.padding-14}"
        },
        "p-15": {
          $value: "{Primitives.Teal.Padding.padding-15}"
        },
        "p-16": {
          $value: "{Primitives.Teal.Padding.padding-16}"
        },
        "p-25": {
          $value: "{Primitives.Teal.Padding.padding-25}"
        },
        $type: "dimension"
      },
      Gap: {
        "gap-1": {
          $value: "{Primitives.Teal.Gap.gap-1}"
        },
        "gap-2": {
          $value: "{Primitives.Teal.Gap.gap-2}"
        },
        "gap-3": {
          $value: "{Primitives.Teal.Gap.gap-3}"
        },
        "gap-4": {
          $value: "{Primitives.Teal.Gap.gap-4}"
        },
        "gap-5": {
          $value: "{Primitives.Teal.Gap.gap-5}"
        },
        "gap-6": {
          $value: "{Primitives.Teal.Gap.gap-6}"
        },
        "gap-7": {
          $value: "{Primitives.Teal.Gap.gap-7}"
        },
        "gap-8": {
          $value: "{Primitives.Teal.Gap.gap-8}"
        },
        "gap-9": {
          $value: "{Primitives.Teal.Gap.gap-9}"
        },
        "gap-10": {
          $value: "{Primitives.Teal.Gap.gap-10}"
        },
        "gap-11": {
          $value: "{Primitives.Teal.Gap.gap-11}"
        },
        "gap-12": {
          $value: "{Primitives.Teal.Gap.gap-12}"
        },
        "gap-13": {
          $value: "{Primitives.Teal.Gap.gap-13}"
        },
        "gap-14": {
          $value: "{Primitives.Teal.Gap.gap-14}"
        },
        "gap-15": {
          $value: "{Primitives.Teal.Gap.gap-15}"
        },
        "gap-16": {
          $value: "{Primitives.Teal.Gap.gap-16}"
        },
        $type: "dimension"
      },
      "Border-Radius": {
        "border-radius-xs": {
          $value: "{Primitives.Teal.Border-Radius.border-radius-xs}"
        },
        "border-radius-sm": {
          $value: "{Primitives.Teal.Border-Radius.border-radius-sm}"
        },
        "border-radius-md": {
          $value: "{Primitives.Teal.Border-Radius.border-radius-md}"
        },
        "border-radius-lg": {
          $value: "{Primitives.Teal.Border-Radius.border-radius-lg}"
        },
        "border-radius-xl": {
          $value: "{Primitives.Teal.Border-Radius.border-radius-xl}"
        },
        "border-round": {
          $value: "{Primitives.Teal.Border-Radius.border-round}"
        },
        $type: "dimension"
      },
      Misc: {
        "card-header": {
          $value: "24px",
          $type: "dimension"
        },
        "card-padding": {
          $value: "24px",
          $type: "dimension"
        },
        "card-footer": {
          $value: "24px",
          $type: "dimension"
        },
        "form-gap": {
          $value: "24px",
          $type: "dimension"
        },
        "container-xl": {
          $value: "1140px",
          $type: "dimension"
        },
        paper: {
          $value: "#ffffff",
          $type: "color"
        },
        "body-bg": {
          $value: "#f4f9f9",
          $type: "color"
        },
        "grey-light": {
          $value: "#f8fafc",
          $type: "color"
        },
        "bg-white": {
          $value: "#ffffff",
          $type: "color"
        },
        "bg-black": {
          $value: "#000000",
          $type: "color"
        },
        "chat-bg": {
          $value: "#e8f2f1",
          $type: "color"
        },
        "bg-facebook": {
          $value: "#4267b2",
          $type: "color"
        },
        "bg-twitter": {
          $value: "#1da1f2",
          $type: "color"
        },
        "bg-linkedin": {
          $value: "#007bb6",
          $type: "color"
        },
        "track-bg": {
          $value: "#e4efee",
          $type: "color"
        },
        "table-header": {
          $value: "#ffffff",
          $type: "color"
        },
        "avatar-bg": {
          $value: "#e0edec",
          $type: "color"
        },
        snackbar: {
          $value: "#1e293b",
          $type: "color",
          $description: "Snackbar background color"
        }
      }
    }
  },
  Primitives: {
    Dark: {
      Padding: {
        "padding-1": {
          $value: "4px"
        },
        "padding-2": {
          $value: "8px"
        },
        "padding-3": {
          $value: "12px"
        },
        "padding-4": {
          $value: "16px"
        },
        "padding-5": {
          $value: "20px"
        },
        "padding-6": {
          $value: "24px"
        },
        "padding-7": {
          $value: "28px"
        },
        "padding-8": {
          $value: "32px"
        },
        "padding-9": {
          $value: "36px"
        },
        "padding-10": {
          $value: "40px"
        },
        "padding-11": {
          $value: "44px"
        },
        "padding-12": {
          $value: "48px"
        },
        "padding-13": {
          $value: "52px"
        },
        "padding-14": {
          $value: "56px"
        },
        "padding-15": {
          $value: "60px"
        },
        "padding-16": {
          $value: "64px"
        },
        "padding-25": {
          $value: "100px"
        },
        $type: "dimension"
      },
      Gap: {
        "gap-1": {
          $value: "4px"
        },
        "gap-2": {
          $value: "8px"
        },
        "gap-3": {
          $value: "12px"
        },
        "gap-4": {
          $value: "16px"
        },
        "gap-5": {
          $value: "20px"
        },
        "gap-6": {
          $value: "24px"
        },
        "gap-7": {
          $value: "28px"
        },
        "gap-8": {
          $value: "32px"
        },
        "gap-9": {
          $value: "36px"
        },
        "gap-10": {
          $value: "40px"
        },
        "gap-11": {
          $value: "44px"
        },
        "gap-12": {
          $value: "48px"
        },
        "gap-13": {
          $value: "52px"
        },
        "gap-14": {
          $value: "56px"
        },
        "gap-15": {
          $value: "60px"
        },
        "gap-16": {
          $value: "64px"
        },
        "gap-25": {
          $value: "100px"
        },
        $type: "dimension"
      },
      Color: {
        Primary: {
          "primary-100": {
            $value: "#e3e1fc"
          },
          "primary-200": {
            $value: "#c7c2f9"
          },
          "primary-300": {
            $value: "#aba4f6"
          },
          "primary-400": {
            $value: "#8f85f3"
          },
          "primary-500": {
            $value: "#7367f0"
          },
          "primary-600": {
            $value: "#675dd8"
          },
          "primary-700": {
            $value: "#6258cc"
          },
          "primary-800": {
            $value: "#5c52c0"
          },
          "primary-900": {
            $value: "#564db4"
          }
        },
        Secondary: {
          "secondary-100": {
            $value: "#e6e6e9"
          },
          "secondary-200": {
            $value: "#cccdd3"
          },
          "secondary-300": {
            $value: "#b3b5bc"
          },
          "secondary-400": {
            $value: "#999ca6"
          },
          "secondary-500": {
            $value: "#808390"
          },
          "secondary-600": {
            $value: "#737682"
          },
          "secondary-700": {
            $value: "#6d6f7a"
          },
          "secondary-800": {
            $value: "#666973"
          },
          "secondary-900": {
            $value: "#60626c"
          }
        },
        Info: {
          "info-100": {
            $value: "#ccf1f6"
          },
          "info-200": {
            $value: "#99e3ed"
          },
          "info-300": {
            $value: "#66d6e3"
          },
          "info-400": {
            $value: "#33c8da"
          },
          "info-500": {
            $value: "#00bad1"
          },
          "info-600": {
            $value: "#00a7bc"
          },
          "info-700": {
            $value: "#009eb2"
          },
          "info-800": {
            $value: "#0095a7"
          },
          "info-900": {
            $value: "#008c9d"
          }
        },
        Success: {
          "success-100": {
            $value: "#d4f4e2"
          },
          "success-200": {
            $value: "#a9e9c5"
          },
          "success-300": {
            $value: "#7edda9"
          },
          "success-400": {
            $value: "#53d28c"
          },
          "success-500": {
            $value: "#28c76f"
          },
          "success-600": {
            $value: "#24b364"
          },
          "success-700": {
            $value: "#22a95e"
          },
          "success-800": {
            $value: "#209f59"
          },
          "success-900": {
            $value: "#1e9553"
          }
        },
        Warning: {
          "warning-100": {
            $value: "#ffecd9"
          },
          "warning-200": {
            $value: "#ffd9b4"
          },
          "warning-300": {
            $value: "#ffc58e"
          },
          "warning-400": {
            $value: "#ffb269"
          },
          "warning-500": {
            $value: "#ff9f43"
          },
          "warning-600": {
            $value: "#e68f3c"
          },
          "warning-700": {
            $value: "#d98739"
          },
          "warning-800": {
            $value: "#cc7f36"
          },
          "warning-900": {
            $value: "#bf7732"
          }
        },
        Error: {
          "error-100": {
            $value: "#ffdbdc"
          },
          "error-200": {
            $value: "#ffb7b9"
          },
          "error-300": {
            $value: "#ff9497"
          },
          "error-400": {
            $value: "#ff7074"
          },
          "error-500": {
            $value: "#ff4c51"
          },
          "error-600": {
            $value: "#e64449"
          },
          "error-700": {
            $value: "#d94145"
          },
          "error-800": {
            $value: "#cc3d41"
          },
          "error-900": {
            $value: "#bf393d"
          }
        },
        Gray: {
          "gray-100": {
            $value: "#535876"
          },
          "gray-200": {
            $value: "#636784"
          },
          "gray-300": {
            $value: "#727692"
          },
          "gray-400": {
            $value: "#8285a0"
          },
          "gray-500": {
            $value: "#9293ae"
          },
          "gray-600": {
            $value: "#a2a2bd"
          },
          "gray-700": {
            $value: "#b2b1cb"
          },
          "gray-800": {
            $value: "#c1c0d9"
          },
          "gray-900": {
            $value: "#cfcce4"
          }
        },
        $type: "color"
      },
      "Opacity-Color": {
        Primary: {
          "primary-8": {
            $value: "#7367f014"
          },
          "primary-16": {
            $value: "#7367f029"
          },
          "primary-24": {
            $value: "#7367f03d"
          },
          "primary-32": {
            $value: "#7367f052"
          },
          "primary-38": {
            $value: "#655bd361"
          }
        },
        Secondary: {
          "secondary-8": {
            $value: "#80839014"
          },
          "secondary-16": {
            $value: "#80839029"
          },
          "secondary-24": {
            $value: "#8083903d"
          },
          "secondary-32": {
            $value: "#80839052"
          },
          "secondary-38": {
            $value: "#80839061"
          }
        },
        Info: {
          "info-8": {
            $value: "#00bad114"
          },
          "info-16": {
            $value: "#00bad129"
          },
          "info-24": {
            $value: "#00bad13d"
          },
          "info-32": {
            $value: "#00bad152"
          },
          "info-38": {
            $value: "#00bad161"
          }
        },
        Success: {
          "success-8": {
            $value: "#28c76f14"
          },
          "success-16": {
            $value: "#28c76f29"
          },
          "success-24": {
            $value: "#28c76f3d"
          },
          "success-32": {
            $value: "#28c76f52"
          },
          "success-38": {
            $value: "#28c76f61"
          }
        },
        Warning: {
          "warning-8": {
            $value: "#ff9f4314"
          },
          "warning-16": {
            $value: "#ff9f4329"
          },
          "warning-24": {
            $value: "#ff9f433d"
          },
          "warning-32": {
            $value: "#ff9f4352"
          },
          "warning-38": {
            $value: "#ff9f4361"
          }
        },
        Error: {
          "error-8": {
            $value: "#ff4c5114"
          },
          "error-16": {
            $value: "#ff4c5129"
          },
          "error-24": {
            $value: "#ff4c513d"
          },
          "error-32": {
            $value: "#ff4c5152"
          },
          "error-38": {
            $value: "#ff4c5161"
          }
        },
        Gray: {
          "gray-8": {
            $value: "#e7e3fc14"
          },
          "gray-16": {
            $value: "#e7e3fc29"
          },
          "gray-24": {
            $value: "#e7e3fc3d"
          },
          "gray-32": {
            $value: "#e7e3fc52"
          },
          "gray-38": {
            $value: "#e7e3fc61"
          }
        },
        $type: "color"
      },
      "Border-Radius": {
        "border-radius-xs": {
          $value: "2px"
        },
        "border-radius-sm": {
          $value: "4px"
        },
        "border-radius-md": {
          $value: "6px"
        },
        "border-radius-lg": {
          $value: "8px"
        },
        "border-radius-xl": {
          $value: "10px"
        },
        "border-round": {
          $value: "500px"
        },
        $type: "dimension"
      },
      Typography: {
        "font-family": {
          $value: "'Roboto', sans-serif",
          $type: "fontFamily"
        },
        "font-size": {
          12: {
            $value: "12px"
          },
          13: {
            $value: "13px"
          },
          15: {
            $value: "15px"
          },
          18: {
            $value: "18px"
          },
          24: {
            $value: "24px"
          },
          28: {
            $value: "28px"
          },
          38: {
            $value: "38px"
          },
          46: {
            $value: "46px"
          },
          $type: "dimension"
        },
        "font-weight": {
          regular: {
            $value: "400"
          },
          medium: {
            $value: "500"
          },
          semibold: {
            $value: "600"
          },
          bold: {
            $value: "700"
          },
          $type: "fontWeight"
        },
        "line-height": {
          14: {
            $value: "14px"
          },
          18: {
            $value: "18px"
          },
          20: {
            $value: "20px"
          },
          22: {
            $value: "22px"
          },
          28: {
            $value: "28px"
          },
          38: {
            $value: "38px"
          },
          42: {
            $value: "42px"
          },
          56: {
            $value: "56px"
          },
          68: {
            $value: "68px"
          },
          $type: "dimension"
        }
      }
    },
    Light: {
      Padding: {
        "padding-1": {
          $value: "4px"
        },
        "padding-2": {
          $value: "8px"
        },
        "padding-3": {
          $value: "12px"
        },
        "padding-4": {
          $value: "16px"
        },
        "padding-5": {
          $value: "20px"
        },
        "padding-6": {
          $value: "24px"
        },
        "padding-7": {
          $value: "28px"
        },
        "padding-8": {
          $value: "32px"
        },
        "padding-9": {
          $value: "36px"
        },
        "padding-10": {
          $value: "40px"
        },
        "padding-11": {
          $value: "44px"
        },
        "padding-12": {
          $value: "48px"
        },
        "padding-13": {
          $value: "52px"
        },
        "padding-14": {
          $value: "56px"
        },
        "padding-15": {
          $value: "60px"
        },
        "padding-16": {
          $value: "64px"
        },
        "padding-25": {
          $value: "100px"
        },
        $type: "dimension"
      },
      Gap: {
        "gap-1": {
          $value: "4px"
        },
        "gap-2": {
          $value: "8px"
        },
        "gap-3": {
          $value: "12px"
        },
        "gap-4": {
          $value: "16px"
        },
        "gap-5": {
          $value: "20px"
        },
        "gap-6": {
          $value: "24px"
        },
        "gap-7": {
          $value: "28px"
        },
        "gap-8": {
          $value: "32px"
        },
        "gap-9": {
          $value: "36px"
        },
        "gap-10": {
          $value: "40px"
        },
        "gap-11": {
          $value: "44px"
        },
        "gap-12": {
          $value: "48px"
        },
        "gap-13": {
          $value: "52px"
        },
        "gap-14": {
          $value: "56px"
        },
        "gap-15": {
          $value: "60px"
        },
        "gap-16": {
          $value: "64px"
        },
        "gap-25": {
          $value: "100px"
        },
        $type: "dimension"
      },
      Color: {
        Primary: {
          "primary-50": {
            $value: "#f5f3ff"
          },
          "primary-100": {
            $value: "#e3e1fc"
          },
          "primary-200": {
            $value: "#c7c2f9"
          },
          "primary-300": {
            $value: "#aba4f6"
          },
          "primary-400": {
            $value: "#8f85f3"
          },
          "primary-500": {
            $value: "#7367f0"
          },
          "primary-600": {
            $value: "#675dd8"
          },
          "primary-700": {
            $value: "#6258cc"
          },
          "primary-800": {
            $value: "#5c52c0"
          },
          "primary-900": {
            $value: "#564db4"
          }
        },
        Secondary: {
          "secondary-100": {
            $value: "#e6e6e9"
          },
          "secondary-200": {
            $value: "#cccdd3"
          },
          "secondary-300": {
            $value: "#b3b5bc"
          },
          "secondary-400": {
            $value: "#999ca6"
          },
          "secondary-500": {
            $value: "#808390"
          },
          "secondary-600": {
            $value: "#737682"
          },
          "secondary-700": {
            $value: "#6d6f7a"
          },
          "secondary-800": {
            $value: "#666973"
          },
          "secondary-900": {
            $value: "#60626c"
          }
        },
        Info: {
          "info-100": {
            $value: "#ccf1f6"
          },
          "info-200": {
            $value: "#99e3ed"
          },
          "info-300": {
            $value: "#66d6e3"
          },
          "info-400": {
            $value: "#33c8da"
          },
          "info-500": {
            $value: "#00bad1"
          },
          "info-600": {
            $value: "#00a7bc"
          },
          "info-700": {
            $value: "#009eb2"
          },
          "info-800": {
            $value: "#0095a7"
          },
          "info-900": {
            $value: "#008c9d"
          }
        },
        Success: {
          "success-100": {
            $value: "#d4f4e2"
          },
          "success-200": {
            $value: "#a9e9c5"
          },
          "success-300": {
            $value: "#7edda9"
          },
          "success-400": {
            $value: "#53d28c"
          },
          "success-500": {
            $value: "#28c76f"
          },
          "success-600": {
            $value: "#24b364"
          },
          "success-700": {
            $value: "#22a95e"
          },
          "success-800": {
            $value: "#209f59"
          },
          "success-900": {
            $value: "#1e9553"
          }
        },
        Warning: {
          "warning-100": {
            $value: "#ffecd9"
          },
          "warning-200": {
            $value: "#ffd9b4"
          },
          "warning-300": {
            $value: "#ffc58e"
          },
          "warning-400": {
            $value: "#ffb269"
          },
          "warning-500": {
            $value: "#ff9f43"
          },
          "warning-600": {
            $value: "#e68f3c"
          },
          "warning-700": {
            $value: "#d98739"
          },
          "warning-800": {
            $value: "#cc7f36"
          },
          "warning-900": {
            $value: "#bf7732"
          }
        },
        Error: {
          "error-100": {
            $value: "#ffdbdc"
          },
          "error-200": {
            $value: "#ffb7b9"
          },
          "error-300": {
            $value: "#ff9497"
          },
          "error-400": {
            $value: "#ff7074"
          },
          "error-500": {
            $value: "#ff4c51"
          },
          "error-600": {
            $value: "#e64449"
          },
          "error-700": {
            $value: "#d94145"
          },
          "error-800": {
            $value: "#cc3d41"
          },
          "error-900": {
            $value: "#bf393d"
          }
        },
        Gray: {
          "gray-100": {
            $value: "#eaeaec"
          },
          "gray-200": {
            $value: "#d5d4d8"
          },
          "gray-300": {
            $value: "#c0bec5"
          },
          "gray-400": {
            $value: "#aba8b1"
          },
          "gray-500": {
            $value: "#97939e"
          },
          "gray-600": {
            $value: "#827d8b"
          },
          "gray-700": {
            $value: "#6d6777"
          },
          "gray-800": {
            $value: "#585164"
          },
          "gray-900": {
            $value: "#433c50"
          }
        },
        $type: "color"
      },
      "Opacity-Color": {
        Primary: {
          "primary-8": {
            $value: "#7367f014"
          },
          "primary-16": {
            $value: "#7367f029"
          },
          "primary-24": {
            $value: "#7367f03d"
          },
          "primary-32": {
            $value: "#7367f052"
          },
          "primary-38": {
            $value: "#7367f061"
          }
        },
        Secondary: {
          "secondary-8": {
            $value: "#80839014"
          },
          "secondary-16": {
            $value: "#80839029"
          },
          "secondary-24": {
            $value: "#8083903d"
          },
          "secondary-32": {
            $value: "#80839052"
          },
          "secondary-38": {
            $value: "#80839061"
          }
        },
        Info: {
          "info-8": {
            $value: "#00bad114"
          },
          "info-16": {
            $value: "#00bad129"
          },
          "info-24": {
            $value: "#00bad13d"
          },
          "info-32": {
            $value: "#00bad152"
          },
          "info-38": {
            $value: "#00bad161"
          }
        },
        Success: {
          "success-8": {
            $value: "#28c76f14"
          },
          "success-16": {
            $value: "#28c76f29"
          },
          "success-24": {
            $value: "#28c76f3d"
          },
          "success-32": {
            $value: "#28c76f52"
          },
          "success-38": {
            $value: "#28c76f61"
          }
        },
        Warning: {
          "warning-8": {
            $value: "#ff9f4314"
          },
          "warning-16": {
            $value: "#ff9f4329"
          },
          "warning-24": {
            $value: "#ff9f433d"
          },
          "warning-32": {
            $value: "#ff9f4352"
          },
          "warning-38": {
            $value: "#ff9f4361"
          }
        },
        Error: {
          "error-8": {
            $value: "#ff4c5114"
          },
          "error-16": {
            $value: "#ff4c5129"
          },
          "error-24": {
            $value: "#ff4c513d"
          },
          "error-32": {
            $value: "#ff4c5152"
          },
          "error-38": {
            $value: "#ff4c5161"
          }
        },
        Gray: {
          "gray-8": {
            $value: "#2e263d14"
          },
          "gray-16": {
            $value: "#2e263d29"
          },
          "gray-24": {
            $value: "#2e263d3d"
          },
          "gray-32": {
            $value: "#2e263d52"
          },
          "gray-38": {
            $value: "#2e263d61"
          }
        },
        $type: "color"
      },
      "Border-Radius": {
        "border-radius-xs": {
          $value: "2px"
        },
        "border-radius-sm": {
          $value: "4px"
        },
        "border-radius-md": {
          $value: "6px"
        },
        "border-radius-lg": {
          $value: "8px"
        },
        "border-radius-xl": {
          $value: "10px"
        },
        "border-round": {
          $value: "500px"
        },
        $type: "dimension"
      },
      Typography: {
        "font-family": {
          $value: "'Inter', sans-serif",
          $type: "fontFamily"
        },
        "font-size": {
          12: {
            $value: "12px"
          },
          13: {
            $value: "13px"
          },
          15: {
            $value: "15px"
          },
          18: {
            $value: "18px"
          },
          24: {
            $value: "24px"
          },
          28: {
            $value: "28px"
          },
          38: {
            $value: "38px"
          },
          46: {
            $value: "46px"
          },
          $type: "dimension"
        },
        "font-weight": {
          regular: {
            $value: "400"
          },
          medium: {
            $value: "500"
          },
          semibold: {
            $value: "600"
          },
          bold: {
            $value: "700"
          },
          $type: "fontWeight"
        },
        "line-height": {
          14: {
            $value: "14px"
          },
          18: {
            $value: "18px"
          },
          20: {
            $value: "20px"
          },
          22: {
            $value: "22px"
          },
          28: {
            $value: "28px"
          },
          38: {
            $value: "38px"
          },
          42: {
            $value: "42px"
          },
          56: {
            $value: "56px"
          },
          68: {
            $value: "68px"
          },
          $type: "dimension"
        }
      }
    },
    "Pulse-Dark": {
      Padding: {
        "padding-1": {
          $value: "4px"
        },
        "padding-2": {
          $value: "8px"
        },
        "padding-3": {
          $value: "12px"
        },
        "padding-4": {
          $value: "16px"
        },
        "padding-5": {
          $value: "20px"
        },
        "padding-6": {
          $value: "24px"
        },
        "padding-7": {
          $value: "28px"
        },
        "padding-8": {
          $value: "32px"
        },
        "padding-9": {
          $value: "36px"
        },
        "padding-10": {
          $value: "40px"
        },
        "padding-11": {
          $value: "44px"
        },
        "padding-12": {
          $value: "48px"
        },
        "padding-13": {
          $value: "52px"
        },
        "padding-14": {
          $value: "56px"
        },
        "padding-15": {
          $value: "60px"
        },
        "padding-16": {
          $value: "64px"
        },
        "padding-25": {
          $value: "100px"
        },
        $type: "dimension"
      },
      Gap: {
        "gap-1": {
          $value: "4px"
        },
        "gap-2": {
          $value: "8px"
        },
        "gap-3": {
          $value: "12px"
        },
        "gap-4": {
          $value: "16px"
        },
        "gap-5": {
          $value: "20px"
        },
        "gap-6": {
          $value: "24px"
        },
        "gap-7": {
          $value: "28px"
        },
        "gap-8": {
          $value: "32px"
        },
        "gap-9": {
          $value: "36px"
        },
        "gap-10": {
          $value: "40px"
        },
        "gap-11": {
          $value: "44px"
        },
        "gap-12": {
          $value: "48px"
        },
        "gap-13": {
          $value: "52px"
        },
        "gap-14": {
          $value: "56px"
        },
        "gap-15": {
          $value: "60px"
        },
        "gap-16": {
          $value: "64px"
        },
        "gap-25": {
          $value: "100px"
        },
        $type: "dimension"
      },
      Color: {
        Primary: {
          "primary-100": {
            $value: "#e6f6fa"
          },
          "primary-200": {
            $value: "#e6f7ff"
          },
          "primary-300": {
            $value: "#abe2ed"
          },
          "primary-400": {
            $value: "#149eca"
          },
          "primary-500": {
            $value: "#58c4dc"
          },
          "primary-600": {
            $value: "#149eca"
          },
          "primary-700": {
            $value: "#087ea4"
          },
          "primary-800": {
            $value: "#045975"
          },
          "primary-900": {
            $value: "#043849"
          }
        },
        Secondary: {
          "secondary-100": {
            $value: "#f6f7f9"
          },
          "secondary-200": {
            $value: "#ebecf0"
          },
          "secondary-300": {
            $value: "#d0d3dc"
          },
          "secondary-400": {
            $value: "#99a1b3"
          },
          "secondary-500": {
            $value: "#404756"
          },
          "secondary-600": {
            $value: "#343a46"
          },
          "secondary-700": {
            $value: "#23272f"
          },
          "secondary-800": {
            $value: "#16181d"
          },
          "secondary-900": {
            $value: "#0d0f12"
          }
        },
        Info: {
          "info-100": {
            $value: "#ccf1f6"
          },
          "info-200": {
            $value: "#99e3ed"
          },
          "info-300": {
            $value: "#66d6e3"
          },
          "info-400": {
            $value: "#33c8da"
          },
          "info-500": {
            $value: "#00bad1"
          },
          "info-600": {
            $value: "#00a7bc"
          },
          "info-700": {
            $value: "#009eb2"
          },
          "info-800": {
            $value: "#0095a7"
          },
          "info-900": {
            $value: "#008c9d"
          }
        },
        Success: {
          "success-100": {
            $value: "#d4f4e2"
          },
          "success-200": {
            $value: "#a9e9c5"
          },
          "success-300": {
            $value: "#7edda9"
          },
          "success-400": {
            $value: "#53d28c"
          },
          "success-500": {
            $value: "#28c76f"
          },
          "success-600": {
            $value: "#24b364"
          },
          "success-700": {
            $value: "#22a95e"
          },
          "success-800": {
            $value: "#209f59"
          },
          "success-900": {
            $value: "#1e9553"
          }
        },
        Warning: {
          "warning-100": {
            $value: "#ffecd9"
          },
          "warning-200": {
            $value: "#ffd9b4"
          },
          "warning-300": {
            $value: "#ffc58e"
          },
          "warning-400": {
            $value: "#ffb269"
          },
          "warning-500": {
            $value: "#ff9f43"
          },
          "warning-600": {
            $value: "#e68f3c"
          },
          "warning-700": {
            $value: "#d98739"
          },
          "warning-800": {
            $value: "#cc7f36"
          },
          "warning-900": {
            $value: "#bf7732"
          }
        },
        Error: {
          "error-100": {
            $value: "#ffdbdc"
          },
          "error-200": {
            $value: "#ffb7b9"
          },
          "error-300": {
            $value: "#ff9497"
          },
          "error-400": {
            $value: "#ff7074"
          },
          "error-500": {
            $value: "#ff4c51"
          },
          "error-600": {
            $value: "#e64449"
          },
          "error-700": {
            $value: "#d94145"
          },
          "error-800": {
            $value: "#cc3d41"
          },
          "error-900": {
            $value: "#bf393d"
          }
        },
        Gray: {
          "gray-100": {
            $value: "#16181d"
          },
          "gray-200": {
            $value: "#23272f"
          },
          "gray-300": {
            $value: "#343a46"
          },
          "gray-400": {
            $value: "#404756"
          },
          "gray-500": {
            $value: "#4e5769"
          },
          "gray-600": {
            $value: "#5e687e"
          },
          "gray-700": {
            $value: "#78839b"
          },
          "gray-800": {
            $value: "#99a1b3"
          },
          "gray-900": {
            $value: "#bcc1cd"
          }
        },
        $type: "color"
      },
      "Opacity-Color": {
        Primary: {
          "primary-8": {
            $value: "#58c4dc14"
          },
          "primary-16": {
            $value: "#58c4dc29"
          },
          "primary-24": {
            $value: "#58c4dc3d"
          },
          "primary-32": {
            $value: "#58c4dc52"
          },
          "primary-38": {
            $value: "#58c4dc61"
          }
        },
        Secondary: {
          "secondary-8": {
            $value: "#40475614"
          },
          "secondary-16": {
            $value: "#40475629"
          },
          "secondary-24": {
            $value: "#4047563d"
          },
          "secondary-32": {
            $value: "#40475652"
          },
          "secondary-38": {
            $value: "#40475661"
          }
        },
        Info: {
          "info-8": {
            $value: "#00bad114"
          },
          "info-16": {
            $value: "#00bad129"
          },
          "info-24": {
            $value: "#00bad13d"
          },
          "info-32": {
            $value: "#00bad152"
          },
          "info-38": {
            $value: "#00bad161"
          }
        },
        Success: {
          "success-8": {
            $value: "#28c76f14"
          },
          "success-16": {
            $value: "#28c76f29"
          },
          "success-24": {
            $value: "#28c76f3d"
          },
          "success-32": {
            $value: "#28c76f52"
          },
          "success-38": {
            $value: "#28c76f61"
          }
        },
        Warning: {
          "warning-8": {
            $value: "#ff9f4314"
          },
          "warning-16": {
            $value: "#ff9f4329"
          },
          "warning-24": {
            $value: "#ff9f433d"
          },
          "warning-32": {
            $value: "#ff9f4352"
          },
          "warning-38": {
            $value: "#ff9f4361"
          }
        },
        Error: {
          "error-8": {
            $value: "#ff4c5114"
          },
          "error-16": {
            $value: "#ff4c5129"
          },
          "error-24": {
            $value: "#ff4c513d"
          },
          "error-32": {
            $value: "#ff4c5152"
          },
          "error-38": {
            $value: "#ff4c5161"
          }
        },
        Gray: {
          "gray-8": {
            $value: "#f6f7f914"
          },
          "gray-16": {
            $value: "#f6f7f929"
          },
          "gray-24": {
            $value: "#f6f7f93d"
          },
          "gray-32": {
            $value: "#f6f7f952"
          },
          "gray-38": {
            $value: "#f6f7f961"
          }
        },
        $type: "color"
      },
      "Border-Radius": {
        "border-radius-xs": {
          $value: "2px"
        },
        "border-radius-sm": {
          $value: "4px"
        },
        "border-radius-md": {
          $value: "6px"
        },
        "border-radius-lg": {
          $value: "8px"
        },
        "border-radius-xl": {
          $value: "10px"
        },
        "border-round": {
          $value: "500px"
        },
        $type: "dimension"
      },
      Typography: {
        "font-family": {
          $value: "'Roboto', sans-serif",
          $type: "fontFamily"
        },
        "font-size": {
          12: {
            $value: "12px"
          },
          13: {
            $value: "13px"
          },
          15: {
            $value: "15px"
          },
          18: {
            $value: "18px"
          },
          24: {
            $value: "24px"
          },
          28: {
            $value: "28px"
          },
          38: {
            $value: "38px"
          },
          46: {
            $value: "46px"
          },
          $type: "dimension"
        },
        "font-weight": {
          regular: {
            $value: "400"
          },
          medium: {
            $value: "500"
          },
          semibold: {
            $value: "600"
          },
          bold: {
            $value: "700"
          },
          $type: "fontWeight"
        },
        "line-height": {
          14: {
            $value: "14px"
          },
          18: {
            $value: "18px"
          },
          20: {
            $value: "20px"
          },
          22: {
            $value: "22px"
          },
          28: {
            $value: "28px"
          },
          38: {
            $value: "38px"
          },
          42: {
            $value: "42px"
          },
          56: {
            $value: "56px"
          },
          68: {
            $value: "68px"
          },
          $type: "dimension"
        }
      }
    },
    Pulse: {
      Padding: {
        "padding-1": {
          $value: "4px"
        },
        "padding-2": {
          $value: "8px"
        },
        "padding-3": {
          $value: "12px"
        },
        "padding-4": {
          $value: "16px"
        },
        "padding-5": {
          $value: "20px"
        },
        "padding-6": {
          $value: "24px"
        },
        "padding-7": {
          $value: "28px"
        },
        "padding-8": {
          $value: "32px"
        },
        "padding-9": {
          $value: "36px"
        },
        "padding-10": {
          $value: "40px"
        },
        "padding-11": {
          $value: "44px"
        },
        "padding-12": {
          $value: "48px"
        },
        "padding-13": {
          $value: "52px"
        },
        "padding-14": {
          $value: "56px"
        },
        "padding-15": {
          $value: "60px"
        },
        "padding-16": {
          $value: "64px"
        },
        "padding-25": {
          $value: "100px"
        },
        $type: "dimension"
      },
      Gap: {
        "gap-1": {
          $value: "4px"
        },
        "gap-2": {
          $value: "8px"
        },
        "gap-3": {
          $value: "12px"
        },
        "gap-4": {
          $value: "16px"
        },
        "gap-5": {
          $value: "20px"
        },
        "gap-6": {
          $value: "24px"
        },
        "gap-7": {
          $value: "28px"
        },
        "gap-8": {
          $value: "32px"
        },
        "gap-9": {
          $value: "36px"
        },
        "gap-10": {
          $value: "40px"
        },
        "gap-11": {
          $value: "44px"
        },
        "gap-12": {
          $value: "48px"
        },
        "gap-13": {
          $value: "52px"
        },
        "gap-14": {
          $value: "56px"
        },
        "gap-15": {
          $value: "60px"
        },
        "gap-16": {
          $value: "64px"
        },
        "gap-25": {
          $value: "100px"
        },
        $type: "dimension"
      },
      Color: {
        Primary: {
          "primary-50": {
            $value: "#E6F6FA"
          },
          "primary-100": {
            $value: "#E6F7FF"
          },
          "primary-200": {
            $value: "#ABE2ED"
          },
          "primary-300": {
            $value: "#58C4DC"
          },
          "primary-400": {
            $value: "#149ECA"
          },
          "primary-500": {
            $value: "#087EA4"
          },
          "primary-600": {
            $value: "#045975"
          },
          "primary-700": {
            $value: "#044A62"
          },
          "primary-800": {
            $value: "#043849"
          },
          "primary-900": {
            $value: "#032B38"
          }
        },
        Secondary: {
          "secondary-100": {
            $value: "#F6F7F9"
          },
          "secondary-200": {
            $value: "#EBECF0"
          },
          "secondary-300": {
            $value: "#D0D3DC"
          },
          "secondary-400": {
            $value: "#78839B"
          },
          "secondary-500": {
            $value: "#404756"
          },
          "secondary-600": {
            $value: "#343A46"
          },
          "secondary-700": {
            $value: "#23272F"
          },
          "secondary-800": {
            $value: "#16181D"
          },
          "secondary-900": {
            $value: "#0D0F12"
          }
        },
        Info: {
          "info-100": {
            $value: "#ccf1f6"
          },
          "info-200": {
            $value: "#99e3ed"
          },
          "info-300": {
            $value: "#66d6e3"
          },
          "info-400": {
            $value: "#33c8da"
          },
          "info-500": {
            $value: "#00bad1"
          },
          "info-600": {
            $value: "#00a7bc"
          },
          "info-700": {
            $value: "#009eb2"
          },
          "info-800": {
            $value: "#0095a7"
          },
          "info-900": {
            $value: "#008c9d"
          }
        },
        Success: {
          "success-100": {
            $value: "#d4f4e2"
          },
          "success-200": {
            $value: "#a9e9c5"
          },
          "success-300": {
            $value: "#7edda9"
          },
          "success-400": {
            $value: "#53d28c"
          },
          "success-500": {
            $value: "#28c76f"
          },
          "success-600": {
            $value: "#24b364"
          },
          "success-700": {
            $value: "#22a95e"
          },
          "success-800": {
            $value: "#209f59"
          },
          "success-900": {
            $value: "#1e9553"
          }
        },
        Warning: {
          "warning-100": {
            $value: "#ffecd9"
          },
          "warning-200": {
            $value: "#ffd9b4"
          },
          "warning-300": {
            $value: "#ffc58e"
          },
          "warning-400": {
            $value: "#ffb269"
          },
          "warning-500": {
            $value: "#ff9f43"
          },
          "warning-600": {
            $value: "#e68f3c"
          },
          "warning-700": {
            $value: "#d98739"
          },
          "warning-800": {
            $value: "#cc7f36"
          },
          "warning-900": {
            $value: "#bf7732"
          }
        },
        Error: {
          "error-100": {
            $value: "#ffdbdc"
          },
          "error-200": {
            $value: "#ffb7b9"
          },
          "error-300": {
            $value: "#ff9497"
          },
          "error-400": {
            $value: "#ff7074"
          },
          "error-500": {
            $value: "#ff4c51"
          },
          "error-600": {
            $value: "#e64449"
          },
          "error-700": {
            $value: "#d94145"
          },
          "error-800": {
            $value: "#cc3d41"
          },
          "error-900": {
            $value: "#bf393d"
          }
        },
        Gray: {
          "gray-100": {
            $value: "#EBECF0"
          },
          "gray-200": {
            $value: "#BCC1CD"
          },
          "gray-300": {
            $value: "#99A1B3"
          },
          "gray-400": {
            $value: "#78839B"
          },
          "gray-500": {
            $value: "#5E687E"
          },
          "gray-600": {
            $value: "#4E5769"
          },
          "gray-700": {
            $value: "#404756"
          },
          "gray-800": {
            $value: "#343A46"
          },
          "gray-900": {
            $value: "#23272F"
          }
        },
        $type: "color"
      },
      "Opacity-Color": {
        Primary: {
          "primary-8": {
            $value: "#087EA414"
          },
          "primary-16": {
            $value: "#087EA429"
          },
          "primary-24": {
            $value: "#087EA43d"
          },
          "primary-32": {
            $value: "#087EA452"
          },
          "primary-38": {
            $value: "#087EA461"
          }
        },
        Secondary: {
          "secondary-8": {
            $value: "#40475614"
          },
          "secondary-16": {
            $value: "#40475629"
          },
          "secondary-24": {
            $value: "#4047563d"
          },
          "secondary-32": {
            $value: "#40475652"
          },
          "secondary-38": {
            $value: "#40475661"
          }
        },
        Info: {
          "info-8": {
            $value: "#00bad114"
          },
          "info-16": {
            $value: "#00bad129"
          },
          "info-24": {
            $value: "#00bad13d"
          },
          "info-32": {
            $value: "#00bad152"
          },
          "info-38": {
            $value: "#00bad161"
          }
        },
        Success: {
          "success-8": {
            $value: "#28c76f14"
          },
          "success-16": {
            $value: "#28c76f29"
          },
          "success-24": {
            $value: "#28c76f3d"
          },
          "success-32": {
            $value: "#28c76f52"
          },
          "success-38": {
            $value: "#28c76f61"
          }
        },
        Warning: {
          "warning-8": {
            $value: "#ff9f4314"
          },
          "warning-16": {
            $value: "#ff9f4329"
          },
          "warning-24": {
            $value: "#ff9f433d"
          },
          "warning-32": {
            $value: "#ff9f4352"
          },
          "warning-38": {
            $value: "#ff9f4361"
          }
        },
        Error: {
          "error-8": {
            $value: "#ff4c5114"
          },
          "error-16": {
            $value: "#ff4c5129"
          },
          "error-24": {
            $value: "#ff4c513d"
          },
          "error-32": {
            $value: "#ff4c5152"
          },
          "error-38": {
            $value: "#ff4c5161"
          }
        },
        Gray: {
          "gray-8": {
            $value: "#23272f14"
          },
          "gray-16": {
            $value: "#23272f29"
          },
          "gray-24": {
            $value: "#23272f3d"
          },
          "gray-32": {
            $value: "#23272f52"
          },
          "gray-38": {
            $value: "#23272f61"
          }
        },
        $type: "color"
      },
      "Border-Radius": {
        "border-radius-xs": {
          $value: "2px"
        },
        "border-radius-sm": {
          $value: "4px"
        },
        "border-radius-md": {
          $value: "6px"
        },
        "border-radius-lg": {
          $value: "8px"
        },
        "border-radius-xl": {
          $value: "10px"
        },
        "border-round": {
          $value: "500px"
        },
        $type: "dimension"
      },
      Typography: {
        "font-family": {
          $value: "'Inter', sans-serif",
          $type: "fontFamily"
        },
        "font-size": {
          12: {
            $value: "12px"
          },
          13: {
            $value: "13px"
          },
          15: {
            $value: "15px"
          },
          18: {
            $value: "18px"
          },
          24: {
            $value: "24px"
          },
          28: {
            $value: "28px"
          },
          38: {
            $value: "38px"
          },
          46: {
            $value: "46px"
          },
          $type: "dimension"
        },
        "font-weight": {
          regular: {
            $value: "400"
          },
          medium: {
            $value: "500"
          },
          semibold: {
            $value: "600"
          },
          bold: {
            $value: "700"
          },
          $type: "fontWeight"
        },
        "line-height": {
          14: {
            $value: "14px"
          },
          18: {
            $value: "18px"
          },
          20: {
            $value: "20px"
          },
          22: {
            $value: "22px"
          },
          28: {
            $value: "28px"
          },
          38: {
            $value: "38px"
          },
          42: {
            $value: "42px"
          },
          56: {
            $value: "56px"
          },
          68: {
            $value: "68px"
          },
          $type: "dimension"
        }
      }
    },
    "Teal-Dark": {
      Padding: {
        "padding-1": {
          $value: "4px"
        },
        "padding-2": {
          $value: "8px"
        },
        "padding-3": {
          $value: "12px"
        },
        "padding-4": {
          $value: "16px"
        },
        "padding-5": {
          $value: "20px"
        },
        "padding-6": {
          $value: "24px"
        },
        "padding-7": {
          $value: "28px"
        },
        "padding-8": {
          $value: "32px"
        },
        "padding-9": {
          $value: "36px"
        },
        "padding-10": {
          $value: "40px"
        },
        "padding-11": {
          $value: "44px"
        },
        "padding-12": {
          $value: "48px"
        },
        "padding-13": {
          $value: "52px"
        },
        "padding-14": {
          $value: "56px"
        },
        "padding-15": {
          $value: "60px"
        },
        "padding-16": {
          $value: "64px"
        },
        "padding-25": {
          $value: "100px"
        },
        $type: "dimension"
      },
      Gap: {
        "gap-1": {
          $value: "4px"
        },
        "gap-2": {
          $value: "8px"
        },
        "gap-3": {
          $value: "12px"
        },
        "gap-4": {
          $value: "16px"
        },
        "gap-5": {
          $value: "20px"
        },
        "gap-6": {
          $value: "24px"
        },
        "gap-7": {
          $value: "28px"
        },
        "gap-8": {
          $value: "32px"
        },
        "gap-9": {
          $value: "36px"
        },
        "gap-10": {
          $value: "40px"
        },
        "gap-11": {
          $value: "44px"
        },
        "gap-12": {
          $value: "48px"
        },
        "gap-13": {
          $value: "52px"
        },
        "gap-14": {
          $value: "56px"
        },
        "gap-15": {
          $value: "60px"
        },
        "gap-16": {
          $value: "64px"
        },
        "gap-25": {
          $value: "100px"
        },
        $type: "dimension"
      },
      Color: {
        Primary: {
          "primary-50": {
            $value: "#f0fdfa"
          },
          "primary-100": {
            $value: "#ccfbf1"
          },
          "primary-200": {
            $value: "#99f6e4"
          },
          "primary-300": {
            $value: "#5eead4"
          },
          "primary-400": {
            $value: "#2dd4bf"
          },
          "primary-500": {
            $value: "#14b8a6"
          },
          "primary-600": {
            $value: "#0d9488"
          },
          "primary-700": {
            $value: "#0f766e"
          },
          "primary-800": {
            $value: "#115e59"
          },
          "primary-900": {
            $value: "#134e4a"
          }
        },
        Secondary: {
          "secondary-100": {
            $value: "#f1f5f9"
          },
          "secondary-200": {
            $value: "#e2e8f0"
          },
          "secondary-300": {
            $value: "#cbd5e1"
          },
          "secondary-400": {
            $value: "#94a3b8"
          },
          "secondary-500": {
            $value: "#64748b"
          },
          "secondary-600": {
            $value: "#475569"
          },
          "secondary-700": {
            $value: "#334155"
          },
          "secondary-800": {
            $value: "#1e293b"
          },
          "secondary-900": {
            $value: "#0f172a"
          }
        },
        Info: {
          "info-100": {
            $value: "#e0f2fe"
          },
          "info-200": {
            $value: "#bae6fd"
          },
          "info-300": {
            $value: "#7dd3fc"
          },
          "info-400": {
            $value: "#38bdf8"
          },
          "info-500": {
            $value: "#0ea5e9"
          },
          "info-600": {
            $value: "#0284c7"
          },
          "info-700": {
            $value: "#0369a1"
          },
          "info-800": {
            $value: "#075985"
          },
          "info-900": {
            $value: "#0c4a6e"
          }
        },
        Success: {
          "success-100": {
            $value: "#dcfce7"
          },
          "success-200": {
            $value: "#bbf7d0"
          },
          "success-300": {
            $value: "#86efac"
          },
          "success-400": {
            $value: "#4ade80"
          },
          "success-500": {
            $value: "#22c55e"
          },
          "success-600": {
            $value: "#16a34a"
          },
          "success-700": {
            $value: "#15803d"
          },
          "success-800": {
            $value: "#166534"
          },
          "success-900": {
            $value: "#14532d"
          }
        },
        Warning: {
          "warning-100": {
            $value: "#fef3c7"
          },
          "warning-200": {
            $value: "#fde68a"
          },
          "warning-300": {
            $value: "#fcd34d"
          },
          "warning-400": {
            $value: "#fbbf24"
          },
          "warning-500": {
            $value: "#f59e0b"
          },
          "warning-600": {
            $value: "#d97706"
          },
          "warning-700": {
            $value: "#b45309"
          },
          "warning-800": {
            $value: "#92400e"
          },
          "warning-900": {
            $value: "#78350f"
          }
        },
        Error: {
          "error-100": {
            $value: "#fee2e2"
          },
          "error-200": {
            $value: "#fecaca"
          },
          "error-300": {
            $value: "#fca5a5"
          },
          "error-400": {
            $value: "#f87171"
          },
          "error-500": {
            $value: "#ef4444"
          },
          "error-600": {
            $value: "#dc2626"
          },
          "error-700": {
            $value: "#b91c1c"
          },
          "error-800": {
            $value: "#991b1b"
          },
          "error-900": {
            $value: "#7f1d1d"
          }
        },
        Gray: {
          "gray-100": {
            $value: "#f3f4f6"
          },
          "gray-200": {
            $value: "#e5e7eb"
          },
          "gray-300": {
            $value: "#d1d5db"
          },
          "gray-400": {
            $value: "#9ca3af"
          },
          "gray-500": {
            $value: "#6b7280"
          },
          "gray-600": {
            $value: "#4b5563"
          },
          "gray-700": {
            $value: "#374151"
          },
          "gray-800": {
            $value: "#1f2937"
          },
          "gray-900": {
            $value: "#111827"
          }
        },
        $type: "color"
      },
      "Opacity-Color": {
        Primary: {
          "primary-8": {
            $value: "#14b8a614"
          },
          "primary-16": {
            $value: "#14b8a629"
          },
          "primary-24": {
            $value: "#14b8a63d"
          },
          "primary-32": {
            $value: "#14b8a652"
          },
          "primary-38": {
            $value: "#14b8a661"
          }
        },
        Secondary: {
          "secondary-8": {
            $value: "#64748b14"
          },
          "secondary-16": {
            $value: "#64748b29"
          },
          "secondary-24": {
            $value: "#64748b3d"
          },
          "secondary-32": {
            $value: "#64748b52"
          },
          "secondary-38": {
            $value: "#64748b61"
          }
        },
        Info: {
          "info-8": {
            $value: "#0ea5e914"
          },
          "info-16": {
            $value: "#0ea5e929"
          },
          "info-24": {
            $value: "#0ea5e93d"
          },
          "info-32": {
            $value: "#0ea5e952"
          },
          "info-38": {
            $value: "#0ea5e961"
          }
        },
        Success: {
          "success-8": {
            $value: "#22c55e14"
          },
          "success-16": {
            $value: "#22c55e29"
          },
          "success-24": {
            $value: "#22c55e3d"
          },
          "success-32": {
            $value: "#22c55e52"
          },
          "success-38": {
            $value: "#22c55e61"
          }
        },
        Warning: {
          "warning-8": {
            $value: "#f59e0b14"
          },
          "warning-16": {
            $value: "#f59e0b29"
          },
          "warning-24": {
            $value: "#f59e0b3d"
          },
          "warning-32": {
            $value: "#f59e0b52"
          },
          "warning-38": {
            $value: "#f59e0b61"
          }
        },
        Error: {
          "error-8": {
            $value: "#ef444414"
          },
          "error-16": {
            $value: "#ef444429"
          },
          "error-24": {
            $value: "#ef44443d"
          },
          "error-32": {
            $value: "#ef444452"
          },
          "error-38": {
            $value: "#ef444461"
          }
        },
        Gray: {
          "gray-8": {
            $value: "#1e293b14"
          },
          "gray-16": {
            $value: "#1e293b29"
          },
          "gray-24": {
            $value: "#1e293b3d"
          },
          "gray-32": {
            $value: "#1e293b52"
          },
          "gray-38": {
            $value: "#1e293b61"
          }
        },
        $type: "color"
      },
      "Border-Radius": {
        "border-radius-xs": {
          $value: "2px"
        },
        "border-radius-sm": {
          $value: "4px"
        },
        "border-radius-md": {
          $value: "6px"
        },
        "border-radius-lg": {
          $value: "8px"
        },
        "border-radius-xl": {
          $value: "10px"
        },
        "border-round": {
          $value: "500px"
        },
        $type: "dimension"
      },
      Typography: {
        "font-family": {
          $value: "'Inter', sans-serif",
          $type: "fontFamily"
        },
        "font-size": {
          12: {
            $value: "12px"
          },
          13: {
            $value: "13px"
          },
          15: {
            $value: "15px"
          },
          18: {
            $value: "18px"
          },
          24: {
            $value: "24px"
          },
          28: {
            $value: "28px"
          },
          38: {
            $value: "38px"
          },
          46: {
            $value: "46px"
          },
          $type: "dimension"
        },
        "font-weight": {
          regular: {
            $value: "400"
          },
          medium: {
            $value: "500"
          },
          semibold: {
            $value: "600"
          },
          bold: {
            $value: "700"
          },
          $type: "fontWeight"
        },
        "line-height": {
          14: {
            $value: "14px"
          },
          18: {
            $value: "18px"
          },
          20: {
            $value: "20px"
          },
          22: {
            $value: "22px"
          },
          28: {
            $value: "28px"
          },
          38: {
            $value: "38px"
          },
          42: {
            $value: "42px"
          },
          56: {
            $value: "56px"
          },
          68: {
            $value: "68px"
          },
          $type: "dimension"
        }
      }
    },
    Teal: {
      Padding: {
        "padding-1": {
          $value: "4px"
        },
        "padding-2": {
          $value: "8px"
        },
        "padding-3": {
          $value: "12px"
        },
        "padding-4": {
          $value: "16px"
        },
        "padding-5": {
          $value: "20px"
        },
        "padding-6": {
          $value: "24px"
        },
        "padding-7": {
          $value: "28px"
        },
        "padding-8": {
          $value: "32px"
        },
        "padding-9": {
          $value: "36px"
        },
        "padding-10": {
          $value: "40px"
        },
        "padding-11": {
          $value: "44px"
        },
        "padding-12": {
          $value: "48px"
        },
        "padding-13": {
          $value: "52px"
        },
        "padding-14": {
          $value: "56px"
        },
        "padding-15": {
          $value: "60px"
        },
        "padding-16": {
          $value: "64px"
        },
        "padding-25": {
          $value: "100px"
        },
        $type: "dimension"
      },
      Gap: {
        "gap-1": {
          $value: "4px"
        },
        "gap-2": {
          $value: "8px"
        },
        "gap-3": {
          $value: "12px"
        },
        "gap-4": {
          $value: "16px"
        },
        "gap-5": {
          $value: "20px"
        },
        "gap-6": {
          $value: "24px"
        },
        "gap-7": {
          $value: "28px"
        },
        "gap-8": {
          $value: "32px"
        },
        "gap-9": {
          $value: "36px"
        },
        "gap-10": {
          $value: "40px"
        },
        "gap-11": {
          $value: "44px"
        },
        "gap-12": {
          $value: "48px"
        },
        "gap-13": {
          $value: "52px"
        },
        "gap-14": {
          $value: "56px"
        },
        "gap-15": {
          $value: "60px"
        },
        "gap-16": {
          $value: "64px"
        },
        "gap-25": {
          $value: "100px"
        },
        $type: "dimension"
      },
      Color: {
        Primary: {
          "primary-50": {
            $value: "#f0fdfa"
          },
          "primary-100": {
            $value: "#ccfbf1"
          },
          "primary-200": {
            $value: "#99f6e4"
          },
          "primary-300": {
            $value: "#5eead4"
          },
          "primary-400": {
            $value: "#2dd4bf"
          },
          "primary-500": {
            $value: "#14b8a6"
          },
          "primary-600": {
            $value: "#0d9488"
          },
          "primary-700": {
            $value: "#0f766e"
          },
          "primary-800": {
            $value: "#115e59"
          },
          "primary-900": {
            $value: "#134e4a"
          }
        },
        Secondary: {
          "secondary-100": {
            $value: "#f1f5f9"
          },
          "secondary-200": {
            $value: "#e2e8f0"
          },
          "secondary-300": {
            $value: "#cbd5e1"
          },
          "secondary-400": {
            $value: "#94a3b8"
          },
          "secondary-500": {
            $value: "#64748b"
          },
          "secondary-600": {
            $value: "#475569"
          },
          "secondary-700": {
            $value: "#334155"
          },
          "secondary-800": {
            $value: "#1e293b"
          },
          "secondary-900": {
            $value: "#0f172a"
          }
        },
        Info: {
          "info-100": {
            $value: "#e0f2fe"
          },
          "info-200": {
            $value: "#bae6fd"
          },
          "info-300": {
            $value: "#7dd3fc"
          },
          "info-400": {
            $value: "#38bdf8"
          },
          "info-500": {
            $value: "#0ea5e9"
          },
          "info-600": {
            $value: "#0284c7"
          },
          "info-700": {
            $value: "#0369a1"
          },
          "info-800": {
            $value: "#075985"
          },
          "info-900": {
            $value: "#0c4a6e"
          }
        },
        Success: {
          "success-100": {
            $value: "#dcfce7"
          },
          "success-200": {
            $value: "#bbf7d0"
          },
          "success-300": {
            $value: "#86efac"
          },
          "success-400": {
            $value: "#4ade80"
          },
          "success-500": {
            $value: "#22c55e"
          },
          "success-600": {
            $value: "#16a34a"
          },
          "success-700": {
            $value: "#15803d"
          },
          "success-800": {
            $value: "#166534"
          },
          "success-900": {
            $value: "#14532d"
          }
        },
        Warning: {
          "warning-100": {
            $value: "#fef3c7"
          },
          "warning-200": {
            $value: "#fde68a"
          },
          "warning-300": {
            $value: "#fcd34d"
          },
          "warning-400": {
            $value: "#fbbf24"
          },
          "warning-500": {
            $value: "#f59e0b"
          },
          "warning-600": {
            $value: "#d97706"
          },
          "warning-700": {
            $value: "#b45309"
          },
          "warning-800": {
            $value: "#92400e"
          },
          "warning-900": {
            $value: "#78350f"
          }
        },
        Error: {
          "error-100": {
            $value: "#fee2e2"
          },
          "error-200": {
            $value: "#fecaca"
          },
          "error-300": {
            $value: "#fca5a5"
          },
          "error-400": {
            $value: "#f87171"
          },
          "error-500": {
            $value: "#ef4444"
          },
          "error-600": {
            $value: "#dc2626"
          },
          "error-700": {
            $value: "#b91c1c"
          },
          "error-800": {
            $value: "#991b1b"
          },
          "error-900": {
            $value: "#7f1d1d"
          }
        },
        Gray: {
          "gray-100": {
            $value: "#f3f4f6"
          },
          "gray-200": {
            $value: "#e5e7eb"
          },
          "gray-300": {
            $value: "#d1d5db"
          },
          "gray-400": {
            $value: "#9ca3af"
          },
          "gray-500": {
            $value: "#6b7280"
          },
          "gray-600": {
            $value: "#4b5563"
          },
          "gray-700": {
            $value: "#374151"
          },
          "gray-800": {
            $value: "#1f2937"
          },
          "gray-900": {
            $value: "#111827"
          }
        },
        $type: "color"
      },
      "Opacity-Color": {
        Primary: {
          "primary-8": {
            $value: "#14b8a614"
          },
          "primary-16": {
            $value: "#14b8a629"
          },
          "primary-24": {
            $value: "#14b8a63d"
          },
          "primary-32": {
            $value: "#14b8a652"
          },
          "primary-38": {
            $value: "#14b8a661"
          }
        },
        Secondary: {
          "secondary-8": {
            $value: "#64748b14"
          },
          "secondary-16": {
            $value: "#64748b29"
          },
          "secondary-24": {
            $value: "#64748b3d"
          },
          "secondary-32": {
            $value: "#64748b52"
          },
          "secondary-38": {
            $value: "#64748b61"
          }
        },
        Info: {
          "info-8": {
            $value: "#0ea5e914"
          },
          "info-16": {
            $value: "#0ea5e929"
          },
          "info-24": {
            $value: "#0ea5e93d"
          },
          "info-32": {
            $value: "#0ea5e952"
          },
          "info-38": {
            $value: "#0ea5e961"
          }
        },
        Success: {
          "success-8": {
            $value: "#22c55e14"
          },
          "success-16": {
            $value: "#22c55e29"
          },
          "success-24": {
            $value: "#22c55e3d"
          },
          "success-32": {
            $value: "#22c55e52"
          },
          "success-38": {
            $value: "#22c55e61"
          }
        },
        Warning: {
          "warning-8": {
            $value: "#f59e0b14"
          },
          "warning-16": {
            $value: "#f59e0b29"
          },
          "warning-24": {
            $value: "#f59e0b3d"
          },
          "warning-32": {
            $value: "#f59e0b52"
          },
          "warning-38": {
            $value: "#f59e0b61"
          }
        },
        Error: {
          "error-8": {
            $value: "#ef444414"
          },
          "error-16": {
            $value: "#ef444429"
          },
          "error-24": {
            $value: "#ef44443d"
          },
          "error-32": {
            $value: "#ef444452"
          },
          "error-38": {
            $value: "#ef444461"
          }
        },
        Gray: {
          "gray-8": {
            $value: "#1e293b14"
          },
          "gray-16": {
            $value: "#1e293b29"
          },
          "gray-24": {
            $value: "#1e293b3d"
          },
          "gray-32": {
            $value: "#1e293b52"
          },
          "gray-38": {
            $value: "#1e293b61"
          }
        },
        $type: "color"
      },
      "Border-Radius": {
        "border-radius-xs": {
          $value: "2px"
        },
        "border-radius-sm": {
          $value: "4px"
        },
        "border-radius-md": {
          $value: "6px"
        },
        "border-radius-lg": {
          $value: "8px"
        },
        "border-radius-xl": {
          $value: "10px"
        },
        "border-round": {
          $value: "500px"
        },
        $type: "dimension"
      },
      Typography: {
        "font-family": {
          $value: "'Inter', sans-serif",
          $type: "fontFamily"
        },
        "font-size": {
          12: {
            $value: "12px"
          },
          13: {
            $value: "13px"
          },
          15: {
            $value: "15px"
          },
          18: {
            $value: "18px"
          },
          24: {
            $value: "24px"
          },
          28: {
            $value: "28px"
          },
          38: {
            $value: "38px"
          },
          46: {
            $value: "46px"
          },
          $type: "dimension"
        },
        "font-weight": {
          regular: {
            $value: "400"
          },
          medium: {
            $value: "500"
          },
          semibold: {
            $value: "600"
          },
          bold: {
            $value: "700"
          },
          $type: "fontWeight"
        },
        "line-height": {
          14: {
            $value: "14px"
          },
          18: {
            $value: "18px"
          },
          20: {
            $value: "20px"
          },
          22: {
            $value: "22px"
          },
          28: {
            $value: "28px"
          },
          38: {
            $value: "38px"
          },
          42: {
            $value: "42px"
          },
          56: {
            $value: "56px"
          },
          68: {
            $value: "68px"
          },
          $type: "dimension"
        }
      }
    }
  }
}, Ha = { Dark: "dark", Light: "light", "Pulse-Dark": "pulse-dark", Pulse: "pulse", "Teal-Dark": "teal-dark", Teal: "teal" };
function Xa(e) {
  const a = e.match(/^\{(.+)\}$/);
  if (!a) return e;
  let r = Ae;
  for (const i of a[1].split(".")) {
    if (!r || typeof r != "object" || !(i in r))
      throw new Error(`Unknown token reference: ${e}`);
    r = r[i];
  }
  if (!r || typeof r != "object" || !("$value" in r) || typeof r.$value != "string")
    throw new Error(`Invalid token reference: ${e}`);
  return Xa(r.$value);
}
const ia = (e) => Object.fromEntries(
  Object.entries(e).flatMap(([a, r]) => typeof r == "string" ? [] : [[a, Xa(r.$value)]])
), ve = (e, a = "") => Object.fromEntries(Object.entries(ia(e)).map(([r, i]) => [r.replace(a, ""), i])), Se = (e, a = "") => Object.fromEntries(
  Object.entries(ia(e)).map(([r, i]) => [r.replace(a, ""), Number.parseFloat(i)])
);
function Yi(e) {
  const a = Ae.Variables[e], r = Ae.Primitives[e], i = ia(a["Color-Palette"]);
  return {
    core: {
      color: {
        primary: ve(r.Color.Primary, "primary-"),
        secondary: ve(r.Color.Secondary, "secondary-"),
        info: ve(r.Color.Info, "info-"),
        error: ve(r.Color.Error, "error-"),
        warning: ve(r.Color.Warning, "warning-"),
        success: ve(r.Color.Success, "success-"),
        gray: ve(r.Color.Gray, "gray-"),
        palette: i
      },
      space: Se(r.Gap, "gap-"),
      radius: Se(r["Border-Radius"], /^(border-radius-|border-)/),
      fontFamily: r.Typography["font-family"].$value,
      fontSize: Se(r.Typography["font-size"]),
      fontWeight: Se(r.Typography["font-weight"]),
      lineHeight: Se(r.Typography["line-height"])
    },
    semantic: {
      color: {
        background: { canvas: a.Misc["body-bg"].$value, surface: a.Misc.paper.$value },
        text: {
          primary: a.Theme["text-primary"].$value,
          secondary: a.Theme["text-secondary"].$value,
          muted: a.Theme["text-subtitle"].$value,
          disabled: a.Theme["text-disabled"].$value
        },
        border: { subtle: a.Theme["outline-border"].$value, strong: a.Theme["input-border"].$value }
      }
    }
  };
}
const Le = Object.fromEntries(
  Object.keys(Ae.Variables).map((e) => [Ha[e], Yi(e)])
), Ht = Object.values(Ha).sort((e, a) => e.localeCompare(a)), Xt = { core: Le.pulse.core, semantic: Le.pulse.semantic, themes: Le }, Jt = (e) => Le[e], Qt = { mobile: "640px", tablet: "900px", desktop: "1280px" };
export {
  ct as Accordion,
  ut as Alert,
  pt as Autocomplete,
  vt as Avatar,
  mt as Backdrop,
  ft as Badge,
  fe as BodyText,
  gt as Breadcrumbs,
  Va as Button,
  yt as ButtonGroup,
  jt as Card,
  $t as Carousel,
  Nt as Chart,
  bt as Checkbox,
  ht as Chip,
  Gt as CircularProgress,
  It as Container,
  xt as Divider,
  Vt as Drawer,
  Kt as Gallery,
  Ze as Heading,
  ea as IconButton,
  Pt as Input,
  he as LabelText,
  Lt as LinearProgress,
  ze as Link,
  At as List,
  Et as ListItem,
  Ft as ListItemButton,
  Rt as ListItemText,
  Mt as Menu,
  aa as Modal,
  Ut as Navbar,
  zt as Pagination,
  Ot as Paper,
  fe as Paragraph,
  kt as Radio,
  Dt as Select,
  St as Skeleton,
  wt as Slider,
  Bt as Stack,
  qt as Stepper,
  Qi as StepperView,
  Ct as Switch,
  Wt as Table,
  Tt as Textarea,
  _t as Tooltip,
  nt as avatarSizes,
  Qt as breakpoints,
  ai as componentAppearanceVariants,
  ot as componentSizes,
  ue as componentVariantAppearances,
  lt as componentVariants,
  st as componentWidths,
  dt as controlShapes,
  Jt as getThemeTokens,
  ge as mapPaletteTones,
  ae as paletteToneStyles,
  La as paletteTones,
  oe as resolveVariantTone,
  Ht as themeModes,
  Xt as themeTokens,
  be as toneVar
};
