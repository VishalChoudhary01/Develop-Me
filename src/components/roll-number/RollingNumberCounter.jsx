
"use client";

import {
  useEffect,
  useMemo,
  useRef,
} from "react";

import { animate } from "motion";

import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";

const CYCLES = 7;
const TOTAL_DIGITS = CYCLES * 10;
const CENTER_CYCLE = 3;

const clamp = (value, min, max) =>
  Math.min(Math.max(value, min), max);

const mod = (value, divisor) =>
  ((value % divisor) + divisor) % divisor;

// ------------------------------------------
// Locale-aware digit helpers
// ------------------------------------------

function getLocaleDigits(locale) {
  const formatted = new Intl.NumberFormat(locale, {
    useGrouping: false,
    maximumFractionDigits: 0,
  }).format(9876543210);

  return Array.from(formatted).reverse();
}

function getDigitMap(localeDigits) {
  return new Map(
    localeDigits.map((digit, index) => [
      digit,
      index,
    ])
  );
}

function getDigitValue(character, digitMap) {
  const value = digitMap.get(character);

  if (value !== undefined) {
    return value;
  }

  return Number.parseInt(character, 10) || 0;
}

// ------------------------------------------
// Build formatted digit tokens
// ------------------------------------------

function createNumberTokens({
  value,
  from,
  formatter,
  digitMap,
  localeDigits,
}) {
  const targetParts = formatter.formatToParts(value);
  const fromParts = formatter.formatToParts(from);

  const targetIntegerChars = targetParts
    .filter((part) => part.type === "integer")
    .flatMap((part) => Array.from(part.value));

  const fromIntegerChars = fromParts
    .filter((part) => part.type === "integer")
    .flatMap((part) => Array.from(part.value));

  const targetFractionChars = targetParts
    .filter((part) => part.type === "fraction")
    .flatMap((part) => Array.from(part.value));

  const fromFractionChars = fromParts
    .filter((part) => part.type === "fraction")
    .flatMap((part) => Array.from(part.value));

  const integerCount = targetIntegerChars.length;
  const fractionCount = targetFractionChars.length;

  // Align the starting digits by their decimal place.
  const alignedFromIntegers = Array(
    Math.max(0, integerCount - fromIntegerChars.length)
  )
    .fill(localeDigits[0])
    .concat(fromIntegerChars)
    .slice(-integerCount);

  // Align fractional positions.
  const alignedFromFractions = Array.from(
    { length: fractionCount },
    (_, index) =>
      fromFractionChars[index] || localeDigits[0]
  );

  let integerIndex = 0;
  let fractionIndex = 0;
  let literalIndex = 0;

  return targetParts.flatMap((part) => {
    // Integer digit wheels.
    if (part.type === "integer") {
      return Array.from(part.value).map((character) => {
        const index = integerIndex++;

        const place = integerCount - index - 1;

        return {
          type: "digit",
          key: `integer-${place}`,
          digit: getDigitValue(character, digitMap),
          initialDigit: getDigitValue(
            alignedFromIntegers[index] || localeDigits[0],
            digitMap
          ),
          staggerIndex: fractionCount + place,
        };
      });
    }

    // Fractional digit wheels.
    if (part.type === "fraction") {
      return Array.from(part.value).map((character) => {
        const index = fractionIndex++;

        return {
          type: "digit",
          key: `fraction-${index}`,
          digit: getDigitValue(character, digitMap),
          initialDigit: getDigitValue(
            alignedFromFractions[index],
            digitMap
          ),
          staggerIndex: fractionCount - index - 1,
        };
      });
    }

    // Group separators, decimal symbols and signs.
    return {
      type: "literal",
      key: `literal-${part.type}-${literalIndex++}`,
      value: part.value,
    };
  });
}

// ------------------------------------------
// Rolling digit wheel
// ------------------------------------------

function RollingDigit({
  digit,
  initialDigit,
  localeDigits,

  direction,
  started,

  duration,
  delay,
  animationType,

  stiffness,
  damping,
  mass,

  digitClassName,
}) {
  // Start in the middle cycle.
  const initialIndex =
    CENTER_CYCLE * 10 + initialDigit;

  const wheelPosition = useMotionValue(initialIndex);

  // Convert digit index into percentage displacement.
  const y = useTransform(
    wheelPosition,
    (position) =>
      `${-(position / TOTAL_DIGITS) * 100}%`
  );

  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!started) return;

    const currentPosition = wheelPosition.get();

    const currentRounded = Math.round(currentPosition);

    const currentDigit = mod(currentRounded, 10);

    // No movement needed when the displayed digit
    // already matches the target.
    if (
      Math.abs(currentPosition - currentRounded) < 0.001 &&
      currentDigit === digit
    ) {
      return;
    }

    let targetPosition;

    if (direction >= 0) {
      // Roll forward.
      const base = Math.ceil(currentPosition - 0.0001);

      targetPosition =
        base + mod(digit - mod(base, 10), 10);

      if (targetPosition <= currentPosition + 0.001) {
        targetPosition += 10;
      }
    } else {
      // Roll backward.
      const base = Math.floor(currentPosition + 0.0001);

      targetPosition =
        base - mod(mod(base, 10) - digit, 10);

      if (targetPosition >= currentPosition - 0.001) {
        targetPosition -= 10;
      }
    }

    // Accessibility preference: show the final
    // value without rolling animation.
    if (prefersReducedMotion) {
      wheelPosition.jump(
        CENTER_CYCLE * 10 + digit
      );

      return;
    }

    let cancelled = false;

    const animationOptions =
      animationType === "spring"
        ? {
            type: "spring",
            stiffness,
            damping,
            mass,
            delay,
            onComplete: () => {
              if (!cancelled) {
                // Rebase to the middle repeated cycle.
                // This looks identical because each cycle
                // contains the same ten digits.
                wheelPosition.jump(
                  CENTER_CYCLE * 10 + digit
                );
              }
            },
          }
        : {
            type: "tween",
            duration,
            ease: [0.22, 1, 0.36, 1],
            delay,
            onComplete: () => {
              if (!cancelled) {
                wheelPosition.jump(
                  CENTER_CYCLE * 10 + digit
                );
              }
            },
          };

    const controls = animate(
      wheelPosition,
      targetPosition,
      animationOptions
    );

    return () => {
      cancelled = true;
      controls.stop();
    };
  }, [
    digit,
    direction,
    started,
    duration,
    delay,
    animationType,
    stiffness,
    damping,
    mass,
    prefersReducedMotion,
    wheelPosition,
  ]);

  return (
    <span
      aria-hidden="true"
      className={`
        relative inline-block
        h-[1em] w-[0.64em]
        shrink-0 overflow-hidden
        align-[-0.08em]
        leading-none
        ${digitClassName}
      `}
    >
      <motion.span
        className="
          absolute left-0 top-0
          flex w-full flex-col
          text-center leading-none
        "
        style={{ y }}
      >
        {Array.from(
          { length: TOTAL_DIGITS },
          (_, index) => (
            <span
              key={index}
              className="
                flex h-[1em] w-full
                shrink-0 items-center
                justify-center
                leading-none
              "
            >
              {localeDigits[index % 10]}
            </span>
          )
        )}
      </motion.span>
    </span>
  );
}

// ------------------------------------------
// Main counter component
// ------------------------------------------

export default function RollingNumberCounter({
  value = 0,
  from = 0,

  // Formatting
  locale = "en-US",
  decimals = 0,
  useGrouping = true,
  prefix = "",
  suffix = "",

  // Animation
  duration = 1.6,
  delay = 0,
  digitStagger = 0.055,
  animationType = "tween",

  stiffness = 115,
  damping = 19,
  mass = 0.8,

  // Visibility
  startOnView = true,
  once = true,
  inViewAmount = 0.25,

  // Appearance
  label,
  description,
  ariaLabel,
  announce = false,

  className = "",
  numberClassName = "",
  digitClassName = "",
  labelClassName = "",
  descriptionClassName = "",
}) {
  const containerRef = useRef(null);
  const previousValueRef = useRef(Number(from) || 0);

  const safeValue = Number.isFinite(Number(value))
    ? Number(value)
    : 0;

  const safeFrom = Number.isFinite(Number(from))
    ? Number(from)
    : 0;

  const safeDecimals = clamp(
    Math.floor(Number(decimals) || 0),
    0,
    20
  );

  const prefersReducedMotion = useReducedMotion();

  // ------------------------------------------
  // Viewport activation
  // ------------------------------------------

  const isInView = useInView(containerRef, {
    once,
    amount: inViewAmount,
  });

  const started = !startOnView || isInView;

  // ------------------------------------------
  // Direction detection
  // ------------------------------------------

  const direction =
    safeValue < previousValueRef.current ? -1 : 1;

  // Remember the latest target after activation.
  useEffect(() => {
    if (started) {
      previousValueRef.current = safeValue;
    }
  }, [safeValue, started]);

  // ------------------------------------------
  // Number formatting
  // ------------------------------------------

  const formatter = useMemo(
    () =>
      new Intl.NumberFormat(locale, {
        useGrouping,
        minimumFractionDigits: safeDecimals,
        maximumFractionDigits: safeDecimals,
      }),
    [locale, useGrouping, safeDecimals]
  );

  const localeDigits = useMemo(
    () => getLocaleDigits(locale),
    [locale]
  );

  const digitMap = useMemo(
    () => getDigitMap(localeDigits),
    [localeDigits]
  );

  const tokens = useMemo(
    () =>
      createNumberTokens({
        value: safeValue,
        from: safeFrom,
        formatter,
        digitMap,
        localeDigits,
      }),
    [
      safeValue,
      safeFrom,
      formatter,
      digitMap,
      localeDigits,
    ]
  );

  const formattedValue = formatter.format(safeValue);

  const accessibleValue =
    ariaLabel ||
    `${prefix}${formattedValue}${suffix}`;

  // ------------------------------------------
  // Render
  // ------------------------------------------

  return (
    <div
      ref={containerRef}
      className={`flex flex-col ${className}`}
    >
      {/* Animated number */}

      <div
        aria-hidden="true"
        className={`
          inline-flex items-baseline
          whitespace-nowrap
          font-semibold
          tabular-nums
          ${numberClassName}
        `}
      >
        {prefix && (
          <span className="shrink-0">
            {prefix}
          </span>
        )}

        <span className="inline-flex items-baseline">
          {tokens.map((token) => {
            if (token.type === "literal") {
              return (
                <span
                  key={token.key}
                  className="shrink-0"
                >
                  {token.value}
                </span>
              );
            }

            return (
              <RollingDigit
                key={token.key}
                digit={token.digit}
                initialDigit={token.initialDigit}
                localeDigits={localeDigits}
                direction={direction}
                started={started}
                duration={duration}
                delay={
                  delay +
                  token.staggerIndex * digitStagger
                }
                animationType={animationType}
                stiffness={stiffness}
                damping={damping}
                mass={mass}
                digitClassName={digitClassName}
              />
            );
          })}
        </span>

        {suffix && (
          <span className="shrink-0">
            {suffix}
          </span>
        )}
      </div>

      {/* Accessible number representation */}

      <span
        className="sr-only"
        role={announce ? "status" : undefined}
        aria-live={announce ? "polite" : "off"}
      >
        {label ? `${label}: ` : ""}
        {accessibleValue}
      </span>

      {/* Label */}

      {label && (
        <span
          className={`
            mt-3 text-sm font-medium
            text-white/70
            ${labelClassName}
          `}
        >
          {label}
        </span>
      )}

      {/* Description */}

      {description && (
        <span
          className={`
            mt-2 max-w-xs
            text-xs leading-6 text-white/40
            ${descriptionClassName}
          `}
        >
          {description}
        </span>
      )}
    </div>
  );
}
