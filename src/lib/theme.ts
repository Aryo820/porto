export type Theme = "dark" | "light";

export type ThemeOrigin = {
  x: number;
  y: number;
};

export const THEME_STORAGE_KEY = "yowsdev-theme";

const REVEAL_DURATION_MS = 560;
const REVEAL_EASING = "cubic-bezier(0.2, 0, 0, 1)";
const IMAGE_SETTLE_TIMEOUT_MS = 250;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export function getInitialTheme(): Theme {
  if (typeof document !== "undefined" && document.documentElement.dataset.theme === "light") {
    return "light";
  }

  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

export function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;

  const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (themeColor) {
    themeColor.content = theme === "light" ? "#F4EDE1" : "#0B1514";
  }
}

export function storeTheme(theme: Theme) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage can be unavailable in private mode; the theme still works for this visit.
  }
}

function settleVisibleImages() {
  const { innerWidth, innerHeight } = window;
  const visibleImages = Array.from(document.images).filter((image) => {
    const rect = image.getBoundingClientRect();
    return (
      rect.width > 0 &&
      rect.height > 0 &&
      rect.bottom > 0 &&
      rect.top < innerHeight &&
      rect.right > 0 &&
      rect.left < innerWidth
    );
  });

  if (visibleImages.length === 0) return Promise.resolve();

  return new Promise<void>((resolve) => {
    const timer = window.setTimeout(resolve, IMAGE_SETTLE_TIMEOUT_MS);
    Promise.allSettled(
      visibleImages.map((image) => (typeof image.decode === "function" ? image.decode() : Promise.resolve())),
    ).then(() => {
      window.clearTimeout(timer);
      resolve();
    });
  });
}

export function revealTheme(origin: ThemeOrigin, update: () => void) {
  const root = document.documentElement;
  const canReveal = typeof document.startViewTransition === "function" && typeof root.animate === "function";

  if (!canReveal || window.matchMedia(REDUCED_MOTION_QUERY).matches) {
    update();
    return;
  }

  const width = window.innerWidth;
  const height = window.innerHeight;
  const x = Math.min(Math.max(origin.x, 0), width);
  const y = Math.min(Math.max(origin.y, 0), height);
  const radius = Math.hypot(Math.max(x, width - x), Math.max(y, height - y));

  const transition = document.startViewTransition(async () => {
    update();
    await settleVisibleImages();
  });

  transition.ready
    .then(() => {
      root.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: REVEAL_DURATION_MS,
          easing: REVEAL_EASING,
          fill: "both",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    })
    .catch(() => {
      // The transition is skipped when another toggle interrupts it or the tab is hidden.
    });

  void transition.finished.catch(() => {});
}
