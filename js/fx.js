/* EFEITOS: bolhas subindo e peixes nadando (estilo Frutiger Aero). */
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; // respeita quem prefere menos movimento
  const MAX_BOLHAS = innerWidth < 720 ? 10 : 22;   // ← quantidade de bolhas
  const MAX_PEIXES = innerWidth < 720 ? 2 : 3;     // ← quantidade de peixes
  const R = (a, b) => a + Math.random() * (b - a);
  const layer = (id, z) => { const d = document.createElement("div"); d.id = id; d.setAttribute("aria-hidden", "true");
    d.style.cssText = `position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:${z}`; document.body.prepend(d); return d; };
  const fishBox = layer("fx-fish", 0), bubBox = layer("fx-bubbles", 25);

  const FISH = [
    `<svg viewBox="0 0 100 60"><path d="M72 30 94 10v40z" fill="#ff9a3c" stroke="#c4551a" stroke-width="2"/><ellipse cx="42" cy="30" rx="34" ry="22" fill="#ff8a1f" stroke="#c4551a" stroke-width="2"/><ellipse cx="38" cy="20" rx="22" ry="8" fill="#ffc36b" opacity=".7"/><circle cx="24" cy="26" r="5" fill="#fff"/><circle cx="23" cy="26" r="2.5" fill="#1d2a6b"/></svg>`,
    `<svg viewBox="0 0 100 60"><path d="M72 30 94 12v36z" fill="#ff7a1a" stroke="#1d2a6b" stroke-width="2"/><ellipse cx="42" cy="30" rx="34" ry="22" fill="#ff7a1a" stroke="#1d2a6b" stroke-width="2"/><path d="M34 9q-5 21 0 42h8q-5-21 0-42z" fill="#fff"/><path d="M58 11q-4 19 0 38h7q-4-19 0-38z" fill="#fff"/><circle cx="22" cy="26" r="5" fill="#fff"/><circle cx="21" cy="26" r="2.5" fill="#1d2a6b"/></svg>`,
  ];

  const bubble = first => {
    if (bubBox.children.length >= MAX_BOLHAS) return;
    const s = R(14, 54), b = document.createElement("i");
    b.className = "bubble";
    b.style.cssText = `width:${s}px;height:${s}px;left:${R(0, 100)}vw;animation-duration:${R(10, 20)}s;animation-delay:${first ? -R(0, 12) : 0}s`;
    b.addEventListener("animationend", () => b.remove());
    bubBox.appendChild(b);
  };
  const fish = () => {
    if (fishBox.children.length >= MAX_PEIXES) return;
    const f = document.createElement("div"), rtl = Math.random() < .5;
    f.className = "fish" + (rtl ? " rtl" : "");
    f.innerHTML = FISH[Math.floor(R(0, FISH.length))];
    f.style.cssText = `top:${R(12, 85)}vh;width:${R(60, 110)}px;animation-duration:${R(20, 38)}s`;
    f.addEventListener("animationend", () => f.remove());
    fishBox.appendChild(f);
  };

  for (let i = 0; i < MAX_BOLHAS; i++) bubble(true);
  fish();
  setInterval(() => { if (!document.hidden) bubble(); }, 1000);
  setInterval(() => { if (!document.hidden) fish(); }, 6000);
})();
