import { useScroll, motion, useMotionValueEvent, useMotionValue, useTransform } from "motion/react"
import { useState } from "react";
import ScrollChevron from "./ScrollChevron";
import { DropBoxText } from "./DropBoxText.tsx";
import DropBoxSvg from "./DropBoxSvg.tsx";
import { useLoading } from "../../context/loadingContext.tsx";
import { useSection } from "../../context/sectionContext";

const initialWidth = "calc(-2px + min(800px, -64px + min(100vw, 100vh)))";
const middleWidth = "calc(-2px + min(502px, -64px + min(100vw, 100vh)))";
const endWidth = "calc(-2px + min(92px, -64px + min(100vw, 100vh)))";

export function DropBox() {
  const { scrollY, scrollYProgress } = useScroll();
  const [scrollDirection, setScrollDirection] = useState<string>("up");
  const [pastHalf, setPastHalf] = useState(false);
  const manualScroll = useMotionValue(0);
  const { loading } = useLoading();
  const { active } = useSection();

  useMotionValueEvent(scrollY, "change", (curr) => {
    const diff = curr - scrollY.getPrevious()!;
    if (diff > 0) setScrollDirection("down");
    if (diff < 0 && curr <= 100) setScrollDirection("up");
  });

  useMotionValueEvent(scrollYProgress, "change", (curr) => {
    if (loading) return;
    manualScroll.set(curr);
    setPastHalf(curr >= 0.58);
  });

  const width = useTransform(manualScroll, [0.58, 1], [middleWidth, endWidth]);

  const variants = {
    initial: {
      width: initialWidth,
      height: initialWidth,
      '--dropbox-color': "#f39200",
      '--dropbox-bg': "#ffffff",
    },
    middle: {
      width: middleWidth,
      height: middleWidth,
      '--dropbox-color': "#ffffff",
      '--dropbox-bg': "#f39200",
    }
  };

  return (
    <div
      className="flex justify-center items-center pointer-events-none fixed z-[101] size-(--dropbox-btn-size) left-(--dropbox-left) bottom-(--dropbox-bottom) transform-(--dropbox-transform)"
    >
      <motion.div
        initial={variants.initial}
        variants={{
          up: variants.initial,
          down: variants.middle
        }}
        animate={active ? "down" : pastHalf ? "down" : scrollDirection}
        style={{
          width: pastHalf && !active ? width : undefined,
          height: pastHalf && !active ? width : undefined,
          opacity: active ? 0 : 1,
        }}
        transition={{ duration: 0.6, ease: [0.5, 0, 0.2, 1] }}
        className="relative border border-transparent text-(--dropbox-color) flex-none bg-(--dropbox-bg)"
      >
        <div
          style={{ width: "min(500px, min(100vw, 100vh) - 64px)" }}
          className="pointer-events-none p-5.5 h-full max-w-[500px] flex justify-between items-start intro-copy"
        >
          <DropBoxText scrollDirection={scrollDirection} />
          <ScrollChevron />
          <DropBoxSvg />
        </div>
      </motion.div>
    </div>
  )
}
