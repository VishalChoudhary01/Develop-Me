"use client";

/**
 * A normal-flow section. `background` is metadata for the shared controller;
 * it is intentionally NOT applied as a CSS background to this element.
 */
export default function ScrollBackgroundSection({
  id,
  background,
  as: Element = "section",
  className = "",
  contentClassName = "",
  children,
  ...props
}) {
  if (!background) {
    throw new Error("ScrollBackgroundSection requires a `background` color prop.");
  }

  return (
    <Element
      {...props}
      id={id}
      data-scroll-background-section=""
      data-background={background}
      className={`relative w-full ${className}`}
    >
      <div className={contentClassName}>{children}</div>
    </Element>
  );
}
