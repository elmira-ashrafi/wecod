import { motion } from "motion/react";
import { WeCodLogo } from "../brand/WeCodLogo";

/**
 * Center brand mark — same motion as Dropbox glyph load:
 * scales into corner, stroke draws, then fills.
 */
export default function DropBoxSvg() {
  return (
    <motion.div
      animate={{
        width: "90px",
        height: "90px",
        left: "45px",
        bottom: "45px",
      }}
      transition={{
        default: { duration: 1.5, ease: [0.5, 0, 0.05, 1], delay: 1 },
        left: { duration: 1.25, ease: [0.5, 0, 0.3, 1], delay: 1.25 },
        bottom: { duration: 1.25, ease: [0.5, 0, 0.3, 1], delay: 1.25 },
      }}
      className="size-full absolute left-1/2 bottom-1/2 -translate-x-1/2 translate-y-1/2"
    >
      <WeCodLogo animated className="size-full p-[14%]" />
    </motion.div>
  );
}
