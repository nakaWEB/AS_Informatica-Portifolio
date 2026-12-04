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
  sa: ["camera","cabos","dvr camera","fechadura","automação","manutenção", "impressora","armazenamento","pc","Rack","monitor","porteiro eletronico","impressora"]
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
      { nome: "Uti dos automoveis",                               desc: "Plotagem de veiculos ", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/adesivo carro uti.jpg", tags: ["adesivo", "carro"] },
      { nome: "Adesivo amadeirado",                               desc: "Adesivo impresso com imagem amadeirada para adesivação de portas de vidro", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/adesivo madeirado porta.jpg", tags: ["adesivo", "porta"] },
      { nome: "Acolher - Muniz freire_ES",                        desc: "Adesivo impresso para tampagem da porta e divulgação do local", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/adesivo porta acolher.jpg", tags: ["adesivo", "porta"] },
      { nome: "André Saloto pisicologia - Muniz freire_ES",       desc: "Adesivo impresso para tampagem da porta e divulgação do local", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/adesivo porta pisicologia.jpg", tags: ["adesivo", "porta"] },
      { nome: "Amora - Castelo_ES",                               desc: "Placa em ACM magenta com letras em ACM dourado espelhado, fachada em ACM e adesivos internos", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/fachada amora.jpeg", tags: ["fachada", "acm", "placa", "letra acm"] },
      { nome: "Boutique Cleo - Alegre_ES",                        desc: "placa em ACM preto rasgado com acrílico e iluminação interna e fachada em ACM", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/fachada cleo.jpeg", tags: ["fachada", "placa", "acm", "acm rasgado", "iluminado"] },
      { nome: "Velvete - Rio novo do sul_ES",                     desc: "Fachada em L feita em ACM bege com estrutura metalica e LED neon, letreiro em PVC expandida e muxarabi em ACM amadeirado", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/fachada velvete.jpeg", tags: ["fachada", "personalizado", "acm", "led"] },
      { nome: "Mariar pisicologia - Iúna_ES",                     desc: "Placa em ACM bege com letras em ACM bronze e adesivo jatiado para jonela", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/placa mariar.jpeg", tags: ["placa", "acm", "letra acm"] },
      { nome: "Paulo branco adivocacia - Alegre ES",              desc: "Placa em ACM azul cobalto com letras em adesivo branco e dourado", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/placa paulo branco.jpeg", tags: ["placa", "acm", "letra adesiva"] },
      { nome: "Prateleira sob medida ou padrão",                  desc: "Prateleira de estrutura em metalon 20x20 com MDF fixado com pintura e acabamento", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/prateleira.jpeg", tags: ["marcenaria", "mdf"] },
      { nome: "Paulo branco adivocacia - Alegre ES",              desc: "Totem em ACM azul cobalto rasgado com acrilico e iluminação interna para formar a logo", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/totem paulo branco.jpeg", tags: ["totem", "acm", "acm rasgado", "iluminado"] },
      /*{ nome: "Metal fagundes", desc: "", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/adesivo perfurado metal fagundes.jpg", tags: ["adesivo", "perfurado", "carro"] },*/
      { nome: "Espaço doce infancia",                             desc: "Adesivo perfurado para o vidro traseiro de veiculos sem tampar a visão", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/adesivo perfurado doce infancia.jpg", tags: ["adesivo", "perfurado", "carro"] },
      { nome: "Edgar autopeças - Muniz Freire_ES",                desc: "Placa em ACM azul cobalto e verde sicoob com letras em PVC expandido. Fachada em ACM azul cobalto. Portal em ACM verde sicoob", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/fachada edgar autopeças.jpeg", tags: ["fachada", "placa", "acm", "letra pvc"] },
      { nome: "Cross Piaçu - Piaçu_ES",                           desc: "Faixa de porta para portas de vidro servindo de identificação e segurança", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/faixa deporta cross.jpg", tags: ["adesivo", "faixa de porta"] },
      { nome: "Personal moto mecanica Dadalto - Muniz Freire_ES", desc: "Adesivo impresso para divulgação e privacidade do espaço de trabalho/reuniões", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/adesivo vidre moto mecanica.jpg", tags: ["adesivo", "janela"] },
      { nome: "Casa e casa - Muniz Freire_ES",                    desc: "Letreiro decorativo para localização, divulgação e decoração", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/letreiro constrular.jpeg", tags: ["letreiro", "acm", "letra acm"] },
      { nome: "Letreiro monumental - Trevo de Muniz Freire_ES",   desc: "Reforma das letras danificadas do letreiro monumental do trevo de Muniz Freire_ES", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/letreiro letra caixa.jpg", tags: ["acm", "letra acm", "letreiro monumental", "reforma"] },
      { nome: "Lona com ilhos",                                   desc: "Lona com ilhós e quadro para fixação", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/lona com ilhos.jpg", tags: ["lona", "lona com ilhós"] },
      { nome: "Casa lar - Muniz Freire_ES",                       desc: "Adesivo impresso para papel de parede e aplicação", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/papel de parede.jpg", tags: ["adesivo", "papel de parede"] },
      { nome: "Circo Ribeiro",                                    desc: "iphone feito em ACM adesivado em uma escala maior com flach e fotos internas", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/personalizado telefone circo.jpg", tags: ["personalizado", "acm", "adesivo"] },
      { nome: "Mercado menino Jesus - Menino Jesus_ES",           desc: "Toldo cortina em lona com letras em adesivo para tampagem e divulgação", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/toldo mercado menino.jpg", tags: ["toldo", "toldo cortina", "letra adesiva"] },
      { nome: "Agrocampo Zé da venda - Piaçu_ES",                 desc: "Placa em ACM prata com letra em PVC expandido", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/placa agrocampo zé da venda.jpeg", tags: ["placa", "acm", "letra pvc"] },
      { nome: "Pink 10 - Alegre_ES",                              desc: "Placa em ACM magenta com letras em ACM branco, bordas em adesivo branco e refletores para iluminção noturna", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/placa pink 10 alegre.jpg", tags: ["placa", "acm", "letra acm"] },
      { nome: "Pink 10 - Brejetuba_ES",                           desc: "Plotagem da placa da cliente com adesivo impresso e refletores para iluminção noturna", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/placa pink 10 brejetuba.jpg", tags: ["placa", "adesivo"] },
      { nome: "Farmacia Droga sol - Marataízes_ES",               desc: "Placa da frente em ACM vermelho com letras em PVC expandido e placa da lateral em ACM adesivado com letra em PVC expandido", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/placa droga sol.jpeg", tags: ["placa", "acm", "adesivo", "letra pvc"] },
      { nome: "Fabrica de picole da Tereza - Piaçu_ES",           desc: "Placa em lona impressa com estrutura metalica", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/placa fabrica de picole.jpg", tags: ["placa", "lona"] },
      { nome: "Farmacia Preço popular - Iúna_ES",                 desc: "Reforma de placa em lona com estrutura metalica", img: "IMGs/serviços/COMUNICAÇÃO VISUAL/placa farmacia preço popular.jpeg", tags: ["placa", "lona", "reforma"] },
    ]
  },

  gr: {
    descricao: "",
    itens: [
      { nome: "Papel de parede", desc: "", img: "IMGs/serviços/GRAFICA RAPIDA/adesivo para parede escolar 1.jpg", tags: ["adesivo", "escola",] },
      { nome: "Broche personalizado", desc: "", img: "IMGs/serviços/GRAFICA RAPIDA/broche personalizado - nossa rede.jpg", tags: ["personalizado", "broche"] },
      { nome: "Copo Personalizado aniversario", desc: "", img: "IMGs/serviços/GRAFICA RAPIDA/caneca personalizada 60 anos.jpg", tags: ["personalizado", "copos"] },
      { nome: "Copo Personalizado torcida", desc: "", img: "IMGs/serviços/GRAFICA RAPIDA/caneca personalizada flamengo.jpg", tags: ["personalizado", "copos"] },
      { nome: "xicara perçonalizada", desc: "", img: "IMGs/serviços/GRAFICA RAPIDA/caneca personalizada frase de mãe.jpg", tags: ["personalizado", "copos"] },
      { nome: "Cardapio restalrante e lanchonete", desc: "", img: "IMGs/serviços/GRAFICA RAPIDA/cardapio bm lanchonete.jpg", tags: ["cardapios"] },
      { nome: "Sacolas personalizadas", desc: "", img: "IMGs/serviços/GRAFICA RAPIDA/embalagem personalizada.jpg", tags: ["personalizado", "sacolas"] },
      { nome: "Objeto decorativo em acrílico", desc: "", img: "IMGs/serviços/GRAFICA RAPIDA/enfeite acrilica jesus maria jose.jpg", tags: ["decoração", "acrílico"] },
      { nome: "Objeto decorativo em acrílico", desc: "", img: "IMGs/serviços/GRAFICA RAPIDA/enfeite em acrílica E.K.jpg", tags: ["decoração", "acrílico"] },
      { nome: "Gravura em madeira e MDF", desc: "", img: "IMGs/serviços/GRAFICA RAPIDA/gravura em madeira de pinos.jpg", tags: ["personalizado", "gravura"] },
      { nome: "Medalhas em acrílico", desc: "", img: "IMGs/serviços/GRAFICA RAPIDA/medalha rose.jpg", tags: ["medalha", "acrílico"] },
      { nome: "Placa em ACM adesivado", desc: "", img: "IMGs/serviços/GRAFICA RAPIDA/placa acm adesivado-hitoria de famillia.jpg", tags: ["placa", "acm", "adesivo"] },
      { nome: "Pulceiras personalizadas para eventos", desc: "", img: "IMGs/serviços/GRAFICA RAPIDA/pulceira personalizada.jpg", tags: ["personalizado", "pulceira", "evento"] },
      { nome: "Adesivação de tonel", desc: "", img: "IMGs/serviços/GRAFICA RAPIDA/tonel adesivado.jpg", tags: ["adesivo"] },
    ]
  },
  sa: {
    descricao: "",
    itens: [
      { nome: "Cabo coaxial para cameras", desc: "", img: "IMGs/serviços/SEGURANÇA E AUTOMAÇÃO/cabo coaxial.jpg",                  tags: ["camera","cabos"] },
      { nome: "Cameras Bullet", desc: "", img: "IMGs/serviços/SEGURANÇA E AUTOMAÇÃO/camera bullet.jpg",                 tags: ["camera"] },
      { nome: "Gravador Dvr", desc: "Dvr Gravador Intelbras 4, 8 ou16 Canais Hd ou Full Hd", img: "IMGs/serviços/SEGURANÇA E AUTOMAÇÃO/dvr intelbras.jpg",                 tags: ["camera","dvr camera"] },
      { nome: "Fechadura eletronica", desc: "", img: "IMGs/serviços/SEGURANÇA E AUTOMAÇÃO/fechadura eletronica.jpg",          tags: ["fechadura","automação"] },
      { nome: "Disco Rígido Hd 1tb", desc: "", img: "IMGs/serviços/SEGURANÇA E AUTOMAÇÃO/hd 1t.jpg",                         tags: ["camera","armazenamento","pc"] },
      { nome: "Mini Rack Montado MRM 337", desc: "Gabinete compacto de parede já montado, feito para organizar e proteger poucos equipamentos de rede, telecom e CFTV (como switches, DVRs, NVRs e roteadores) em pequenos projetos", img: "IMGs/serviços/SEGURANÇA E AUTOMAÇÃO/Mini Rack Montado Mrm 337.jpg",     tags: ["camera","Rack"] },
      { nome: "Monitor Tela Led 15.5", desc: "", img: "IMGs/serviços/SEGURANÇA E AUTOMAÇÃO/monitor cameras.jpg",               tags: ["camera","monitor","pc"] },
      { nome: "Porteiro eletronico", desc: "", img: "IMGs/serviços/SEGURANÇA E AUTOMAÇÃO/porteiro eletronico 2 pontos.jpg",  tags: ["porteiro eletronico","automação"] },
      { nome: "Manutenção de computadores/notboocks", desc: "", img: "IMGs/serviços/SEGURANÇA E AUTOMAÇÃO/manutenção pc.jpg",                 tags: ["pc","manutenção"] },
      { nome: "Manutenção de impressoras", desc: "", img: "IMGs/serviços/SEGURANÇA E AUTOMAÇÃO/manutenção impressora.jpg",         tags: ["manutenção", "impressora"] },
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