import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { sections, type SectionId } from "../data/sections";

export type OriginRect = {
  top: number;
  left: number;
  width: number;
  height: number;
};

export type TitleOrigin = {
  top: number;
  left: number;
  width: number;
  height: number;
  fontSize: string;
  color: string;
};

type SectionContextState = {
  active: SectionId | null;
  /** Stays set through the close animation so the tile title stays hidden */
  openedId: SectionId | null;
  origin: OriginRect | null;
  titleOrigin: TitleOrigin | null;
  hoverEpoch: number;
  open: (
    id: SectionId,
    origin?: OriginRect,
    titleOrigin?: TitleOrigin,
  ) => void;
  close: () => void;
  notifyClosed: () => void;
};

const SectionContext = createContext<SectionContextState | undefined>(undefined);

function isSectionId(value: string): value is SectionId {
  return value in sections;
}

export function SectionProvider({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const slug = pathname.replace(/^\//, "").split("/")[0] ?? "";
  const active = isSectionId(slug) ? slug : null;
  const [openedId, setOpenedId] = useState<SectionId | null>(null);
  const [origin, setOrigin] = useState<OriginRect | null>(null);
  const [titleOrigin, setTitleOrigin] = useState<TitleOrigin | null>(null);
  const [hoverEpoch, setHoverEpoch] = useState(0);

  const open = useCallback(
    (id: SectionId, nextOrigin?: OriginRect, nextTitle?: TitleOrigin) => {
      setOpenedId(id);
      if (nextOrigin) setOrigin(nextOrigin);
      if (nextTitle) setTitleOrigin(nextTitle);
      navigate(`/${id}`);
    },
    [navigate],
  );

  const close = useCallback(() => {
    navigate("/");
  }, [navigate]);

  const notifyClosed = useCallback(() => {
    // Remount tiles only after the overlay is gone so hover resets cleanly
    setHoverEpoch((value) => value + 1);
    setOpenedId(null);
    setOrigin(null);
    setTitleOrigin(null);
  }, []);

  const value = useMemo(
    () => ({
      active,
      openedId,
      origin,
      titleOrigin,
      hoverEpoch,
      open,
      close,
      notifyClosed,
    }),
    [
      active,
      openedId,
      origin,
      titleOrigin,
      hoverEpoch,
      open,
      close,
      notifyClosed,
    ],
  );

  return (
    <SectionContext.Provider value={value}>
      {children}
    </SectionContext.Provider>
  );
}

export function useSection() {
  const context = useContext(SectionContext);
  if (!context) {
    throw new Error("useSection must be used within a SectionProvider");
  }
  return context;
}
