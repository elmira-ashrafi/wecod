import { useEffect } from "react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { createPortal } from "react-dom";
import { useSection } from "../context/sectionContext";
import { sections } from "../data/sections";
import { TILE_TITLE_STYLE } from "./LinkWrapper";
import { ContactLinks } from "./ContactLinks";

const spring = { type: "spring" as const, stiffness: 320, damping: 32, mass: 0.85 };

const OPEN_TITLE_PAD_DESKTOP = 23;
const OPEN_TITLE_PAD_MOBILE = 17;

function getOpenTitlePad() {
  if (typeof window === "undefined") return OPEN_TITLE_PAD_DESKTOP;
  return window.matchMedia("(max-width: 991px)").matches
    ? OPEN_TITLE_PAD_MOBILE
    : OPEN_TITLE_PAD_DESKTOP;
}

/**
 * Title is a fixed Motion layer that exits to the exact measured tile title
 * (top/left/fontSize/color) — works even when tiles live under CSS transforms.
 * @see https://motion.dev/docs/react-animation
 */
export function SectionWindow() {
  const { active, origin, titleOrigin, close, notifyClosed } = useSection();
  const section = active ? sections[active] : null;

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") close();
    }

    if (section) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [section, close]);

  const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
  const vh = typeof window !== "undefined" ? window.innerHeight : 800;
  const from = origin ?? {
    top: vh * 0.2,
    left: vw * 0.2,
    width: vw * 0.6,
    height: vh * 0.5,
  };

  const openTitlePad = getOpenTitlePad();
  const titleFrom = titleOrigin ?? {
    top: from.top + openTitlePad,
    left: from.left + openTitlePad,
    width: 120,
    height: 28,
    fontSize: "16px",
    color: section?.accent ?? "#fff",
  };

  // Keep FLIP on `left` only (mixing left/right breaks exit). RTL open = top-right.
  const titleOpenLeft = Math.max(
    openTitlePad,
    vw - openTitlePad - titleFrom.width,
  );

  if (typeof document === "undefined") return null;

  return createPortal(
    <MotionConfig transition={spring}>
      <AnimatePresence mode="sync" onExitComplete={notifyClosed}>
        {section && (
          <motion.div key={section.id} className="fixed inset-0 z-[300]">
            <motion.button
              type="button"
              aria-label="بستن بخش"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 bg-black/45 border-0 cursor-pointer"
              onClick={close}
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby={`section-${section.id}-title`}
              initial={{
                top: from.top,
                left: from.left,
                width: from.width,
                height: from.height,
              }}
              animate={{
                top: 0,
                left: 0,
                width: vw,
                height: "100dvh",
              }}
              exit={{
                top: from.top,
                left: from.left,
                width: from.width,
                height: from.height,
              }}
              transition={spring}
              className="fixed overflow-hidden flex flex-col z-10"
              style={{
                backgroundColor: section.background,
                color: section.accent,
              }}
            >
              <div
                className="sticky top-0 z-10 flex items-start justify-between gap-4"
                style={{ padding: openTitlePad }}
              >
                <div
                  style={{
                    ...TILE_TITLE_STYLE,
                    fontSize: titleFrom.fontSize,
                    visibility: "hidden",
                  }}
                  className="tile-title font-extrabold leading-[1.15]"
                  aria-hidden
                >
                  {section.title}
                </div>
                <motion.button
                  type="button"
                  aria-label="بستن"
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.08 }}
                  onClick={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    close();
                  }}
                  className="shrink-0 size-12 md:size-14 bg-[#f39200] text-white grid place-items-center cursor-pointer border-0 relative z-20"
                >
                  <CloseIcon />
                </motion.button>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.12, duration: 0.3, ease: [0.5, 0, 0.2, 1] }}
                className="section-copy flex-1 overflow-y-auto px-5 pb-16 md:px-10 md:pb-24 max-w-4xl mr-0 ml-auto"
              >
                <p className="headline mt-6 md:mt-10 text-3xl md:text-4xl opacity-95">
                  {section.headline}
                </p>
                <p className="body-text mt-6 md:mt-8 text-lg md:text-xl opacity-90 max-w-2xl">
                  {section.body}
                </p>
                {section.contact ? (
                  <ContactLinks {...section.contact} />
                ) : (
                  <ul className="mt-10 md:mt-14 space-y-4">
                    {section.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-4 items-start text-lg md:text-xl font-bold"
                      >
                        <span
                          className="mt-2.5 size-2.5 shrink-0"
                          style={{ backgroundColor: "currentColor" }}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            </motion.div>

            <motion.h1
              id={`section-${section.id}-title`}
              initial={{
                top: titleFrom.top,
                left: titleFrom.left,
                fontSize: titleFrom.fontSize,
                color: titleFrom.color,
              }}
              animate={{
                top: openTitlePad,
                left: titleOpenLeft,
                fontSize: titleFrom.fontSize,
                color: section.accent,
              }}
              exit={{
                top: titleFrom.top,
                left: titleFrom.left,
                fontSize: titleFrom.fontSize,
                color: titleFrom.color,
              }}
              transition={spring}
              className="fixed z-20 m-0 p-0 tile-title font-extrabold leading-[1.15] pointer-events-none origin-top-left whitespace-nowrap"
              style={{ width: "max-content" }}
            >
              {section.title}
            </motion.h1>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>,
    document.body,
  );
}

function CloseIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}
