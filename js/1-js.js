/* ================================================================
   CONFIGURAÇÕES — EDITE AQUI
   ================================================================ */
const WHATSAPP = "5528999232788"; // DDI+DDD+número, só dígitos

const LOGOS = {
  escuro: "./IMGs/CUSTOM/logo whith.png",
  claro: "./IMGs/CUSTOM/logo black.png"
};

const FILTROS_RAPIDOS = {
  cv: ["adesivo", "carro", "porta", "fachada", "acm", "placa", "letra acm", "acm rasgado", "iluminado", "personalizado", "led", "letra adesiva", "marcenaria", "mdf", "totem", "perfurado", "letra pvc", "faixa de porta", "janela", "letreiro", "letreiro monumental", "lona", "lona com ilhós", "papel de parede", "toldo", "toldo cortina", "reforma"],
  gr: ["adesivo", "escola", "personalizado", "broche", "copos", "cardapios", "sacolas", "decoração", "acrílico", "gravura", "medalha", "placa", "acm", "pulceira", "evento"],
  sa: ["câmera", "alarme", "portão", "fechadura", "interfone", "cancela"]
};

function toggleFiltros() {

  const chips = document.getElementById("chips");
  const botao = document.querySelector(".filtro-toggle");

  chips.classList.toggle("aberto");
  botao.classList.toggle("ativo");

}

const servicos = {
  cv: {
    descricao: "",
    itens: [
      { nome: "", desc: "", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/adesivo carro uti.jpg", tags: ["adesivo", "carro"] },
      { nome: "", desc: "", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/adesivo madeirado porta.jpg", tags: ["adesivo", "porta"] },
      { nome: "", desc: "", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/adesivo porta acolher.jpg", tags: ["adesivo", "porta"] },
      { nome: "", desc: "", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/adesivo porta pisicologia.jpg", tags: ["adesivo", "porta"] },
      { nome: "", desc: "", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/fachada amora.jpeg", tags: ["fachada", "acm", "placa", "letra acm"] },
      { nome: "", desc: "", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/fachada cleo.jpeg", tags: ["fachada", "placa", "acm", "acm rasgado", "iluminado"] },
      { nome: "", desc: "", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/fachada velvete.jpeg", tags: ["fachada", "personalizado", "acm", "led"] },
      { nome: "", desc: "", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/placa mariar.jpeg", tags: ["placa", "acm", "letra acm"] },
      { nome: "", desc: "", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/placa paulo branco.jpeg", tags: ["placa", "acm", "letra adesiva"] },
      { nome: "", desc: "", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/prateleira.jpeg", tags: ["marcenaria", "mdf"] },
      { nome: "", desc: "", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/totem paulo branco.jpeg", tags: ["totem", "acm", "acm rasgado", "iluminado"] },
      { nome: "", desc: "", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/adesivo perfurado metal fagundes.jpg", tags: ["adesivo", "perfurado", "carro"] },
      { nome: "", desc: "", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/adesivo perfurado doce infancia.jpg", tags: ["adesivo", "perfurado", "carro"] },
      { nome: "", desc: "", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/fachada edgar autopeças.jpeg", tags: ["fachada", "placa", "acm", "letra pvc"] },
      { nome: "", desc: "", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/faixa deporta cross.jpg", tags: ["adesivo", "faixa de porta"] },
      { nome: "", desc: "", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/adesivo vidre moto mecanica.jpg", tags: ["adesivo", "janela"] },
      { nome: "", desc: "", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/letreiro constrular.jpeg", tags: ["letreiro", "acm", "letra acm"] },
      { nome: "", desc: "", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/letreiro letra caixa.jpg", tags: ["acm", "letra acm", "letreiro monumental"] },
      { nome: "", desc: "", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/lona com ilhos.jpg", tags: ["lona", "lona com ilhós"] },
      { nome: "", desc: "", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/papel de parede.jpg", tags: ["adesivo", "papel de parede"] },
      { nome: "", desc: "", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/personalizado telefone circo.jpg", tags: ["personalizado", "acm", "adesivo"] },
      { nome: "", desc: "", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/toldo mercado menino.jpg", tags: ["toldo", "toldo cortina", "letra adesiva"] },
      { nome: "", desc: "", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/placa agrocampo zé da venda.jpeg", tags: ["placa", "acm", "letra pvc"] },
      { nome: "", desc: "", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/placa pink 10 alegre.jpg", tags: ["placa", "acm", "letra acm"] },
      { nome: "", desc: "", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/placa pink 10 brejetuba.jpg", tags: ["placa", "adesivo"] },
      { nome: "", desc: "", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/placa droga sol.jpeg", tags: ["placa", "acm", "adesivo", "letra pvc"] },
      { nome: "", desc: "", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/placa fabrica de picole.jpg", tags: ["placa", "lona"] },
      { nome: "", desc: "", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/placa farmacia preço popular.jpeg", tags: ["placa", "lona", "reforma"] },
    ]
  },

  gr: {
    descricao: "",
    itens: [
      { nome: "", desc: "", img: "IMGs/serviços/GRAFICA RAPIDA/adesivo para parede escolar 1.jpg", tags: ["adesivo", "escola",] },
      { nome: "", desc: "", img: "IMGs/serviços/GRAFICA RAPIDA/broche personalizado - nossa rede.jpg", tags: ["personalizado", "broche"] },
      { nome: "", desc: "", img: "IMGs/serviços/GRAFICA RAPIDA/caneca personalizada 60 anos.jpg", tags: ["personalizado", "copos"] },
      { nome: "", desc: "", img: "IMGs/serviços/GRAFICA RAPIDA/caneca personalizada flamengo.jpg", tags: ["personalizado", "copos"] },
      { nome: "", desc: "", img: "IMGs/serviços/GRAFICA RAPIDA/caneca personalizada frase de mãe.jpg", tags: ["personalizado", "copos"] },
      { nome: "", desc: "", img: "IMGs/serviços/GRAFICA RAPIDA/cardapio bm lanchonete.jpg", tags: ["cardapios"] },
      { nome: "", desc: "", img: "IMGs/serviços/GRAFICA RAPIDA/embalagem personalizada.jpg", tags: ["personalizado", "sacolas"] },
      { nome: "", desc: "", img: "IMGs/serviços/GRAFICA RAPIDA/enfeite acrilica jesus maria jose.jpg", tags: ["decoração", "acrílico"] },
      { nome: "", desc: "", img: "IMGs/serviços/GRAFICA RAPIDA/enfeite em acrílica E.K.jpg", tags: ["decoração", "acrílico"] },
      { nome: "", desc: "", img: "IMGs/serviços/GRAFICA RAPIDA/gravura em madeira de pinos.jpg", tags: ["personalizado", "gravura"] },
      { nome: "", desc: "", img: "IMGs/serviços/GRAFICA RAPIDA/medalha rose.jpg", tags: ["medalha", "acrílico"] },
      { nome: "", desc: "", img: "IMGs/serviços/GRAFICA RAPIDA/placa acm adesivado-hitoria de famillia.jpg", tags: ["placa", "acm", "adesivo"] },
      { nome: "", desc: "", img: "IMGs/serviços/GRAFICA RAPIDA/pulceira personalizada.jpg", tags: ["personalizado", "pulceira", "evento"] },
      { nome: "", desc: "", img: "IMGs/serviços/GRAFICA RAPIDA/tonel adesivado.jpg", tags: ["adesivo"] },
    ]
  },
  sa: {
    descricao: "",
    itens: [
      { nome: "Câmeras de Segurança", desc: "Instalação e manutenção de câmeras (CFTV).", img: "", tags: ["câmera", "cftv", "monitoramento"] },
      { nome: "Alarmes", desc: "Sistemas de alarme com sensores e central.", img: "", tags: ["alarme", "sensor"] },
      { nome: "Fechaduras Eletrônicas", desc: "Controle de acesso por senha, cartão ou digital.", img: "", tags: ["fechadura", "controle de acesso"] },
      { nome: "Portões Automáticos", desc: "Automatização de portões basculantes e deslizantes.", img: "", tags: ["portão", "automação"] },
      { nome: "Interfonia e Video Porteiro", desc: "Interfones residenciais e condominiais.", img: "", tags: ["interfone", "video porteiro"] },
      { nome: "Cancelas Automáticas", desc: "Ideal para condomínios e estacionamentos.", img: "", tags: ["cancela", "automação"] },
    ]
  }
};
/* ================================================================ */

const grade = document.getElementById('grade');
const chipsEl = document.getElementById('chips');
const buscaEl = document.getElementById('busca');
const descricaoEl = document.getElementById('descricao');
const botoes = document.querySelectorAll('.tab-btn');

let abaAtiva = 'cv';

const estado = {
  cv: { termo: '', chip: null },
  gr: { termo: '', chip: null },
  sa: { termo: '', chip: null }
};

/* ========== MODO CLARO / ESCURO ========== */
function alternarTema() {
  const atual = document.documentElement.getAttribute('data-tema') === 'claro' ? 'claro' : 'escuro';
  const proximo = atual === 'claro' ? 'escuro' : 'claro';
  localStorage.setItem('tema', proximo);
  aplicarTema(proximo);
}

function aplicarTema(tema) {
  const raiz = document.documentElement;
  const btn = document.getElementById('btnTema');
  const logo = document.getElementById('logoImg');

  if (tema === 'claro') {
    raiz.setAttribute('data-tema', 'claro');
    if (logo) logo.src = LOGOS.claro;
    if (btn) btn.textContent = '☾';
  } else {
    raiz.removeAttribute('data-tema');
    if (logo) logo.src = LOGOS.escuro;
    if (btn) btn.textContent = '☀';
  }
}

document.addEventListener('DOMContentLoaded', function () {
  aplicarTema(localStorage.getItem('tema') || 'escuro');
});

/* ========== FILTROS E ABAS ========== */
function normalizar(s) {
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function montarChips() {
  chipsEl.innerHTML = FILTROS_RAPIDOS[abaAtiva].map(f =>
    `<button class="chip${estado[abaAtiva].chip === f ? ' on' : ''}" data-f="${f}" onclick="toggleChip('${f}')">${f}</button>`
  ).join('');
}

function toggleChip(f) {
  const e = estado[abaAtiva];
  e.chip = (e.chip === f) ? null : f;
  montarChips();
  render();
}

function trocarAba(aba) {
  abaAtiva = aba;
  botoes.forEach(b => {
    b.classList.remove('active-cv', 'active-gr', 'active-sa');
    if (b.dataset.aba === aba) b.classList.add(aba === 'cv' ? 'active-cv' : (aba === 'gr' ? 'active-gr' : 'active-sa'));
  });
  buscaEl.value = estado[aba].termo;
  montarChips();
  render();
}

function render() {
  const dados = servicos[abaAtiva];
  const e = estado[abaAtiva];
  e.termo = buscaEl.value;
  const termo = normalizar(e.termo.trim());
  const filtro = e.chip ? normalizar(e.chip) : null;

  descricaoEl.textContent = dados.descricao;

  const lista = dados.itens.filter(s => {
    const texto = normalizar(s.nome + ' ' + s.desc + ' ' + s.tags.join(' '));
    const bateTermo = !termo || texto.includes(termo);
    const bateChip = !filtro || texto.includes(filtro);
    return bateTermo && bateChip;
  });

  if (!lista.length) {
    grade.innerHTML = `<p class="vazio">Nenhum serviço encontrado. 😕<br>Tente outra palavra ou fale conosco pelo WhatsApp.</p>`;
    return;
  }

  grade.innerHTML = lista.map((s, i) => {
    const msg = encodeURIComponent(`Olá! Vi o panfleto e quero um orçamento de: ${s.nome}.`);
    return `
    <article class="card ${abaAtiva}" style="animation-delay:${i * 0.06}s">
      <div class="foto">${s.img ? `<img src="${s.img}" alt="${s.nome}" loading="lazy">` : `<span class="sem-foto">🖼️</span>`}</div>
      <div class="corpo">
        <h3>${s.nome}</h3>
        <p>${s.desc}</p>
        <span class="tags">${s.tags.map(t => '#' + t).join(' ')}</span>
        <a class="pedir" href="https://wa.me/${WHATSAPP}?text=${msg}" target="_blank">Pedir orçamento</a>
      </div>
    </article>`;
  }).join('');
}

trocarAba('cv');