import { motion, useMotionValueEvent, useScroll } from "motion/react"
import { useLoading } from "../../context/loadingContext";
import { useState } from "react";

/** Keep intro copy on screen longer so the second line gets more scroll time */
const INTRO_TEXT_HIDE_AT = 0.58;

export function DropBoxText({ scrollDirection }: { scrollDirection: string }) {
  const { scrollYProgress } = useScroll();
  const [hideText, setHideText] = useState(false);
  const { loading } = useLoading();

  useMotionValueEvent(scrollYProgress, "change", (curr) => {
    if (loading) return;
    setHideText(curr > INTRO_TEXT_HIDE_AT);
  });

  const textVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  };

  return (
    <motion.div
      variants={textVariants}
      initial={textVariants.hidden}
      animate={hideText ? "hidden" : "visible"}
      transition={
        loading ?
          { duration: 1.5, ease: [0.5, 0, 0.05, 1], delay: 1.5 }
          : { duration: 0.45, ease: [0.2, 0.5, 0.5, 1] }
      }
      className="relative flex-1 self-stretch"
    >
      <motion.h3
        initial={textVariants.visible}
        variants={{
          up: textVariants.visible,
          down: textVariants.hidden
        }}
        animate={scrollDirection}
        transition={{ duration: 0.2, ease: [0.2, 0.5, 0.5, 1], delay: 0.1 }}
        className="text-[24px] lg:text-[2rem] absolute inset-[0%_0%_auto] leading-snug font-black intro-copy"
      >
        خوش آمدید به وی‌کد. جایی که ایده خام به محصول قدرتمند، برند متمایز و رشد قابل‌اندازه‌گیری تبدیل می‌شود — با دقت مهندسی، جسارت خلاق و استانداردی که از رقبا جلوتر حرکت می‌کند.
      </motion.h3>
      <motion.h3
        initial={textVariants.hidden}
        variants={{
          up: textVariants.hidden,
          down: textVariants.visible
        }}
        animate={scrollDirection}
        transition={{ duration: 0.2, ease: [0.2, 0.5, 0.5, 1], delay: 0.1 }}
        className="text-[22px] lg:text-3xl absolute inset-[0%_0%_auto] leading-snug font-extrabold intro-copy"
      >
        توسعه نرم‌افزار، بازاریابی دیجیتال و برندینگ — سه موتور یک اکوسیستم برای برندهایی که می‌خواهند دیده شوند، مقیاس بگیرند و بازار را مال خود کنند.
      </motion.h3>
    </motion.div>
  )
}
