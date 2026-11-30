/**
 * Shared motion tokens. Keep every duration and easing decision here
 * so the whole site moves with one consistent feel.
 */

// Same curves as the CSS tokens in globals.css
export const ease = {
  outExpo: [0.22, 1, 0.36, 1],
  inOut: [0.65, 0, 0.35, 1],
  wipe: [0.76, 0, 0.24, 1],
};

/*
 * Trigger once, as soon as any part of the element is visible, with an
 * 8% bottom margin so it fires slightly after entering the viewport.
 * A percentage threshold (like 25%) would never fire for blocks taller
 * than four viewports' worth of visibility on small screens.
 */
export const viewportOnce = {
  once: true,
  amount: "some",
  margin: "0px 0px -8% 0px",
};
