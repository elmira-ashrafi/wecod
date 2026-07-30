import { motion } from "motion/react";
import { cn } from "../../lib/utils";

/** WeCod “WE” mark paths from public/concept/WE CODE-02.svg */
export const WE_CODE_PATHS = [
  "M349.65 271.2 L340.1 291.51 L304.23 235.53 L197.38 468.48 L38.6 133.31 L143.36 133.31 L203.87 254.47 L263.27 133.31 L284.43 133.31 L204.03 297.31 L131.61 152.31 L68.63 152.31 L197.1 423.52 L301.46 195.99 Z",
  "M556.67 133.31 L401.14 468.48 L380.2 468.48 L526.91 152.31 L464.75 152.31 L339.95 417.72 L294.49 343.56 L304.17 322.99 L337.74 377.76 L452.68 133.31 Z",
] as const;

export const WE_CODE_VIEWBOX = "0 0 595.28 601.78";

type WeCodLogoProps = {
  /** Draw-stroke then fill — matches Dropbox load animation */
  animated?: boolean;
  className?: string;
};

/**
 * WeCod logo mark. Uses `currentColor` so it always follows the
 * surrounding text/fill color (white card → brand orange, brand
 * panel → white, Identity tile → cyan accent / white on hover).
 */
export function WeCodLogo({ animated = false, className }: WeCodLogoProps) {
  if (!animated) {
    return (
      <svg
        viewBox={WE_CODE_VIEWBOX}
        className={cn("fill-current", className)}
        aria-hidden
      >
        {WE_CODE_PATHS.map((d) => (
          <path key={d.slice(0, 24)} d={d} />
        ))}
      </svg>
    );
  }

  return (
    <motion.svg
      viewBox={WE_CODE_VIEWBOX}
      className={cn(
        "stroke-current fill-current [fill-opacity:0]",
        className,
      )}
      initial={{ fillOpacity: 0, strokeOpacity: 1 }}
      animate={{ fillOpacity: 1, strokeOpacity: 0 }}
      transition={{
        fillOpacity: { duration: 0.75, ease: "easeInOut", delay: 1.25 },
        strokeOpacity: { duration: 0.5, ease: "easeInOut", delay: 1.5 },
      }}
      aria-hidden
    >
      {WE_CODE_PATHS.map((d, index) => (
        <motion.path
          key={d.slice(0, 24)}
          d={d}
          strokeWidth={14}
          strokeLinejoin="round"
          strokeLinecap="round"
          fill="currentColor"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{
            duration: 2.5,
            ease: [0.4, 0, 0.3, 1],
            delay: 0.5 + index * 0.2,
          }}
        />
      ))}
    </motion.svg>
  );
}
