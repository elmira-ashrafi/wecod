import {
  motion,
  HTMLMotionProps,
} from "motion/react";
import { cn } from "../lib/utils";
import { useLoading } from "../context/loadingContext";
import { useSection } from "../context/sectionContext";
import { sectionTitleToId, type SectionId } from "../data/sections";

interface LinkProps extends HTMLMotionProps<"a"> {
  title: string;
  children?: React.ReactNode;
}

export const TILE_TITLE_STYLE = {
  letterSpacing: "0",
} as const;

/**
 * Dropbox Brand tile hover via Motion whileHover variants.
 * Remounts on hoverEpoch (after section close) so whileHover cannot stay stuck.
 * @see https://github.com/ofcljaved/dropbox/blob/main/src/components/LinkWrapper.tsx
 * @see https://motion.dev/docs/react-hover-animation
 */
export function Link({
  title,
  children,
  className,
  onClick,
  onHoverStart,
  onHoverEnd,
  ...props
}: LinkProps) {
  const { loading } = useLoading();
  const { openedId, open, hoverEpoch } = useSection();
  const interactive = !loading;
  const id = sectionTitleToId[title] as SectionId | undefined;
  const isActiveTile = !!id && openedId === id;

  const variant = {
    initial: {
      "--opacity": 1,
      "--second-fill": "#be4b0a",
      "--accent-pink": "#cd2f7b",
    },
    hover: {
      backgroundColor: "#1a1918",
      color: "#ffffff",
      fill: "#1a1918",
      "--second-fill": "#1a1918",
      "--accent-pink": "#1a1918",
      "--opacity": 0,
    },
  };

  return (
    <motion.a
      // Remount after close → clears Motion whileHover + inline hover styles
      key={`${id ?? title}-${hoverEpoch}`}
      href={id ? `/${id}` : "#"}
      className={cn(
        "tile-link group rounded-none flex-col justify-between items-stretch w-full h-full no-underline flex overflow-hidden pointer-events-none *:pointer-events-none cursor-pointer",
        className,
        interactive && "pointer-events-auto *:pointer-events-auto",
        isActiveTile && "opacity-0 pointer-events-none",
      )}
      {...props}
      initial="initial"
      animate="initial"
      variants={variant}
      whileHover={isActiveTile ? undefined : "hover"}
      onHoverStart={onHoverStart}
      onHoverEnd={onHoverEnd}
      onClick={(event) => {
        event.preventDefault();
        if (!id) return;

        const tile = event.currentTarget;
        const titleEl = tile.querySelector<HTMLElement>("[data-tile-title]");
        const tileRect = tile.getBoundingClientRect();
        const titleRect = titleEl?.getBoundingClientRect();
        const titleStyles = titleEl ? getComputedStyle(titleEl) : null;

        open(
          id,
          {
            top: tileRect.top,
            left: tileRect.left,
            width: tileRect.width,
            height: tileRect.height,
          },
          titleRect && titleStyles
            ? {
                top: titleRect.top,
                left: titleRect.left,
                width: titleRect.width,
                height: titleRect.height,
                fontSize: titleStyles.fontSize,
                color: titleStyles.color,
              }
            : undefined,
        );
        onClick?.(event);
      }}
    >
      <div
        data-tile-title
        style={TILE_TITLE_STYLE}
        className="tile-title relative top-0 w-max max-w-full ms-auto font-extrabold leading-[1.15]"
      >
        {title}
      </div>
      {children}
    </motion.a>
  );
}
