import type { CSSProperties, ReactNode } from "react";
export type DockItem = { icon?: ReactNode; label?: string; badge?: boolean | string | number; active?: boolean; onClick?: () => void; separator?: boolean; className?: string; menu?: unknown };
export default function Dock(props: {
  items?: DockItem[]; position?: "bottom" | "top" | "left" | "right"; theme?: string; baseItemSize?: number;
  magnification?: number; distance?: number; panelHeight?: number; gap?: number; roundness?: number;
  spring?: { mass: number; stiffness: number; damping: number }; bounce?: boolean; autoHide?: boolean; tiles?: boolean;
  showLabels?: boolean; showIndicators?: boolean; showBadges?: boolean; badgeColor?: string; accentColor?: string;
  className?: string; style?: CSSProperties;
}): JSX.Element;
