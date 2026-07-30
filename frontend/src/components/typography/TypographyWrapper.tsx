import { Link } from "../LinkWrapper"
import { cn } from "../../lib/utils"
import { motion } from "motion/react"
import { usePosition } from "../../hooks/usePosition";

export function TypographyWrapper({ index, children }: { index: number, children: React.ReactNode }) {
  return (
    <RawTypographyWrapper index={index}>
      <Link
        className={cn(
          "rounded-tr-lg gap-8 bg-[#fa551e] text-[#4e0119] fill-[#4e0119]",
        )}
        title="استک"
      >
        {children}
      </Link>
    </RawTypographyWrapper>
  )
}

export function RawTypographyWrapper({ index, children }: { index: number, children: React.ReactNode }) {
  const transform = usePosition(index);
  return (
    <motion.div className="nav-tile nav-tile-4" style={{ transform }}>
      {children}
    </motion.div>
  )
}

