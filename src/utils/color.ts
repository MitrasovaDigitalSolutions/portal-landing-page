import type { CSSProperties } from "react";

interface RgbColor {
  r: number;
  g: number;
  b: number;
}

interface HslColor {
  h: number;
  s: number;
  l: number;
}

type BrandCssVariables = CSSProperties & Record<`--${string}`, string>;

const HEX_COLOR_REGEX = /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/;
const DARK_SURFACE_REFERENCE: RgbColor = { r: 17, g: 24, b: 39 };
const WHITE_RGB: RgbColor = { r: 255, g: 255, b: 255 };
const DARK_INK_RGB: RgbColor = { r: 9, g: 14, b: 26 };

const DEFAULT_TENANT_BRAND_COLORS = new Map<string, string>([
  ["ksp", "#1E3A8A"],
  ["konveksi", "#0F766E"],
  ["miset", "#0F766E"],
  ["teknologi", "#2563EB"],
  ["percetakan", "#D97706"],
  ["transportasi", "#059669"],
  ["bengkel-las", "#4B5563"],
]);

function hexToRgb(hex: string): RgbColor | null {
  const cleanHex = hex.replace("#", "").trim();
  if (cleanHex.length !== 3 && cleanHex.length !== 6) {
    return null;
  }

  const expandedHex =
    cleanHex.length === 3
      ? cleanHex
          .split("")
          .map((char) => char + char)
          .join("")
      : cleanHex;

  const num = Number.parseInt(expandedHex, 16);
  if (Number.isNaN(num)) {
    return null;
  }

  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

function rgbToHex({ r, g, b }: RgbColor): string {
  const toPart = (val: number): string =>
    Math.max(0, Math.min(255, Math.round(val)))
      .toString(16)
      .padStart(2, "0");
  return `#${toPart(r)}${toPart(g)}${toPart(b)}`;
}

function rgbToHsl({ r, g, b }: RgbColor): HslColor {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;

  if (max === min) {
    return { h: 0, s: 0, l };
  }

  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === rn) {
    h = (gn - bn) / d + (gn < bn ? 6 : 0);
  } else if (max === gn) {
    h = (bn - rn) / d + 2;
  } else {
    h = (rn - gn) / d + 4;
  }
  return { h: h / 6, s, l };
}

function hueToChannel(p: number, q: number, tInput: number): number {
  let t = tInput;
  if (t < 0) t += 1;
  if (t > 1) t -= 1;
  if (t < 1 / 6) return p + (q - p) * 6 * t;
  if (t < 1 / 2) return q;
  if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
  return p;
}

function hslToRgb({ h, s, l }: HslColor): RgbColor {
  if (s === 0) {
    const grey = Math.round(l * 255);
    return { r: grey, g: grey, b: grey };
  }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  return {
    r: Math.round(hueToChannel(p, q, h + 1 / 3) * 255),
    g: Math.round(hueToChannel(p, q, h) * 255),
    b: Math.round(hueToChannel(p, q, h - 1 / 3) * 255),
  };
}

function linearizeChannel(value: number): number {
  const srgb = value / 255;
  return srgb <= 0.03928
    ? srgb / 12.92
    : Math.pow((srgb + 0.055) / 1.055, 2.4);
}

export function getRelativeLuminance(rgb: RgbColor): number {
  return (
    0.2126 * linearizeChannel(rgb.r) +
    0.7152 * linearizeChannel(rgb.g) +
    0.0722 * linearizeChannel(rgb.b)
  );
}

export function getContrastRatio(a: RgbColor, b: RgbColor): number {
  const l1 = getRelativeLuminance(a);
  const l2 = getRelativeLuminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

export function pickContrastingForeground(bg: RgbColor): string {
  const whiteContrast = getContrastRatio(bg, WHITE_RGB);
  const darkContrast = getContrastRatio(bg, DARK_INK_RGB);
  return whiteContrast >= darkContrast ? "#ffffff" : "#090e1a";
}

export function liftColorForDarkMode(rgb: RgbColor): RgbColor {
  if (getContrastRatio(rgb, DARK_SURFACE_REFERENCE) >= 5.2) {
    return rgb;
  }

  const hsl = rgbToHsl(rgb);
  const saturation = hsl.s > 0.85 ? 0.82 : hsl.s;

  for (let l = Math.max(hsl.l, 0.48); l <= 0.82; l += 0.02) {
    const candidate = hslToRgb({ h: hsl.h, s: saturation, l });
    if (getContrastRatio(candidate, DARK_SURFACE_REFERENCE) >= 5.2) {
      return candidate;
    }
  }

  return hslToRgb({ h: hsl.h, s: saturation, l: 0.74 });
}

export function buildSolidColorForDarkMode(rgb: RgbColor): RgbColor {
  const hsl = rgbToHsl(rgb);
  const saturation = hsl.s > 0.85 ? 0.82 : hsl.s;

  for (let l = 0.56; l >= 0.18; l -= 0.02) {
    const candidate = hslToRgb({ h: hsl.h, s: saturation, l });
    if (getContrastRatio(candidate, WHITE_RGB) >= 4.6) {
      return candidate;
    }
  }

  return hslToRgb({ h: hsl.h, s: saturation, l: 0.24 });
}

export function buildSolidColorForLightMode(rgb: RgbColor): RgbColor {
  if (getContrastRatio(rgb, WHITE_RGB) >= 4.5) {
    return rgb;
  }

  const hsl = rgbToHsl(rgb);
  const saturation = hsl.s > 0.85 ? 0.82 : hsl.s;

  for (let l = hsl.l; l >= 0.18; l -= 0.02) {
    const candidate = hslToRgb({ h: hsl.h, s: saturation, l });
    if (getContrastRatio(candidate, WHITE_RGB) >= 4.6) {
      return candidate;
    }
  }

  return hslToRgb({ h: hsl.h, s: saturation, l: 0.24 });
}

export function isValidHexColor(hex?: string | null): hex is string {
  return typeof hex === "string" && HEX_COLOR_REGEX.test(hex.trim());
}

export function resolveSiteBrandColor(
  brandColor?: string | null,
  siteSlug?: string | null
): string | undefined {
  if (isValidHexColor(brandColor)) {
    return brandColor.trim();
  }

  const normalizedSlug = siteSlug?.trim().toLowerCase();
  if (!normalizedSlug) {
    return undefined;
  }

  return DEFAULT_TENANT_BRAND_COLORS.get(normalizedSlug);
}

export function generateBrandCssVariables(
  hexBrandColor?: string
): BrandCssVariables {
  if (!isValidHexColor(hexBrandColor)) {
    return {};
  }

  const lightRgb = hexToRgb(hexBrandColor.trim());
  if (!lightRgb) {
    return {};
  }

  const lightHex = rgbToHex(lightRgb);
  const solidLightHex = rgbToHex(buildSolidColorForLightMode(lightRgb));
  const darkRgb = liftColorForDarkMode(lightRgb);
  const darkHex = rgbToHex(darkRgb);
  const solidDarkHex = rgbToHex(buildSolidColorForDarkMode(lightRgb));

  const vars: BrandCssVariables = {
    "--brand-primary-light": lightHex,
    "--brand-solid-light": solidLightHex,
    "--brand-primary-fg-light": "#ffffff",
    "--brand-ring-light": lightHex,
    "--brand-primary-dark": darkHex,
    "--brand-solid-dark": solidDarkHex,
    "--brand-primary-fg-dark": "#ffffff",
    "--brand-ring-dark": darkHex,
    "--brand-rgb": `${lightRgb.r} ${lightRgb.g} ${lightRgb.b}`,
    "--brand-rgb-dark": `${darkRgb.r} ${darkRgb.g} ${darkRgb.b}`,
  };
  return vars;
}

export function generatePreviewBrandStyle(
  hexBrandColor?: string
): CSSProperties {
  return generateBrandCssVariables(hexBrandColor);
}
