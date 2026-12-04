import type Lenis from 'lenis';

let current: Lenis | null = null;
export function setSmoothScroll(instance: Lenis | null) { current = instance; }
export function getSmoothScroll() { return current; }
