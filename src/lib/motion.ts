export const EMIL_EASE_OUT = [0.23, 1, 0.32, 1] as const;
export const EMIL_EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;
export const EMIL_EASE_DRAWER = [0.32, 0.72, 0, 1] as const;

export const MOTION_EASE = EMIL_EASE_OUT;

export const HERO_SPRING = {
  stiffness: 120,
  damping: 16,
  mass: 0.8,
} as const;

export const MOTION_DURATION = {
  press: 0.15,
  tabSwitch: 0.24,
  drawerOpen: 0.32,
  drawerClose: 0.22,
  heroText: 0.48,
  heroImage: 0.65,
  reveal: 0.48,
  imageMask: 0.68,
  smileStroke: 0.6,
  card: 0.38,
  cardStagger: 0.055,
  maxStagger: 0.15,
  portrait: 0.44,
  faqChevron: 0.18,
} as const;

export const MOTION_VIEWPORT = {
  once: true,
  amount: 0.18,
} as const;

export const MOTION_OFFSET = {
  desktop: 16,
  mobile: 10,
} as const;
