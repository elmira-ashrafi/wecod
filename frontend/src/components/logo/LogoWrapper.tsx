import { useEffect } from "react";
import { useMotionValue, useMotionValueEvent, motion } from "motion/react";
import { usePosition } from "../../hooks/usePosition";
import { Link } from "../LinkWrapper";
import { cn } from "../../lib/utils";
import { useSection } from "../../context/sectionContext";

export function LogoWrapper({
  index,
  children,
  onChange,
}: {
  index: number;
  children: React.ReactNode;
  onChange?: (value: boolean) => void;
}) {
  const hover = useMotionValue(0);
  const { hoverEpoch } = useSection();

  useMotionValueEvent(hover, "change", (curr) => {
    onChange && onChange(!!curr);
  });

  useEffect(() => {
    hover.set(0);
    onChange?.(false);
  }, [hoverEpoch, hover, onChange]);

  return (
    <RawLogoWrapper index={index}>
      <Link
        onHoverStart={() => {
          hover.set(1);
        }}
        onHoverEnd={() => {
          hover.set(0);
        }}
        className={cn(
          "gap-8 bg-[#3dd3ee] text-[#055463] fill-[#055463]",
        )}
        title="برندینگ"
      >
        {children}
      </Link>
    </RawLogoWrapper>
  );
}

export function RawLogoWrapper({
  index,
  children,
}: {
  index: number;
  children: React.ReactNode;
}) {
  const transform = usePosition(index);

  return (
    <motion.div className="nav-tile nav-tile-3" style={{ transform }}>
      {children}
    </motion.div>
  );
}
