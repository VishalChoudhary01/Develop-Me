export function parseCssColor(input) {
  if (typeof input !== "string") return null;

  const value = input.trim().toLowerCase();

  if (value === "transparent") return [0, 0, 0, 0];

  if (value.startsWith("#")) {
    let hex = value.slice(1);

    if (![3, 4, 6, 8].includes(hex.length)) return null;
    if (!/^[\da-f]+$/i.test(hex)) return null;

    if (hex.length <= 4) {
      hex = [...hex].map((char) => char + char).join("");
    }

    return [
      parseInt(hex.slice(0, 2), 16),
      parseInt(hex.slice(2, 4), 16),
      parseInt(hex.slice(4, 6), 16),
      hex.length === 8
        ? parseInt(hex.slice(6, 8), 16) / 255
        : 1,
    ];
  }

  const match = value.match(/^rgba?\((.*)\)$/);
  if (!match) return null;

  const parts = match[1].split("/");
  if (parts.length > 2) return null;

  const channels = parts[0].trim().split(/[\s,]+/).filter(Boolean);

  let alphaToken = parts[1]?.trim();

  if (!alphaToken && channels.length === 4) {
    alphaToken = channels.pop();
  }

  if (channels.length !== 3) return null;

  const parseChannel = (channel) => {
    const number = Number.parseFloat(channel);

    if (!Number.isFinite(number)) return NaN;

    return channel.endsWith("%")
      ? number * 2.55
      : number;
  };

  const rgb = channels.map(parseChannel);

  const alphaNumber = alphaToken === undefined
    ? 1
    : Number.parseFloat(alphaToken);

  const alpha = alphaToken?.endsWith("%")
    ? alphaNumber / 100
    : alphaNumber;

  if (![...rgb, alpha].every(Number.isFinite)) return null;

  return [
    ...rgb.map((channel) => Math.max(0, Math.min(255, channel))),
    Math.max(0, Math.min(1, alpha)),
  ];
}

function srgbToLinear(value) {
  value /= 255;

  return value <= 0.04045
    ? value / 12.92
    : Math.pow((value + 0.055) / 1.055, 2.4);
}

function linearToSrgb(value) {
  value = Math.max(0, Math.min(1, value));

  return value <= 0.0031308
    ? value * 12.92
    : 1.055 * Math.pow(value, 1 / 2.4) - 0.055;
}

// RGB -> OKLab
function rgbToOklab(rgb) {
  const r = srgbToLinear(rgb[0]);
  const g = srgbToLinear(rgb[1]);
  const b = srgbToLinear(rgb[2]);

  const l = Math.cbrt(
    0.4122214708 * r +
    0.5363325363 * g +
    0.0514459929 * b
  );

  const m = Math.cbrt(
    0.2119034982 * r +
    0.6806995451 * g +
    0.1073969566 * b
  );

  const s = Math.cbrt(
    0.0883024619 * r +
    0.2817188376 * g +
    0.6299787005 * b
  );

  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

// OKLab -> RGB
function oklabToRgb([L, a, b]) {
  const l = Math.pow(L + 0.3963377774 * a + 0.2158037573 * b, 3);
  const m = Math.pow(L - 0.1055613458 * a - 0.0638541728 * b, 3);
  const s = Math.pow(L - 0.0894841775 * a - 1.291485548 * b, 3);

  const r =
    4.0767416621 * l -
    3.3077115913 * m +
    0.2309699292 * s;

  const g =
    -1.2684380046 * l +
    2.6097574011 * m -
    0.3413193965 * s;

  const blue =
    -0.0041960863 * l -
    0.7034186147 * m +
    1.707614701 * s;

  return [
    Math.round(linearToSrgb(r) * 255),
    Math.round(linearToSrgb(g) * 255),
    Math.round(linearToSrgb(blue) * 255),
  ];
}

export function interpolateColor(from, to, progress) {
  const t = Math.max(0, Math.min(1, progress));

  const start = parseCssColor(from);
  const end = parseCssColor(to);

  if (!start || !end) {
    return t < 0.5 ? from : to;
  }

  const a = rgbToOklab(start);
  const b = rgbToOklab(end);

  const lab = a.map(
    (channel, index) =>
      channel + (b[index] - channel) * t
  );

  const [r, g, blue] = oklabToRgb(lab);

  const alpha = Number(
    (start[3] + (end[3] - start[3]) * t).toFixed(3)
  );

  return alpha === 1
    ? `rgb(${r}, ${g}, ${blue})`
    : `rgba(${r}, ${g}, ${blue}, ${alpha})`;
}

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}