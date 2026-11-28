import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

let bootFallbackCleared = false;

const clearBootFallback = () => {
  if (bootFallbackCleared) return;
  bootFallbackCleared = true;
  document.getElementById("boot-fallback")?.remove();
};

/**
 * The static splash in index.html is the only thing visible until React
 * mounts. Rules:
 * - Only remove it once React has actually rendered app content.
 * - Never remove it from a window error handler: transient errors
 *   (e.g. the supabase realtime websocket closing on mobile networks)
 *   are non-fatal and removing the splash there blanks the screen.
 * - React's own error boundaries inside App handle fatal render errors.
 */
const watchForAppContent = () => {
  const rootEl = document.getElementById("root");
  if (!rootEl) return;

  const hasAppContent = () => {
    // App content = any element child of #root other than the splash.
    return Array.from(rootEl.children).some(
      (el) => el.id !== "boot-fallback"
    );
  };

  if (hasAppContent()) {
    clearBootFallback();
    return;
  }

  const observer = new MutationObserver(() => {
    if (hasAppContent()) {
      clearBootFallback();
      observer.disconnect();
    }
  });
  observer.observe(rootEl, { childList: true, subtree: true });

  // Safety net: if React never mounts (chunk 404, syntax error before
  // main runs both would stop this script, so this only fires when main
  // executed but App hung), show a reload affordance instead of a
  // blank screen. Never clear the splash without content.
  window.setTimeout(() => {
    if (bootFallbackCleared || hasAppContent()) return;
    observer.disconnect();
    const splash = document.getElementById("boot-fallback");
    if (!splash) return;
    const p = document.createElement("p");
    p.style.cssText = "margin:0;font-size:13px;opacity:.8";
    p.textContent = "Still taking a while. Check your connection and reload.";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "Reload";
    btn.style.cssText =
      "font:inherit;font-size:14px;color:#f5f5f4;background:#5b5bd6;border:0;border-radius:10px;padding:10px 18px;cursor:pointer";
    btn.addEventListener("click", () => window.location.reload());
    splash.append(p, btn);
  }, 10000);
};

// Log errors only. The previous handler called clearBootFallback() on
// every window error, which deleted the only visible content on any
// transient failure and left #root empty (blank page) even though
// the app had mounted successfully.
window.addEventListener("error", (event) => {
  if (event?.error) {
    console.error(event.error);
  }
});

const rootEl = document.getElementById("root")!;
const root = createRoot(rootEl);
root.render(<App />);
watchForAppContent();
