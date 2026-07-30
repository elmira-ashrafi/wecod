import { motion } from "motion/react"
import { usePosition } from "../../hooks/usePosition";
import { Link } from "../LinkWrapper";
import { cn } from "../../lib/utils";

export function ColorWrapper({ index, children }: { index: number, children: React.ReactNode }) {
  return (
    <RawColorWrapper index={index}>
      <Link
        className={cn(
          "gap-8 bg-[#ff8c19] text-[#6d2e09] fill-[#6d2e09]",
        )}
        title="استاندارد"
      >
        {children}
      </Link>
    </RawColorWrapper>
  )
}

export function RawColorWrapper({ index, children }: { index: number, children: React.ReactNode }) {
  const transform = usePosition(index);
  return (
    <motion.div className="nav-tile nav-tile-6" style={{ transform }}>
      {children}
    </motion.div>
  )
}
