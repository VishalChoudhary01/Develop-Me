import { useState } from "react";
import Mark from "../common/Mark";
import SectionTitle from "../common/SectionTitle";
import FluidButton from "../common/FluidButton";
import FormButton from "../common/FormButton";
import Container from "../common/Container";
import send from "../../../public/icons/send.svg";
import email from "../../../public/icons/email.svg";

const CONTACT_EMAIL = "hello@example.com"; // TODO: put your real address here

const SendIcon = () => <img src={send} alt="Send" />;

const MailIcon = () => <img src={email} alt="Email" />;

const PhoneIcon = () => (
  <img src="/icons/telephone.svg" alt="" draggable={false} className="w-[18px] md:w-[22px]" />
);

/* ---------- underline form field ---------- */
const Field = ({ id, label, active, onActivate, multiline = false }) => {
  const Tag = multiline ? "textarea" : "input";
  const grow = multiline
    ? (e) => {
        e.currentTarget.style.height = "auto";
        e.currentTarget.style.height = `${e.currentTarget.scrollHeight}px`;
      }
    : undefined;

  return (
    <div
      className={`border-b pb-[15px] transition-colors duration-300 ${
        active ? "border-field-active" : "border-white/25"
      }`}
    >
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <Tag
        id={id}
        name={id}
        placeholder={label}
        onFocus={onActivate}
        onInput={grow}
        {...(multiline ? { rows: 1 } : { type: id === "email" ? "email" : "text" })}
        className={`font-sporting text-paper block min-h-[34px] w-full resize-none overflow-hidden bg-transparent text-[16px] leading-[34px] transition-colors duration-300 outline-none md:text-[18px] ${
          active ? "placeholder:text-paper" : "placeholder:text-muted-form"
        }`}
      />
    </div>
  );
};

const socials = [
  { label: "Facebook", src: "/icons/white-fb.svg" },
  { label: "Instagram", src: "/icons/white-instagram.svg" },
  { label: "Twitter", src: "/icons/white-twitter.svg" },
];

const ContactSection = () => {
  // the Figma card shows the first field "active" (white text, lime line); it follows focus after that
  const [active, setActive] = useState("name");

  const onSubmit = (e) => {
    e.preventDefault();
    // TODO: send the form (fetch / server action / formspree ...)
  };

  return (
    <section
      id="contact"
      className="bg-paper relative w-full overflow-hidden bg-[url('/images/background/contact-bg-gradient.svg')] bg-cover bg-bottom bg-no-repeat pt-10 pb-14 md:pt-[52px] md:pb-20 xl:pb-[114px]"
    >
      <Container className="max-w-frame! xl:px-header-inset grid gap-10 px-5 sm:px-8 md:gap-12 xl:grid-cols-[1fr_auto] xl:items-start xl:gap-[40px]">
        {/* ============ left column ============ */}
        <div className="min-w-0">
          <SectionTitle title="Contact" tone="dark" />

          <h2 className="font-sporting text-ink text-[length:var(--text-section-heading-mobile)] leading-[var(--text-section-heading-mobile--line-height)] md:text-[length:var(--text-section-heading-tablet)] md:leading-[var(--text-section-heading-tablet--line-height)] xl:text-[4.6vw] min-[1440px]:text-contact-display mt-6 font-bold tracking-[-0.03em] xl:leading-[1.449] xl:mt-[39px]">
            <span className="block">Interested in</span>
            <span className="block">
              <span className="relative -top-[0.04em] -mr-[0.2em] -ml-[0.15em] inline-flex align-top">
                <Mark delay={0.5}>work</Mark>
              </span>{" "}
              together?
            </span>
          </h2>

          <p className="font-brand text-ink text-body-mobile md:text-body-tablet xl:text-[16px] xl:leading-[28px] min-[1440px]:text-body min-[1440px]:leading-[33px] mt-4 max-w-[771px] xl:mt-[16px]">
            We start every new client interaction with an in-depth discovery
            <br className="hidden lg:block" /> call where we get to know each other
          </p>

          <div className="mt-8 xl:mt-[38px]">
            <FluidButton href="#schedule" size="hero" tone="light" icon={<PhoneIcon />}>
              Schedule a Call
            </FluidButton>
          </div>
        </div>

        {/* ============ right column: dark form card ============ */}
        <form
          onSubmit={onSubmit}
          className="bg-ink md:rounded-large-container md:px-contact-inset w-full rounded-[28px] px-6 pt-7 pb-8 md:pt-[41px] md:pb-[43px] xl:w-[clamp(440px,36.8vw,530px)]"
        >
          <div className="flex flex-col gap-[28px] md:gap-[36px]">
            <Field
              id="name"
              label="Enter your name"
              active={active === "name"}
              onActivate={() => setActive("name")}
            />
            <Field
              id="email"
              label="Your email address"
              active={active === "email"}
              onActivate={() => setActive("email")}
            />
            <Field
              id="project"
              label="Describe your project"
              active={active === "project"}
              onActivate={() => setActive("project")}
              multiline
            />
          </div>

          {/* Send  or  Contact me */}
          <div className="mt-8 flex flex-wrap items-center gap-y-3 md:mt-[46px]">
            <FormButton as="button" type="submit" icon={<SendIcon />} className="md:min-w-[127px]">
              Send
            </FormButton>

            <span className="font-brand mx-[10px] text-[16px] text-white/70 md:mx-[14px] md:text-[20px]">
              or
            </span>

            <FormButton
              href={`mailto:${CONTACT_EMAIL}`}
              icon={<MailIcon />}
              className="md:min-w-[184px]"
            >
              Contact me
            </FormButton>
          </div>

          {/* social row */}
          <div className="mt-10 flex items-center md:mt-[72px]">
            <span className="font-brand text-muted-form text-[15px] md:text-[18px]">
              @williamrey
            </span>
            <span aria-hidden="true" className="bg-paper mx-4 h-px w-8 md:mx-[24px] md:w-[44px]" />
            <ul className="flex items-center gap-4 md:gap-5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href="#"
                    aria-label={s.label}
                    className="block transition-opacity hover:opacity-70"
                  >
                    <img
                      src={s.src}
                      alt=""
                      draggable={false}
                      className="size-[24px] md:size-[27px]"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </form>
      </Container>
    </section>
  );
};

export default ContactSection;
