import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

/**
 * Boot safety net. index.html paints a pure-CSS first frame of the arrival
 * screen (#boot-ascend) so the page is never blank while the JS entry chain
 * downloads.
 *
 * The CSS frame is kept on screen until React actually PAINTS something, not
 * merely until React has mounted a child. That distinction is the bug this
 * fixes: the arrival screen's opening "silence" beat is a fixed inset-0
 * stage with an opaque background and no content, so the moment React mounted
 * the overlay was torn down and the screen went flat dark for the whole beat
 * (seconds on mobile data). Painted = real text, or a visible img/canvas/video
 * of usable size.
 *
 * Rules:
 * - Normal load: fade the overlay out when painted content appears (the
 *   arrival logo, or any page's real UI), revealing the animated ASCENT /
 *   ArrivalAnimation that was already running underneath.
 * - React mounted but nothing painted: never hold the frame longer than
 *   BOOT_MAX_HOLD_MS, so a skeleton-only screen is not covered forever.
 * - Failure (chunk 404, syntax error, hang, React never mounts): show a
 *   minimal message with a Reload button, never a blank screen.
 * - Window errors are logged only. Never clear or replace content from an
 *   error handler: transient errors (e.g. the supabase realtime websocket
 *   closing on mobile networks) must not blank a mounted app.
 */

const BOOT_TIMEOUT_MS = 10000;
const BOOT_MAX_HOLD_MS = 4000;
const FADE_MS = 350;

const rootEl = document.getElementById("root")!;

const hasMounted = () => rootEl.children.length > 0;

const isPainted = (el: Element) => {
  const style = window.getComputedStyle(el);
  if (style.visibility === "hidden" || style.display === "none") return false;
  if (Number(style.opacity) < 0.05) return false;
  const rect = el.getBoundingClientRect();
  return rect.width >= 24 && rect.height >= 24;
};

const hasPaintedContent = () => {
  // Real text on screen.
  if ((rootEl.innerText || "").trim().length > 0) return true;

  // Painted media: the arrival logo / sigil, a canvas scene, a video.
  for (const el of rootEl.querySelectorAll("img, canvas, video")) {
    if (isPainted(el)) return true;
  }

  return false;
};

let finished = false;
let observer: MutationObserver | null = null;
let pollTimer = 0;
let holdTimer = 0;

const hideOverlay = () => {
  const overlay = document.getElementById("boot-ascend");
  if (!overlay) return;
  overlay.classList.add("boot-done");
  window.setTimeout(() => overlay.remove(), FADE_MS + 50);
};

const clearBootOverlay = () => {
  finished = true;
  observer?.disconnect();
  window.clearInterval(pollTimer);
  window.clearTimeout(holdTimer);
  document.getElementById("boot-fallback")?.remove();
  hideOverlay();
};

const showBootFailureFallback = () => {
  if (hasMounted()) {
    // React mounted but painted nothing: reveal it rather than block it.
    clearBootOverlay();
    return;
  }
  // Avoid duplicates if the timer or watcher fires more than once.
  if (document.getElementById("boot-fallback")) return;

  const fallback = document.createElement("div");
  fallback.id = "boot-fallback";
  fallback.style.cssText =
    "position:fixed;inset:0;z-index:70;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;background:#0f1320;color:#f5f5f4;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;padding:24px;text-align:center";

  const p = document.createElement("p");
  p.style.cssText = "margin:0;font-size:14px;opacity:.9";
  p.textContent = "Still taking a while. Check your connection and reload.";

  const btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = "Reload";
  btn.style.cssText =
    "font:inherit;font-size:14px;color:#f5f5f4;background:#5b5bd6;border:0;border-radius:10px;padding:10px 18px;cursor:pointer";
  btn.addEventListener("click", () => window.location.reload());

  fallback.append(p, btn);
  document.body.appendChild(fallback);
};

const watchForAppContent = () => {
  const check = () => {
    if (finished) return;
    if (hasPaintedContent()) {
      clearBootOverlay();
      return;
    }
    if (hasMounted() && holdTimer === 0) {
      // React is up but still painting nothing: cap how long the frame hides it.
      holdTimer = window.setTimeout(() => {
        if (!finished) clearBootOverlay();
      }, BOOT_MAX_HOLD_MS);
    }
  };

  if (hasPaintedContent()) {
    clearBootOverlay();
    return;
  }

  observer = new MutationObserver(check);
  observer.observe(rootEl, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["style", "class", "hidden"],
  });
  // Cheap safety poll: opacity/transform-driven paints do not always fire a
  // mutation we filtered for.
  pollTimer = window.setInterval(check, 250);

  window.setTimeout(showBootFailureFallback, BOOT_TIMEOUT_MS);
};

// Log errors only. Never blank a mounted app from a transient failure.
window.addEventListener("error", (event) => {
  if (event?.error) {
    console.error(event.error);
  }
});

const root = createRoot(rootEl);
root.render(<App />);
watchForAppContent();
