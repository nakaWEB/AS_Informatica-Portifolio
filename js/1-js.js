/* ================================================================
   CONFIGURAÇÕES — EDITE AQUI
   ================================================================ */
const WHATSAPP = "5528999232788"; // DDI+DDD+número, só dígitos

// LOGOS: uma para cada tema (fundo escuro do site / fundo claro do site)
const LOGOS = {
  escuro: "./IMGs/CUSTOM/logo whith.png",   // logo branca p/ fundo escuro
  claro:  "./IMGs/CUSTOM/logo black.png"     // logo escura p/ fundo claro
};

// FILTROS RÁPIDOS: cada categoria tem seus PRÓPRIOS chips
const FILTROS_RAPIDOS = {
  cv: [
"adesivo",
"carro",
"porta",
"fachada",
"acm",
"placa",
"letra acm",
"acm rasgado",
"iluminado",
"personalizado",
"led",
"letra adesiva",
"marcenaria",
"mdf",
"totem",
"perfurado",
"letra pvc",
"faixa de porta",
"janela",
"letreiro",
"letreiro monumental",
"lona",
"lona com ilhós",
"papel de parede",
"toldo",
"toldo cortina",
"reforma"],
  gr: ["caneca", "cartão", "panfleto", "impressão", "convite", "carimbo"],
  sa: ["câmera", "alarme", "portão", "fechadura", "interfone", "cancela"]
};

const servicos = {
  cv: { // COMUNICAÇÃO VISUAL
    descricao: "",
    itens: [
      { nome:"", desc:"", img:"IMGs/serviços/COMUNICAÇÃO VISUAL/adesivo carro uti.jpg",                tags:["adesivo","carro"] },
      { nome:"", desc:"", img:"IMGs/serviços/COMUNICAÇÃO VISUAL/adesivo madeirado porta.jpg",          tags:["adesivo","porta"] },
      { nome:"", desc:"", img:"IMGs/serviços/COMUNICAÇÃO VISUAL/adesivo porta acolher.jpg",            tags:["adesivo","porta"] },
      { nome:"", desc:"", img:"IMGs/serviços/COMUNICAÇÃO VISUAL/adesivo porta pisicologia.jpg",        tags:["adesivo","porta"] },
      { nome:"", desc:"", img:"IMGs/serviços/COMUNICAÇÃO VISUAL/fachada amora.jpeg",                   tags:["fachada","acm","placa", "letra acm"] },
      { nome:"", desc:"", img:"IMGs/serviços/COMUNICAÇÃO VISUAL/fachada cleo.jpeg",                    tags:["fachada","placa","acm","acm rasgado","iluminado"] },
      { nome:"", desc:"", img:"IMGs/serviços/COMUNICAÇÃO VISUAL/fachada velvete.jpeg",                 tags:["fachada","personalizado","acm","led"] },
      { nome:"", desc:"", img:"IMGs/serviços/COMUNICAÇÃO VISUAL/placa mariar.jpeg",                    tags:["placa","acm", "letra acm"] },
      { nome:"", desc:"", img:"IMGs/serviços/COMUNICAÇÃO VISUAL/placa paulo branco.jpeg",              tags:["placa","acm","letra adesiva"] },
      { nome:"", desc:"", img:"IMGs/serviços/COMUNICAÇÃO VISUAL/prateleira.jpeg",                      tags:["marcenaria","mdf"] },
      { nome:"", desc:"", img:"IMGs/serviços/COMUNICAÇÃO VISUAL/totem paulo branco.jpeg",              tags:["totem","acm","acm rasgado","iluminado"] },
      { nome:"", desc:"", img:"IMGs/serviços/COMUNICAÇÃO VISUAL/adesivo perfurado metal fagundes.jpg", tags:["adesivo","perfurado","carro"] },
      { nome:"", desc:"", img:"IMGs/serviços/COMUNICAÇÃO VISUAL/adesivo perfurado doce infancia.jpg",  tags:["adesivo","perfurado","carro"] },
      { nome:"", desc:"", img:"IMGs/serviços/COMUNICAÇÃO VISUAL/fachada edgar autopeças.jpeg",         tags:["fachada","placa","acm","letra pvc"] },
      { nome:"", desc:"", img:"IMGs/serviços/COMUNICAÇÃO VISUAL/faixa deporta cross.jpg",              tags:["adesivo","faixa de porta"] },
      { nome:"", desc:"", img:"IMGs/serviços/COMUNICAÇÃO VISUAL/adesivo vidre moto mecanica.jpg",      tags:["adesivo","janela"] },
      { nome:"", desc:"", img:"IMGs/serviços/COMUNICAÇÃO VISUAL/letreiro constrular.jpeg",             tags:["letreiro","acm","letra acm"] },
      { nome:"", desc:"", img:"IMGs/serviços/COMUNICAÇÃO VISUAL/letreiro letra caixa.jpg",             tags:["acm","letra acm","letreiro monumental"] },
      { nome:"", desc:"", img:"IMGs/serviços/COMUNICAÇÃO VISUAL/lona com ilhos.jpg",                   tags:["lona","lona com ilhós"] },
      { nome:"", desc:"", img:"IMGs/serviços/COMUNICAÇÃO VISUAL/papel de parede.jpg",                  tags:["adesivo","papel de parede"] },
      { nome:"", desc:"", img:"IMGs/serviços/COMUNICAÇÃO VISUAL/personalizado telefone circo.jpg",     tags:["personalizado","acm","adesivo"] },
      { nome:"", desc:"", img:"IMGs/serviços/COMUNICAÇÃO VISUAL/toldo mercado menino.jpg",             tags:["toldo","toldo cortina","letra adesiva"] },
      { nome:"", desc:"", img:"IMGs/serviços/COMUNICAÇÃO VISUAL/placa agrocampo zé da venda.jpeg",     tags:["placa","acm","letra pvc"] },
      { nome:"", desc:"", img:"IMGs/serviços/COMUNICAÇÃO VISUAL/placa pink 10 alegre.jpg",             tags:["placa","acm","letra acm"] },
      { nome:"", desc:"", img:"IMGs/serviços/COMUNICAÇÃO VISUAL/placa pink 10 brejetuba.jpg",          tags:["placa","adesivo"] },
      { nome:"", desc:"", img:"IMGs/serviços/COMUNICAÇÃO VISUAL/placa droga sol.jpeg",                 tags:["placa","acm","adesivo","letra pvc"] },
      { nome:"", desc:"", img:"IMGs/serviços/COMUNICAÇÃO VISUAL/placa fabrica de picole.jpg",          tags:["placa","lona"] },
      { nome:"", desc:"", img:"IMGs/serviços/COMUNICAÇÃO VISUAL/placa farmacia preço popular.jpeg",    tags:["placa","lona","reforma"] },
    ]
  },

  gr: { // GRÁFICA RÁPIDA
    descricao: "",
    itens: [
      { nome:"Cartões de Visita",  desc:"Diversos papéis e acabamentos, em minutos.",       img:"", tags:["cartão","impressão"] },
      { nome:"Panfletos e Flyers", desc:"Divulgue seu negócio com cores vibrantes.",        img:"", tags:["panfleto","flyer","impressão"] },
      { nome:"Canecas Personalizadas", desc:"Canecas com foto, frase ou logo. Ótimo presente!", img:"", tags:["caneca","presente","sublimação"] },
      { nome:"Xerox e Impressões", desc:"Colorida e preto e branco, vários tamanhos.",      img:"", tags:["impressão","xerox"] },
      { nome:"Convites",           desc:"Aniversários, casamentos e eventos especiais.",    img:"", tags:["convite","impressão"] },
      { nome:"Encadernação",       desc:"Espiral, wire-o e capas duras para documentos.",   img:"", tags:["apostila","encadernação"] },
      { nome:"Carimbos",           desc:"Carimbos prontos em poucos minutos.",              img:"", tags:["carimbo"] },
    ]
  },
  sa: { // SEGURANÇA E AUTOMAÇÃO
    descricao: "",
    itens: [
      { nome:"Câmeras de Segurança",    desc:"Instalação e manutenção de câmeras (CFTV).",        img:"", tags:["câmera","cftv","monitoramento"] },
      { nome:"Alarmes",                 desc:"Sistemas de alarme com sensores e central.",        img:"", tags:["alarme","sensor"] },
      { nome:"Fechaduras Eletrônicas",  desc:"Controle de acesso por senha, cartão ou digital.",  img:"", tags:["fechadura","controle de acesso"] },
      { nome:"Portões Automáticos",     desc:"Automatização de portões basculantes e deslizantes.", img:"", tags:["portão","automação"] },
      { nome:"Interfonia e Video Porteiro", desc:"Interfones residenciais e condominiais.",     img:"", tags:["interfone","video porteiro"] },
      { nome:"Cancelas Automáticas",    desc:"Ideal para condomínios e estacionamentos.",         img:"", tags:["cancela","automação"] },
    ]
  }
};
/* ================================================================ */

const grade      = document.getElementById('grade');
const chipsEl    = document.getElementById('chips');
const buscaEl    = document.getElementById('busca');
const descricaoEl= document.getElementById('descricao');
const botoes     = document.querySelectorAll('.tab-btn');
const btnTema    = document.getElementById('btnTema');
const logoImg    = document.getElementById('logoImg');

let abaAtiva = 'cv';

// estado do filtro guardado SEPARADAMENTE para cada categoria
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
  const btn  = document.getElementById('btnTema');
  const logo = document.getElementById('logoImg');

  if (tema === 'claro') {
    raiz.setAttribute('data-tema', 'claro');
    if (logo) logo.src = LOGOS.claro;
    if (btn)  btn.textContent = '☾';                     // clique p/ ir pro escuro
  } else {
    raiz.removeAttribute('data-tema');                    // escuro = padrão do :root
    if (logo) logo.src = LOGOS.escuro;
    if (btn)  btn.textContent = '☀';                     // clique p/ ir pro claro
  }
}

/* aplica o tema salvo ao carregar a página */
document.addEventListener('DOMContentLoaded', function () {
  aplicarTema(localStorage.getItem('tema') || 'escuro');
});

/* ========== FILTROS E ABAS ========== */
function normalizar(s){
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
}

// monta os chips da categoria ativa (cada aba tem os seus)
function montarChips(){
  chipsEl.innerHTML = FILTROS_RAPIDOS[abaAtiva].map(f =>
    `<button class="chip${estado[abaAtiva].chip === f ? ' on' : ''}" data-f="${f}" onclick="toggleChip('${f}')">${f}</button>`
  ).join('');
}

function toggleChip(f){
  const e = estado[abaAtiva];
  e.chip = (e.chip === f) ? null : f; // clica de novo para desligar
  montarChips();
  render();
}

function trocarAba(aba){
  abaAtiva = aba;
  botoes.forEach(b=>{
    b.classList.remove('active-cv','active-gr','active-sa');
    if(b.dataset.aba === aba) b.classList.add(aba === 'cv' ? 'active-cv' : (aba === 'gr' ? 'active-gr' : 'active-sa'));
  });
  // restaura o que o cliente tinha digitado/selecionado NESTA aba
  buscaEl.value = estado[aba].termo;
  montarChips();
  render();
}

function render(){
  const dados = servicos[abaAtiva];
  const e = estado[abaAtiva];
  e.termo = buscaEl.value;
  const termo = normalizar(e.termo.trim());
  const filtro = e.chip ? normalizar(e.chip) : null;

  descricaoEl.textContent = dados.descricao;

  // filtra por: texto digitado E/OU chip selecionado
  const lista = dados.itens.filter(s => {
    const texto = normalizar(s.nome + ' ' + s.desc + ' ' + s.tags.join(' '));
    const bateTermo  = !termo  || texto.includes(termo);
    const bateChip   = !filtro || texto.includes(filtro);
    return bateTermo && bateChip;
  });

  if(!lista.length){
    grade.innerHTML = `<p class="vazio">Nenhum serviço encontrado. 😕<br>Tente outra palavra ou fale conosco pelo WhatsApp.</p>`;
    return;
  }

  grade.innerHTML = lista.map((s,i)=>{
    const msg = encodeURIComponent(`Olá! Vi o panfleto e quero um orçamento de: ${s.nome}.`);
    return `
    <article class="card ${abaAtiva}" style="animation-delay:${i*0.06}s">
      <div class="foto">${s.img ? `<img src="${s.img}" alt="${s.nome}" loading="lazy">` : `<span class="sem-foto">🖼️</span>`}</div>
      <div class="corpo">
        <h3>${s.nome}</h3>
        <p>${s.desc}</p>
        <span class="tags">${s.tags.map(t=>'#'+t).join(' ')}</span>
        <a class="pedir" href="https://wa.me/${WHATSAPP}?text=${msg}" target="_blank">Pedir orçamento</a>
      </div>
    </article>`;
  }).join('');
}

// inicia na primeira aba
trocarAba('cv');