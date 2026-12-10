const TONES = {
  dark: {
    fill: "var(--paper)",
    text: "var(--paper)",
    hoverText: "var(--ink)",
    border: "var(--paper)",
    iconBg: "var(--ink)",
  },
  light: {
    fill: "var(--ink)",
    text: "var(--ink)",
    hoverText: "var(--paper)",
    border: "var(--ink)",
    iconBg: "var(--paper)",
  },
};

const FormButton = ({
  as = "a",
  href = "#",
  type = "button",
  onClick,
  icon,
  tone = "dark",
  children,
  className = "",
}) => {
  const c = TONES[tone] ?? TONES.dark;
  const Tag = as === "button" ? "button" : "a";
  const tagProps = as === "button" ? { type, onClick } : { href, onClick };

  return (
    <Tag
      {...tagProps}
      style={{ color: c.text, borderColor: c.border, "--fb-hover-text": c.hoverText }}
      className={`group font-brand relative isolate inline-flex h-[48px] shrink-0 items-center gap-[8px] overflow-hidden rounded-full border bg-transparent pr-[16px] pl-[4px] text-[16px] leading-none whitespace-nowrap transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current motion-reduce:transition-none md:h-[54px] md:gap-[10px] md:pr-[18px] md:text-[20px] ${className}`}
    >
      {/* fluid fill */}
      <span
        aria-hidden="true"
        style={{ backgroundColor: c.fill }}
        className="pointer-events-none absolute inset-0 z-0 origin-bottom scale-y-0 rounded-[inherit] transition-transform duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100 motion-reduce:transition-none"
      />

      {/* icon circle */}
      {icon && (
        <span
          style={{ backgroundColor: c.iconBg, borderColor: c.border }}
          className="relative z-10 flex size-[34px] shrink-0 items-center justify-center rounded-full border transition-transform duration-500 ease-out group-hover:scale-[0.96] md:size-[36px]"
        >
          {icon}
        </span>
      )}

      {/* label */}
      <span className="relative z-10 tracking-[-0.01em] transition-colors duration-500 ease-out group-hover:[color:var(--fb-hover-text)] motion-reduce:transition-none">
        {children}
      </span>
    </Tag>
  );
};

export default FormButton;
