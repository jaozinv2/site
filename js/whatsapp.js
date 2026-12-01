/* WHATSAPP — monta a mensagem do pedido e abre o link. */
window.JV = window.JV || {};
JV.whatsappMessage = () => {
  const L = JV.cart.lines(), T = JV.cart.totals();
  let m = `Olá! Gostaria de fazer um pedido na ${JV.config.store}.\n\nPEDIDO:\n`;
  L.forEach(({ p, c }) => {
    m += `- ${c.qty} ${p.name} — ${JV.fmt(c.unit)} cada — ${JV.fmt(c.total)}`;
    if (c.saved) m += ` (economia de ${JV.fmt(c.saved)})`;
    m += "\n";
  });
  if (T.saved) m += `\nDescontos aplicados: ${JV.fmt(T.saved)}`;
  return m + `\nTOTAL: ${JV.fmt(T.total)}\n\nGostaria de combinar os detalhes do pedido!`;
};
JV.whatsappUrl = text => `https://wa.me/${JV.config.whatsapp.replace(/\D/g, "")}${text ? "?text=" + encodeURIComponent(text) : ""}`;
