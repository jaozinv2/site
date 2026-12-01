/* INTERFACE — renderiza produtos, calculadoras, carrinho e modal. */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const qtys = {}; let cat = "all", term = "", openId = null;
const qtyOf = id => qtys[id] || (qtys[id] = JV.products.find(p => p.id === id).defaultQty || 1);

// Ilustração do produto em SVG (variante v muda a cor)
const art = (p, v = 0) => {
  const bg = ["#c8f56a", "#ffd1e8", "#bfe3ff"][v % 3];
  const src = p.images && p.images.length ? p.images[v % p.images.length] : "";
  // Coloca a foto escolhida dentro de um retângulo (x, y, largura, altura, arredondamento)
  const pic = (x, y, w, h, r) => `<clipPath id="c-${p.id}-${v}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath><image href="${src}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#c-${p.id}-${v})"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="none" stroke="#1d2a6b" stroke-width="2"/>`;
  const body = p.cat === "polaroids"
    ? `<rect x="30" y="18" width="90" height="108" rx="3" fill="#fff" stroke="#1d2a6b" stroke-width="3"/>` + (src ? pic(38, 26, 74, 72, 0) : `<rect x="38" y="26" width="74" height="72" fill="#4aa3ee" stroke="#1d2a6b" stroke-width="2"/><circle cx="62" cy="50" r="8" fill="#fff"/><path d="M38 98l24-26 18 16 12-10 20 20z" fill="#5fb83a"/>`)
    : p.cat === "photocards"
    ? `<rect x="38" y="16" width="74" height="112" rx="10" fill="#fff" stroke="#1d2a6b" stroke-width="3"/>` + (src ? pic(45, 23, 60, 80, 6) : `<rect x="45" y="23" width="60" height="80" rx="6" fill="#ff5ea8"/><path d="M75 44l6 13 14 2-10 9 3 14-13-7-13 7 3-14-10-9 14-2z" fill="#fff"/>`)
    : `<rect x="28" y="30" width="94" height="84" rx="3" fill="#fff" stroke="#1d2a6b" stroke-width="3"/><path d="M40 50h70M40 62h70M40 74h50M40 86h60" stroke="#1d2a6b" stroke-width="4"/>`;
  return `<svg viewBox="0 0 150 144" role="img" aria-label="${p.name}"><rect width="150" height="144" fill="${bg}"/>${body}</svg>`;
};
    if (p.images && p.images.length) return `<img class="pimg" src="${p.images[v % p.images.length]}" alt="${p.name}">`;
  const bg = ["#c8f56a", "#ffd1e8", "#bfe3ff"][v % 3];
  const body = p.cat === "polaroids" ? `<rect x="30" y="18" width="90" height="108" rx="3" fill="#fff" stroke="#1d2a6b" stroke-width="3"/><rect x="38" y="26" width="74" height="72" fill="#4aa3ee" stroke="#1d2a6b" stroke-width="2"/><circle cx="62" cy="50" r="8" fill="#fff"/><path d="M38 98l24-26 18 16 12-10 20 20z" fill="#5fb83a"/>`
    : p.cat === "photocards" ? `<rect x="38" y="16" width="74" height="112" rx="10" fill="#fff" stroke="#1d2a6b" stroke-width="3"/><rect x="45" y="23" width="60" height="80" rx="6" fill="#ff5ea8"/><path d="M75 44l6 13 14 2-10 9 3 14-13-7-13 7 3-14-10-9 14-2z" fill="#fff"/>`
    : `<rect x="28" y="30" width="94" height="84" rx="3" fill="#fff" stroke="#1d2a6b" stroke-width="3"/><path d="M40 50h70M40 62h70M40 74h50M40 86h60" stroke="#1d2a6b" stroke-width="4"/>`;
  return `<svg viewBox="0 0 150 144" role="img" aria-label="${p.name}"><rect width="150" height="144" fill="${bg}"/>${body}</svg>`;
};

// Parte da calculadora que muda a cada digitação
const outHTML = (p, full) => {
  const c = JV.calc(p, qtyOf(p.id));
    const multi = p.tiers.length > 1;
  let h = `<p class="tier">${multi ? "Faixa: <b>" + JV.range(p, c.idx) + "</b> · " : ""}<b>${JV.fmt(c.unit)}</b> cada</p>
  <p class="total">${JV.fmt(c.total)}</p>
  ${multi ? `<p class="save">${c.saved ? "Você economiza " + JV.fmt(c.saved) + " 🎉" : "Sem desconto nesta faixa"}</p>` : ""}
  ${c.msg ? `<p class="next">${c.msg}</p>` : ""}`;
  if (full && multi) h += `<table class="tiers"><caption>Descontos por quantidade</caption>${p.tiers.map((t, i) => `<tr class="${i === c.idx ? "on" : ""}"><td>${JV.range(p, i)}</td><td>${JV.fmt(JV.cents(t[1]))}</td></tr>`).join("")}</table>`;
  return h;
};
const calcHTML = (p, full) => `<div class="calc" data-id="${p.id}" data-full="${full ? 1 : ""}">
  <div class="stepper"><button data-act="dec" data-id="${p.id}" aria-label="Diminuir quantidade">−</button>
  <input type="number" min="1" max="9999" value="${qtyOf(p.id)}" data-id="${p.id}" aria-label="Quantidade de ${p.name}">
  <button data-act="inc" data-id="${p.id}" aria-label="Aumentar quantidade">+</button></div>
  <div class="out" aria-live="polite">${outHTML(p, full)}</div>
  <button class="btn pink" data-act="add" data-id="${p.id}">Adicionar ao carrinho</button></div>`;
const refresh = id => $$(`.calc[data-id="${id}"]`).forEach(el => {
  const i = el.querySelector("input"); if (document.activeElement !== i) i.value = qtyOf(id);
  el.querySelector(".out").innerHTML = outHTML(JV.products.find(p => p.id === id), el.dataset.full);
});

const card = p => `<article class="win card"><div class="bar"><span>${p.name}</span><i>_ □ ×</i></div><div class="body">
  <button class="art" data-act="detail" data-id="${p.id}" aria-label="Ver detalhes de ${p.name}">${art(p)}</button>
  ${p.provisional ? '<span class="tag">preço provisório</span>' : ""}<h3>${p.name}</h3><p>${p.short}</p>
  <p class="from">${p.tiers.length > 1 ? "A partir de" : "Preço:"} <b>${JV.fmt(JV.cents(p.tiers.at(-1)[1]))}</b> por ${p.unit}</p>
  ${calcHTML(p)}<button class="link" data-act="detail" data-id="${p.id}">Ver detalhes</button></div></article>`;

function renderCatalog() {
  const t = term.toLowerCase(), list = JV.products.filter(p => (cat === "all" || p.cat === cat) && (p.name + p.short).toLowerCase().includes(t));
  $("#grid").innerHTML = list.map(card).join("") || '<p class="empty">Nada encontrado. Tente outra palavra ou escolha “Tudo”.</p>';
}
function renderCart() {
  const L = JV.cart.lines(), T = JV.cart.totals(), n = JV.cart.count();
  $("#badge").textContent = n; $("#badge").hidden = !n;
  $("#lines").innerHTML = L.length ? L.map(({ p, c }) => `<li><b>${p.name}</b>
    <div class="stepper"><button data-act="cdec" data-id="${p.id}" aria-label="Diminuir">−</button><span>${c.qty}</span><button data-act="cinc" data-id="${p.id}" aria-label="Aumentar">+</button>
    <button class="link" data-act="rm" data-id="${p.id}">Remover</button></div>
    <small>${JV.fmt(c.unit)} cada${c.saved ? " · desconto de " + JV.fmt(c.saved) : ""}</small><strong>${JV.fmt(c.total)}</strong></li>`).join("")
    : '<li class="empty">Seu carrinho está vazio. Escolha um produto para começar.</li>';
  $("#sum").innerHTML = L.length ? `<p>Subtotal <span>${JV.fmt(T.base)}</span></p><p>Descontos <span>− ${JV.fmt(T.saved)}</span></p><p class="big">Total <span>${JV.fmt(T.total)}</span></p>` : "";
  $("#checkout").disabled = !L.length;
}
const toast = m => { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 2200); };
const drawer = on => { $("#drawer").classList.toggle("open", on); $("#drawer").setAttribute("aria-hidden", !on); };
function openModal(id) {
  const p = JV.products.find(x => x.id === id); openId = id;
  $("#modalBody").innerHTML = `<div class="gal">${art(p)}<div>${Array.from({ length: (p.images && p.images.length) || 3 }, (_, v) => v).map(v => `<button data-act="gal" data-v="${v}" aria-label="Imagem ${v + 1}">${art(p, v)}</button>`).join("")}</div></div>
  <div><h2 id="mt">${p.name}</h2><p>${p.desc}</p><p><b>Papel:</b> ${p.paper}</p><p><b>Personalização:</b> ${p.custom}</p>${p.provisional ? '<span class="tag">preço provisório</span>' : ""}${calcHTML(p, true)}</div>`;
  $("#modal").showModal();
}

document.addEventListener("click", e => {
  const b = e.target.closest("[data-act]"); if (!b) return;
  const id = b.dataset.id, a = b.dataset.act;
  if (a === "inc" || a === "dec") { qtys[id] = JV.clampQty(qtyOf(id) + (a === "inc" ? 1 : -1)); refresh(id); }
  else if (a === "add") { JV.cart.add(id, qtyOf(id)); renderCart(); b.classList.add("pop"); setTimeout(() => b.classList.remove("pop"), 400); $("#cartBtn").classList.add("bump"); setTimeout(() => $("#cartBtn").classList.remove("bump"), 400); toast(`✔ ${qtyOf(id)} adicionado(s) ao carrinho`); }
  else if (a === "detail") openModal(id);
  else if (a === "cinc" || a === "cdec") { JV.cart.set(id, JV.cart.lines().find(x => x.p.id === id).c.qty + (a === "cinc" ? 1 : -1)); renderCart(); }
  else if (a === "rm") { JV.cart.remove(id); renderCart(); }
  else if (a === "gal") $(".gal > :first-child").outerHTML = art(JV.products.find(p => p.id === openId), +b.dataset.v);
  else if (a === "cart") drawer(true);
  else if (a === "close") drawer(false);
});
document.addEventListener("input", e => { if (e.target.matches(".calc input")) { qtys[e.target.dataset.id] = JV.clampQty(e.target.value); refresh(e.target.dataset.id); } });
document.addEventListener("change", e => { if (e.target.matches(".calc input")) refresh(e.target.dataset.id); });
document.addEventListener("keydown", e => { if (e.key === "Escape") drawer(false); });
$("#modal").addEventListener("click", e => { if (e.target.id === "modal" || e.target.dataset.close != null) $("#modal").close(); });
$("#search").addEventListener("input", e => { term = e.target.value; renderCatalog(); });
$("#chips").innerHTML = [{ id: "all", name: "Tudo" }, ...JV.categories].map(c => `<button class="chip${c.id === "all" ? " on" : ""}" data-cat="${c.id}">${c.name}</button>`).join("");
$("#chips").addEventListener("click", e => { const c = e.target.dataset.cat; if (!c) return; cat = c; $$(".chip").forEach(x => x.classList.toggle("on", x.dataset.cat === c)); renderCatalog(); });
$("#checkout").addEventListener("click", () => window.open(JV.whatsappUrl(JV.whatsappMessage()), "_blank", "noopener"));
$("#wa").href = JV.whatsappUrl("Olá! Vim pelo site da JV Impressões.");
$("#popular").innerHTML = JV.products.filter(p => p.popular).map(card).join("");
$("#tiersPromo").innerHTML = JV.products[0].tiers.map((t, i) => `<li><b>${JV.range(JV.products[0], i)}</b><span>${JV.fmt(JV.cents(t[1]))}</span></li>`).join("");
if (!JV.config.whatsapp) console.warn("Defina o número do WhatsApp em js/config.js");
renderCatalog(); renderCart();
