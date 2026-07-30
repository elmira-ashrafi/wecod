import { useMotionValue, useMotionValueEvent, useScroll } from "motion/react"
import { useLoading } from "../context/loadingContext";
import { useState } from "react";

export function useAnimationEnd() {
  const [isEnd, setIsEnd] = useState(false);
  const { scrollYProgress } = useScroll();
  const manualScroll = useMotionValue(0);
  const { loading } = useLoading();

  useMotionValueEvent(scrollYProgress, "change", (curr) => {
    if (loading) return;
    manualScroll.set(curr);
    setIsEnd(curr >= 0.85);
  });

  return isEnd
}
