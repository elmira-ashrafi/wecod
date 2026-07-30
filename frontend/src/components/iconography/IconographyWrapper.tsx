import { motion } from "motion/react"
import { usePosition } from "../../hooks/usePosition";
import { Link } from "../LinkWrapper";
import { cn } from "../../lib/utils";

export function IconographyWrapper({ index, children }: { index: number, children: React.ReactNode }) {
  return (
    <RawIconographyWrapper index={index}>
      <Link
        className={cn(
          "rounded-bl-lg gap-8 bg-[#b4dc19] text-[#175641] fill-[#175641]",
        )}
        title="امنیت"
      >
        {children}
      </Link>
    </RawIconographyWrapper>
  )
}

export function RawIconographyWrapper({ index, children }: { index: number, children: React.ReactNode }) {
  const transform = usePosition(index);
  return (
    <motion.div className="nav-tile nav-tile-5" style={{ transform }}>
      {children}
    </motion.div>
  )
}
