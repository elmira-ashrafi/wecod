import {
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import { useLoading } from "../context/loadingContext";
import { useEffect } from "react";
import { getInitialOffsets, getYeetExtent } from "../lib/getOffset";

export function usePosition(index: number) {
  const { scrollYProgress } = useScroll();
  const manualScroll = useMotionValue(0);
  const extent = useMotionValue(getYeetExtent());
  const { loading } = useLoading();

  useMotionValueEvent(scrollYProgress, "change", (curr) => {
    if (loading) return;
    manualScroll.set(curr);
  });

  useEffect(() => {
    function handleResize() {
      extent.set(getYeetExtent());
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [extent]);

  const initial = getInitialOffsets(index, extent.get());
  const initialX = useMotionValue(initial.x);
  const initialY = useMotionValue(initial.y);

  useMotionValueEvent(extent, "change", (curr) => {
    const { x, y } = getInitialOffsets(index, curr);
    initialX.set(x);
    initialY.set(y);
  });

  const scaleValue = useTransform(manualScroll, [0, 1], [2, 1]);
  const translateXValue = useTransform(
    [manualScroll, initialX],
    ([scroll, x]) => (1 - Number(scroll)) * Number(x),
  );
  const translateYValue = useTransform(
    [manualScroll, initialY],
    ([scroll, y]) => (1 - Number(scroll)) * Number(y),
  );

  const transform = useMotionTemplate`scale(${scaleValue}) translate(${translateXValue}px, ${translateYValue}px)`;
  const initialTransform = useMotionTemplate`scale(2) translate(${initialX}px, ${initialY}px)`;

  return loading ? initialTransform : transform;
}
