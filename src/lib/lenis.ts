import type Lenis from "lenis";

/** The page's single Lenis instance, registered by <SmoothScroll /> so other components (e.g. modals) can pause it. */
let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => { instance = l; };
export const getLenis = () => instance;
