const contactLinkClass =
  "group flex items-center gap-4 md:gap-5 py-5 md:py-6 border-b border-current/25 no-underline text-inherit transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current";

type ContactLinksProps = {
  email: string;
  phone: string;
  phoneDisplay: string;
  whatsapp: string;
};

export function ContactLinks({
  email,
  phone,
  phoneDisplay,
  whatsapp,
}: ContactLinksProps) {
  const items = [
    {
      key: "email",
      label: "ایمیل",
      value: email,
      href: `mailto:${email}`,
      icon: <MailIcon />,
    },
    {
      key: "phone",
      label: "تلفن",
      value: phoneDisplay,
      href: `tel:+98${phone.replace(/^0/, "")}`,
      icon: <PhoneIcon />,
      dir: "ltr" as const,
    },
    {
      key: "whatsapp",
      label: "واتساپ",
      value: "گفت‌وگو در واتساپ",
      href: `https://wa.me/${whatsapp}`,
      icon: <WhatsAppIcon />,
      external: true,
    },
  ];

  return (
    <nav className="mt-10 md:mt-14 max-w-xl" aria-label="راه‌های تماس">
      {items.map((item) => (
        <a
          key={item.key}
          href={item.href}
          className={contactLinkClass}
          {...(item.external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          <span className="size-11 md:size-12 shrink-0 grid place-items-center border border-current/40">
            {item.icon}
          </span>
          <span className="flex flex-col gap-1 min-w-0 text-right">
            <span className="text-sm md:text-base font-bold opacity-70">
              {item.label}
            </span>
            <span
              className="text-lg md:text-2xl font-extrabold tracking-wide break-all"
              dir={item.dir}
              style={item.dir === "ltr" ? { textAlign: "left" } : undefined}
            >
              {item.value}
            </span>
          </span>
        </a>
      ))}
    </nav>
  );
}

function MailIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 6h16v12H4V6Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="m4 7 8 6 8-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M7.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 5 5l1.5-2 4 1.5v3A2 2 0 0 1 18.5 18.5 14.5 14.5 0 0 1 3.5 3.5 2 2 0 0 1 5.5 1.5h2Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.84c0 1.99.58 3.84 1.59 5.42L2 22l4.9-1.68a9.86 9.86 0 0 0 5.14 1.44h.01c5.46 0 9.89-4.4 9.89-9.84C21.94 6.4 17.5 2 12.04 2Zm5.76 13.99c-.24.68-1.4 1.24-1.93 1.32-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.6-2.9-1.26-4.79-4.2-4.94-4.39-.14-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.79-.37h.58c.19 0 .44-.07.69.53.26.62.87 2.13.95 2.28.08.16.13.34.02.54-.1.2-.16.33-.31.5-.16.18-.33.39-.47.53-.16.15-.32.32-.14.62.19.3.83 1.37 1.78 2.22 1.23 1.1 2.26 1.44 2.58 1.6.32.16.5.13.69-.08.19-.2.8-.93 1.01-1.25.22-.32.43-.27.72-.16.3.1 1.88.89 2.2 1.05.32.16.53.24.61.38.08.13.08.77-.16 1.45Z" />
    </svg>
  );
}
