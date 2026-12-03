/* PRODUTOS E PREÇOS — edite aqui. tiers: [quantidade mínima, preço por unidade em reais].
   A faixa vale da quantidade mínima até antes da próxima. provisional:true mostra o selo "preço provisório". */
window.JV = window.JV || {};
/* image/images: caminhos das fotos de exemplo, ex.: images: ["assets/images/polaroid1.jpg"]. Vazio = ilustração padrão.
   defaultQty: quantidade que aparece ao abrir o site (padrão 1). */
JV.products = [
  { id: "polaroid", cat: "polaroids", name: "Polaroids personalizadas", unit: "polaroid", popular: true, defaultQty: 10, images: [],
    short: "Suas fotos impressas com a clássica moldura branca.",
    desc: "Polaroids feitas com as fotos que você enviar, com moldura branca e acabamento limpo. Ótimas para murais, presentes e lembranças.",
    paper: "Papel fotográfico brilhante, 180 g.", custom: "Você envia as fotos pelo WhatsApp; ajustamos o corte para a moldura.",
    tiers: [[1, 1.00], [6, 0.90], [16, 0.75], [31, 0.70], [51, 0.65], [101, 0.60]] },
  { id: "photocard", cat: "photocards", name: "Photocards personalizados", unit: "photocard", popular: true, images: [],
    short: "Cartinhas de colecionador com a sua arte ou foto.",
    desc: "Photocards no tamanho tradicional, com cantos arredondados. Perfeitos para colecionar e trocar.",
    paper: "Papel fotográfico, acabamento a combinar.", custom: "Envie frente e verso (opcional).",
    tiers: [[1, 2.50]] },
  { id: "foto", cat: "impressoes", name: "Impressão fotográfica", unit: "foto", popular: true,
    short: "Fotos impressas em papel fotográfico.",
    desc: "Impressão de fotos em papel fotográfico com cores vivas.",
    paper: "Papel fotográfico brilhante.", custom: "Informe o tamanho desejado ao combinar o pedido.",
    tiers: [[1, 2.00]] },
  { id: "colorida", cat: "impressoes", name: "Impressão colorida", unit: "página",
    short: "Documentos e trabalhos em cores.",
    desc: "Impressão colorida em folha A4 comum.", paper: "Papel sulfite A4 75 g.", custom: "Envie o arquivo em PDF.",
    tiers: [[1, 1.00]] },
  { id: "pb", cat: "impressoes", name: "Impressão preto e branco", unit: "página",
    short: "Textos e documentos em preto e branco.",
    desc: "Impressão preto e branco em folha A4 comum.", paper: "Papel sulfite A4 75 g.", custom: "Envie o arquivo em PDF.",
    tiers: [[1, 0.50]] },
];
