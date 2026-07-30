import { Link } from "../LinkWrapper"
import { cn } from "../../lib/utils"
import { motion } from "motion/react"
import { usePosition } from "../../hooks/usePosition";

export function VoiceToneWrapper({ index, children }: { index: number, children: React.ReactNode }) {
  return (
    <RawVoiceToneWrapper index={index}>
      <Link
        className={cn(
          "gap-8 bg-[#fad24b] text-[#684505] fill-[#684505]",
        )}
        title="مارکتینگ"
      >
        {children}
      </Link>
    </RawVoiceToneWrapper>
  )
}

export function RawVoiceToneWrapper({ index, children }: { index: number, children: React.ReactNode }) {
  const transform = usePosition(index);
  return (
    <motion.div className="nav-tile nav-tile-2" style={{ transform }}>
      {children}
    </motion.div>
  )
}
