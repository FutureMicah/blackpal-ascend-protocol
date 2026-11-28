import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

/**
 * Boot safety net. There is intentionally no visible loading splash
 * in index.html: #root starts empty, so a normal load shows nothing
 * until React mounts app content.
 *
 * This watcher only handles the failure case:
 * - If React never mounts app content (chunk 404, syntax error, hang),
 *   after a delay show a minimal, unbranded message with a Reload button.
 *   Never show it on a normal load.
 * - Window errors are logged only. Never clear or replace content
 *   from an error handler: transient errors (e.g. the supabase realtime
 *   websocket closing on mobile networks) must not blank a mounted app.
 */

const BOOT_TIMEOUT_MS = 10000;

const hasAppContent = () => {
  const rootEl = document.getElementById("root");
  if (!rootEl) return false;
  return rootEl.children.length > 0;
};

const showBootFailureFallback = () => {
  const rootEl = document.getElementById("root");
  if (!rootEl || rootEl.children.length > 0) return;
  // Avoid duplicates if the timer or watcher fires more than once.
  if (document.getElementById("boot-fallback")) return;

  const fallback = document.createElement("div");
  fallback.id = "boot-fallback";
  fallback.style.cssText =
    "min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;background:#0f1320;color:#f5f5f4;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;padding:24px;text-align:center";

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
  rootEl.appendChild(fallback);
};

const watchForAppContent = () => {
  const rootEl = document.getElementById("root");
  if (!rootEl) return;

  if (hasAppContent()) return;

  const observer = new MutationObserver(() => {
    if (hasAppContent()) {
      observer.disconnect();
      window.clearTimeout(timer);
      // If a failure fallback was shown, remove it once real content arrives.
      document.getElementById("boot-fallback")?.remove();
    }
  });
  observer.observe(rootEl, { childList: true, subtree: true });

  const timer = window.setTimeout(() => {
    if (hasAppContent()) {
      observer.disconnect();
      return;
    }
    showBootFailureFallback();
  }, BOOT_TIMEOUT_MS);
};

// Log errors only. Never blank a mounted app from a transient failure.
window.addEventListener("error", (event) => {
  if (event?.error) {
    console.error(event.error);
  }
});

const rootEl = document.getElementById("root")!;
const root = createRoot(rootEl);
root.render(<App />);
watchForAppContent();
