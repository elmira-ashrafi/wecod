import { Link } from "../LinkWrapper"
import { cn } from "../../lib/utils"
import { motion } from "motion/react"
import { usePosition } from "../../hooks/usePosition";

export function MotionWrapper({ index, children }: { index: number, children: React.ReactNode }) {
  return (
    <RawMotionWrapper index={index}>
      <Link
        className={cn(
          "gap-4 rounded-br-lg bg-[#c8aff0] text-[#682760] fill-[#682760]",
        )}
        title="لانچ"
      >
        {children}
      </Link>
    </RawMotionWrapper>
  )
}

export function RawMotionWrapper({ index, children }: { index: number, children: React.ReactNode }) {
  const transform = usePosition(index);
  return (
    <motion.div className="nav-tile nav-tile-8" style={{ transform }}>
      {children}
    </motion.div>
  )
}
