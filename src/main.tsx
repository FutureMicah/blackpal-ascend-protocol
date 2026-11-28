import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

const clearBootFallback = () => {
  document.getElementById("boot-fallback")?.remove();
};

const showBootFallback = () => {
  const root = document.getElementById("root");
  if (!root || document.getElementById("boot-fallback")) return;
  const div = document.createElement("div");
  div.id = "boot-fallback";
  div.setAttribute("role", "alert");
  div.style.cssText = "min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;background:#0f1320;color:#f5f5f4;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;padding:24px;text-align:center;";
  const img = document.createElement("img");
  img.src = "/blackpal-logo.png";
  img.alt = "BlackPAL";
  img.width = 112;
  img.height = 112;
  img.style.objectFit = "contain";
  const msg = document.createElement("p");
  msg.style.margin = "0";
  msg.style.fontSize = "15px";
  msg.style.letterSpacing = ".08em";
  msg.textContent = "Something went wrong while loading. Please reload the page.";
  const btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = "Reload";
  btn.style.cssText = "font:inherit;font-size:14px;color:#f5f5f4;background:#5b5bd6;border:0;border-radius:10px;padding:10px 18px;cursor:pointer;";
  btn.addEventListener("click", () => window.location.reload());
  div.append(img, msg, btn);
  root.append(div);
};

window.addEventListener("error", (event) => {
  if (event?.error) {
    console.error(event.error);
    if (!document.getElementById("boot-fallback")) showBootFallback();
  }
  clearBootFallback();
});

const root = createRoot(document.getElementById("root")!);
root.render(<App />);

