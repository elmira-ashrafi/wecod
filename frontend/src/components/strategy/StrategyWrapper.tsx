import { Link } from "../LinkWrapper"
import { cn } from "../../lib/utils"
import { motion } from "motion/react"
import { usePosition } from "../../hooks/usePosition";

export function StrategyWrapper({ index, children }: { index: number, children: React.ReactNode }) {
  return (
    <RawStrategyWrapper index={index}>
      <Link
        className={cn(
          "gap-8 rounded-tl-lg bg-[#283750] text-[#b4c8e1] fill-[#b4c8e1]",
        )}
        title="استراتژی"
      >
        {children}
      </Link>
    </RawStrategyWrapper>
  )
}

export function RawStrategyWrapper({ index, children }: { index: number, children: React.ReactNode }) {
  const transform = usePosition(index);
  return (
    <motion.div className="nav-tile nav-tile-1" style={{ transform }}>
      {children}
    </motion.div>
  )
}

