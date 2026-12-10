const SIZE_VARIANTS = {
  hero: {
    button:
      "h-[78px] w-[247px] gap-[13px] text-[18px] leading-[18px] tracking-[-0.04em]  rounded-pill-button pr-[21px] text-button md:h-[78px]",
    icon: "size-[44px] md:size-[54px]",
  },
  compact: {
    button: "h-[44px] w-[120px] gap-[10px] rounded-full pr-[14px] text-link xl:h-[48px]",
    icon: "size-[40px] md:size-[50px]",
  },
};

const TONES = {
  light: {
    fillColor: "var(--ink)",
    textColor: "var(--ink)",
    hoverTextColor: "var(--paper)",
    borderColor: "var(--ink)",
    iconBackgroundColor: "var(--paper)",
  },
  dark: {
    fillColor: "var(--paper)",
    textColor: "var(--paper)",
    hoverTextColor: "var(--ink)",
    borderColor: "var(--paper)",
    iconBackgroundColor: "var(--ink)",
  },
};

const FluidButton = ({
  as = "a",
  href = "#contact",
  type = "button",
  onClick,
  children,
  icon,
  size = "hero",
  tone = "light",

  // Colour overrides (optional — default comes from `tone`)
  fillColor,
  textColor,
  hoverTextColor,
  borderColor,

  // Icon configuration
  iconBackgroundColor,
  iconBorderColor,
  iconClassName = "",
  iconWrapperClassName = "",

  className = "",
}) => {
  const variant = SIZE_VARIANTS[size] ?? SIZE_VARIANTS.hero;
  const preset = TONES[tone] ?? TONES.light;

  const colors = {
    fillColor: fillColor ?? preset.fillColor,
    textColor: textColor ?? preset.textColor,
    hoverTextColor: hoverTextColor ?? preset.hoverTextColor,
    borderColor: borderColor ?? preset.borderColor,
    iconBackgroundColor: iconBackgroundColor ?? preset.iconBackgroundColor,
  };
  const iconBorder = iconBorderColor ?? colors.borderColor;

  const Tag = as === "button" ? "button" : "a";
  const tagProps = as === "button" ? { type, onClick } : { href, onClick };

  return (
    <Tag
      {...tagProps}
      style={{
        backgroundColor: "transparent",
        color: colors.textColor,
        borderColor: colors.borderColor,
        "--fluid-hover-text": colors.hoverTextColor,
      }}
      className={`group font-brand relative isolate inline-flex shrink-0 items-center overflow-hidden border pl-px whitespace-nowrap transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current motion-reduce:transition-none ${variant.button} ${className}`}
    >
      {/* Fluid background fill */}
      <span
        aria-hidden="true"
        style={{ backgroundColor: colors.fillColor }}
        className="pointer-events-none absolute inset-0 z-0 origin-bottom scale-y-0 rounded-[inherit] transition-transform duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100 motion-reduce:transition-none"
      />

      {/* Optional Icon */}
      {icon && (
        <span
          style={{
            backgroundColor: colors.iconBackgroundColor,
            borderColor: iconBorder,
          }}
          className={`relative z-10 flex shrink-0 items-center justify-center rounded-full border transition-transform duration-500 ease-out group-hover:scale-[0.96] ${variant.icon} ${iconWrapperClassName}`}
        >
          {icon}
        </span>
      )}

      {/* Label */}
      <span className="font-sporting relative z-10 transition-colors duration-500 ease-out group-hover:[color:var(--fluid-hover-text)] motion-reduce:transition-none">
        {children}
      </span>
    </Tag>
  );
};

export default FluidButton;
