/* ================================================================
   CONFIGURAÇÕES
   ================================================================ */

const WHATSAPP = "5528999232788";

const LOGOS = {
  escuro: "./IMGs/CUSTOM/logo whith.png",
  claro: "./IMGs/CUSTOM/logo black.png"
};

const FILTROS_RAPIDOS = {
  cv: [
    "adesivo",
    "carro",
    "porta",
    "fachada",
    "ACM",
    "placa",
    "letra ACM",
    "ACM rasgado",
    "iluminado",
    "personalizado",
    "LED",
    "letra adesiva",
    "marcenaria",
    "MDF",
    "totem",
    "perfurado",
    "letra PVC",
    "faixa de porta",
    "janela",
    "letreiro",
    "letreiro monumental",
    "lona",
    "lona com ilhós",
    "papel de parede",
    "toldo",
    "toldo cortina",
    "reforma"
  ],

  gr: [
    "adesivo",
    "escola",
    "personalizado",
    "broche",
    "copos",
    "cardápios",
    "sacolas",
    "decoração",
    "acrílico",
    "gravura",
    "medalha",
    "placa",
    "ACM",
    "pulseira",
    "evento"
  ],

  sa: [
    "câmera",
    "cabos",
    "DVR",
    "fechadura",
    "automação",
    "manutenção",
    "impressora",
    "armazenamento",
    "PC",
    "rack",
    "monitor",
    "porteiro eletrônico"
  ]
};

const servicos = {
  cv: {
    descricao: "Soluções personalizadas em comunicação visual para empresas, eventos e projetos diversos.",
    itens: [
      {
        nome: "UTI dos automóveis",
        desc: "Plotagem de veículos.",
        img: "IMGs/serviços/COMUNICAÇÃO VISUAL/adesivo carro uti.jpg",
        tags: ["adesivo", "carro"]
      },
      {
        nome: "Adesivo amadeirado",
        desc: "Adesivo impresso com imagem amadeirada para aplicação em portas de vidro.",
        img: "IMGs/serviços/COMUNICAÇÃO VISUAL/adesivo madeirado porta.jpg",
        tags: ["adesivo", "porta"]
      },
      {
        nome: "Acolher – Muniz Freire – ES",
        desc: "Adesivo impresso para cobertura da porta e divulgação do local.",
        img: "IMGs/serviços/COMUNICAÇÃO VISUAL/adesivo porta acolher.jpg",
        tags: ["adesivo", "porta"]
      },
      {
        nome: "André Saloto Psicologia – Muniz Freire – ES",
        desc: "Adesivo impresso para cobertura da porta e divulgação do local.",
        img: "IMGs/serviços/COMUNICAÇÃO VISUAL/adesivo porta pisicologia.jpg",
        tags: ["adesivo", "porta"]
      },
      {
        nome: "Amora – Castelo – ES",
        desc: "Placa em ACM magenta com letras em ACM dourado espelhado, fachada em ACM e adesivos internos.",
        img: "IMGs/serviços/COMUNICAÇÃO VISUAL/fachada amora.jpeg",
        tags: ["fachada", "ACM", "placa", "letra ACM"]
      },
      {
        nome: "Boutique Cleo – Alegre – ES",
        desc: "Placa em ACM preto rasgado com acrílico e iluminação interna, além de fachada em ACM.",
        img: "IMGs/serviços/COMUNICAÇÃO VISUAL/fachada cleo.jpeg",
        tags: ["fachada", "placa", "ACM", "ACM rasgado", "iluminado"]
      },
      {
        nome: "Velvete – Rio Novo do Sul – ES",
        desc: "Fachada em L feita em ACM bege, com estrutura metálica, LED neon, letreiro em PVC expandido e muxarabi em ACM amadeirado.",
        img: "IMGs/serviços/COMUNICAÇÃO VISUAL/fachada velvete.jpeg",
        tags: ["fachada", "personalizado", "ACM", "LED"]
      },
      {
        nome: "Mariar Psicologia – Iúna – ES",
        desc: "Placa em ACM bege com letras em ACM bronze e adesivo jateado para janela.",
        img: "IMGs/serviços/COMUNICAÇÃO VISUAL/placa mariar.jpeg",
        tags: ["placa", "ACM", "letra ACM"]
      },
      {
        nome: "Paulo Branco Advocacia – Alegre – ES",
        desc: "Placa em ACM azul-cobalto com letras em adesivo branco e dourado.",
        img: "IMGs/serviços/COMUNICAÇÃO VISUAL/placa paulo branco.jpeg",
        tags: ["placa", "ACM", "letra adesiva"]
      },
      {
        nome: "Prateleira sob medida ou padrão",
        desc: "Prateleira com estrutura em metalon 20 × 20, MDF fixado, pintura e acabamento.",
        img: "IMGs/serviços/COMUNICAÇÃO VISUAL/prateleira.jpeg",
        tags: ["marcenaria", "MDF"]
      },
      {
        nome: "Totem Paulo Branco Advocacia – Alegre – ES",
        desc: "Totem em ACM azul-cobalto rasgado, com acrílico e iluminação interna para formar a logo.",
        img: "IMGs/serviços/COMUNICAÇÃO VISUAL/totem paulo branco.jpeg",
        tags: ["totem", "ACM", "ACM rasgado", "iluminado"]
      },
      {
        nome: "Espaço Doce Infância",
        desc: "Adesivo perfurado para o vidro traseiro de veículos, sem bloquear a visão.",
        img: "IMGs/serviços/COMUNICAÇÃO VISUAL/adesivo perfurado doce infancia.jpg",
        tags: ["adesivo", "perfurado", "carro"]
      },
      {
        nome: "Edgar Autopeças – Muniz Freire – ES",
        desc: "Placa em ACM azul-cobalto e verde Sicoob com letras em PVC expandido. Fachada e portal em ACM.",
        img: "IMGs/serviços/COMUNICAÇÃO VISUAL/fachada edgar autopeças.jpeg",
        tags: ["fachada", "placa", "ACM", "letra PVC"]
      },
      {
        nome: "Cross Piaçu – Piaçu – ES",
        desc: "Faixa de porta para portas de vidro, servindo para identificação e segurança.",
        img: "IMGs/serviços/COMUNICAÇÃO VISUAL/faixa deporta cross.jpg",
        tags: ["adesivo", "faixa de porta"]
      },
      {
        nome: "Personal Moto Mecânica Dadalto – Muniz Freire – ES",
        desc: "Adesivo impresso para divulgação e privacidade do espaço de trabalho e reuniões.",
        img: "IMGs/serviços/COMUNICAÇÃO VISUAL/adesivo vidre moto mecanica.jpg",
        tags: ["adesivo", "janela"]
      },
      {
        nome: "Casa e Casa – Muniz Freire – ES",
        desc: "Letreiro decorativo para localização, divulgação e decoração.",
        img: "IMGs/serviços/COMUNICAÇÃO VISUAL/letreiro constrular.jpeg",
        tags: ["letreiro", "ACM", "letra ACM"]
      },
      {
        nome: "Letreiro monumental – Trevo de Muniz Freire – ES",
        desc: "Reforma das letras danificadas do letreiro monumental do trevo de Muniz Freire.",
        img: "IMGs/serviços/COMUNICAÇÃO VISUAL/letreiro letra caixa.jpg",
        tags: ["ACM", "letra ACM", "letreiro monumental", "reforma"]
      },
      {
        nome: "Lona com ilhós",
        desc: "Lona com ilhós e quadro para fixação.",
        img: "IMGs/serviços/COMUNICAÇÃO VISUAL/lona com ilhos.jpg",
        tags: ["lona", "lona com ilhós"]
      },
      {
        nome: "Casa Lar – Muniz Freire – ES",
        desc: "Adesivo impresso para papel de parede, incluindo aplicação.",
        img: "IMGs/serviços/COMUNICAÇÃO VISUAL/papel de parede.jpg",
        tags: ["adesivo", "papel de parede"]
      },
      {
        nome: "Telefone personalizado – Circo Ribeiro",
        desc: "Telefone feito em ACM adesivado, em escala ampliada, com flash e fotos internas.",
        img: "IMGs/serviços/COMUNICAÇÃO VISUAL/personalizado telefone circo.jpg",
        tags: ["personalizado", "ACM", "adesivo"]
      },
      {
        nome: "Mercado Menino Jesus – Menino Jesus – ES",
        desc: "Toldo cortina em lona com letras em adesivo para cobertura e divulgação.",
        img: "IMGs/serviços/COMUNICAÇÃO VISUAL/toldo mercado menino.jpg",
        tags: ["toldo", "toldo cortina", "letra adesiva"]
      },
      {
        nome: "Agrocampo Zé da Venda – Piaçu – ES",
        desc: "Placa em ACM prata com letra em PVC expandido.",
        img: "IMGs/serviços/COMUNICAÇÃO VISUAL/placa agrocampo zé da venda.jpeg",
        tags: ["placa", "ACM", "letra PVC"]
      },
      {
        nome: "Pink 10 – Alegre – ES",
        desc: "Placa em ACM magenta com letras em ACM branco, bordas em adesivo branco e refletores para iluminação noturna.",
        img: "IMGs/serviços/COMUNICAÇÃO VISUAL/placa pink 10 alegre.jpg",
        tags: ["placa", "ACM", "letra ACM"]
      },
      {
        nome: "Pink 10 – Brejetuba – ES",
        desc: "Plotagem da placa da cliente com adesivo impresso e refletores para iluminação noturna.",
        img: "IMGs/serviços/COMUNICAÇÃO VISUAL/placa pink 10 brejetuba.jpg",
        tags: ["placa", "adesivo"]
      },
      {
        nome: "Farmácia Droga Sol – Marataízes – ES",
        desc: "Placa frontal em ACM vermelho com letras em PVC expandido e placa lateral em ACM adesivado.",
        img: "IMGs/serviços/COMUNICAÇÃO VISUAL/placa droga sol.jpeg",
        tags: ["placa", "ACM", "adesivo", "letra PVC"]
      },
      {
        nome: "Fábrica de Picolé da Tereza – Piaçu – ES",
        desc: "Placa em lona impressa com estrutura metálica.",
        img: "IMGs/serviços/COMUNICAÇÃO VISUAL/placa fabrica de picole.jpg",
        tags: ["placa", "lona"]
      },
      {
        nome: "Farmácia Preço Popular – Iúna – ES",
        desc: "Reforma de placa em lona com estrutura metálica.",
        img: "IMGs/serviços/COMUNICAÇÃO VISUAL/placa farmacia preço popular.jpeg",
        tags: ["placa", "lona", "reforma"]
      }
    ]
  },

  gr: {
    descricao: "Materiais personalizados para empresas, escolas, eventos e ocasiões especiais.",
    itens: [
      {
        nome: "Papel de parede escolar",
        desc: "Papel de parede personalizado para ambientes escolares.",
        img: "IMGs/serviços/GRAFICA RAPIDA/adesivo para parede escolar 1.jpg",
        tags: ["adesivo", "escola"]
      },
      {
        nome: "Broche personalizado",
        desc: "Broches personalizados para eventos, empresas e instituições.",
        img: "IMGs/serviços/GRAFICA RAPIDA/broche personalizado - nossa rede.jpg",
        tags: ["personalizado", "broche"]
      },
      {
        nome: "Copo personalizado para aniversário",
        desc: "Copos personalizados para aniversários e comemorações.",
        img: "IMGs/serviços/GRAFICA RAPIDA/caneca personalizada 60 anos.jpg",
        tags: ["personalizado", "copos"]
      },
      {
        nome: "Copo personalizado para torcida",
        desc: "Copos personalizados para torcidas e eventos esportivos.",
        img: "IMGs/serviços/GRAFICA RAPIDA/caneca personalizada flamengo.jpg",
        tags: ["personalizado", "copos"]
      },
      {
        nome: "Xícara personalizada",
        desc: "Xícaras personalizadas para presentes e ocasiões especiais.",
        img: "IMGs/serviços/GRAFICA RAPIDA/caneca personalizada frase de mãe.jpg",
        tags: ["personalizado", "copos"]
      },
      {
        nome: "Cardápio para restaurante e lanchonete",
        desc: "Cardápios personalizados para restaurantes, lanchonetes e comércios.",
        img: "IMGs/serviços/GRAFICA RAPIDA/cardapio bm lanchonete.jpg",
        tags: ["cardápios"]
      },
      {
        nome: "Sacolas personalizadas",
        desc: "Sacolas personalizadas para divulgação e valorização da sua marca.",
        img: "IMGs/serviços/GRAFICA RAPIDA/embalagem personalizada.jpg",
        tags: ["personalizado", "sacolas"]
      },
      {
        nome: "Objeto decorativo em acrílico",
        desc: "Peças decorativas personalizadas em acrílico.",
        img: "IMGs/serviços/GRAFICA RAPIDA/enfeite acrilica jesus maria jose.jpg",
        tags: ["decoração", "acrílico"]
      },
      {
        nome: "Objeto decorativo em acrílico",
        desc: "Peças decorativas personalizadas em acrílico.",
        img: "IMGs/serviços/GRAFICA RAPIDA/enfeite em acrílica E.K.jpg",
        tags: ["decoração", "acrílico"]
      },
      {
        nome: "Gravura em madeira e MDF",
        desc: "Gravuras personalizadas em madeira e MDF.",
        img: "IMGs/serviços/GRAFICA RAPIDA/gravura em madeira de pinos.jpg",
        tags: ["personalizado", "gravura"]
      },
      {
        nome: "Medalhas em acrílico",
        desc: "Medalhas personalizadas em acrílico para eventos e premiações.",
        img: "IMGs/serviços/GRAFICA RAPIDA/medalha rose.jpg",
        tags: ["medalha", "acrílico"]
      },
      {
        nome: "Placa em ACM adesivado",
        desc: "Placas personalizadas em ACM com aplicação de adesivo.",
        img: "IMGs/serviços/GRAFICA RAPIDA/placa acm adesivado-hitoria de famillia.jpg",
        tags: ["placa", "ACM", "adesivo"]
      },
      {
        nome: "Pulseiras personalizadas para eventos",
        desc: "Pulseiras personalizadas para eventos, festas e comemorações.",
        img: "IMGs/serviços/GRAFICA RAPIDA/pulceira personalizada.jpg",
        tags: ["personalizado", "pulseira", "evento"]
      },
      {
        nome: "Adesivação de tonel",
        desc: "Adesivação personalizada de tonéis para eventos e divulgação.",
        img: "IMGs/serviços/GRAFICA RAPIDA/tonel adesivado.jpg",
        tags: ["adesivo"]
      }
    ]
  },

  sa: {
    descricao: "Soluções em segurança eletrônica, automação, manutenção e organização de equipamentos.",
    itens: [
      {
        nome: "Cabo coaxial para câmeras",
        desc: "Cabo coaxial para instalação de sistemas de CFTV.",
        img: "IMGs/serviços/SEGURANÇA E AUTOMAÇÃO/cabo coaxial.jpg",
        tags: ["câmera", "cabos"]
      },
      {
        nome: "Câmeras Bullet",
        desc: "Câmeras Bullet para monitoramento e segurança.",
        img: "IMGs/serviços/SEGURANÇA E AUTOMAÇÃO/camera bullet.jpg",
        tags: ["câmera"]
      },
      {
        nome: "Gravador DVR",
        desc: "DVR Intelbras com opções de 4, 8 ou 16 canais, em HD ou Full HD.",
        img: "IMGs/serviços/SEGURANÇA E AUTOMAÇÃO/dvr intelbras.jpg",
        tags: ["câmera", "DVR"]
      },
      {
        nome: "Fechadura eletrônica",
        desc: "Fechaduras eletrônicas para maior praticidade e segurança.",
        img: "IMGs/serviços/SEGURANÇA E AUTOMAÇÃO/fechadura eletronica.jpg",
        tags: ["fechadura", "automação"]
      },
      {
        nome: "Disco rígido HD de 1 TB",
        desc: "Armazenamento para computadores e sistemas de monitoramento.",
        img: "IMGs/serviços/SEGURANÇA E AUTOMAÇÃO/hd 1t.jpg",
        tags: ["câmera", "armazenamento", "PC"]
      },
      {
        nome: "Mini rack montado MRM 337",
        desc: "Gabinete compacto de parede para organizar e proteger equipamentos de rede, telecomunicações e CFTV.",
        img: "IMGs/serviços/SEGURANÇA E AUTOMAÇÃO/Mini Rack Montado Mrm 337.jpg",
        tags: ["câmera", "rack"]
      },
      {
        nome: "Monitor LED de 15,5 polegadas",
        desc: "Monitor para computadores e sistemas de monitoramento.",
        img: "IMGs/serviços/SEGURANÇA E AUTOMAÇÃO/monitor cameras.jpg",
        tags: ["câmera", "monitor", "PC"]
      },
      {
        nome: "Porteiro eletrônico",
        desc: "Porteiro eletrônico para comunicação e controle de acesso.",
        img: "IMGs/serviços/SEGURANÇA E AUTOMAÇÃO/porteiro eletronico 2 pontos.jpg",
        tags: ["porteiro eletrônico", "automação"]
      },
      {
        nome: "Manutenção de computadores e notebooks",
        desc: "Manutenção preventiva e corretiva de computadores e notebooks.",
        img: "IMGs/serviços/SEGURANÇA E AUTOMAÇÃO/manutenção pc.jpg",
        tags: ["PC", "manutenção"]
      },
      {
        nome: "Manutenção de impressoras",
        desc: "Manutenção preventiva e corretiva de impressoras.",
        img: "IMGs/serviços/SEGURANÇA E AUTOMAÇÃO/manutenção impressora.jpg",
        tags: ["manutenção", "impressora"]
      }
    ]
  }
};

/* ================================================================
   ESTADO DA APLICAÇÃO
   ================================================================ */

let abaAtiva = "cv";

const estado = {
  cv: { termo: "", chip: null },
  gr: { termo: "", chip: null },
  sa: { termo: "", chip: null }
};

let grade;
let chipsEl;
let buscaEl;
let descricaoEl;
let botoes;
let btnTema;
let filtroToggle;

/* ================================================================
   FUNÇÕES AUXILIARES
   ================================================================ */

function normalizar(texto = "") {
  return String(texto)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function escaparHTML(texto = "") {
  return String(texto).replace(/[&<>"']/g, caractere => ({
    "&": "&",
    "<": "<",
    ">": ">",
    '"': "&quot;",
    "'": "&#039;"
  }[caractere]));
}

function escaparAtributo(texto = "") {
  return escaparHTML(texto);
}

/* ================================================================
   TEMA
   ================================================================ */

function alternarTema() {
  const temaAtual =
    document.documentElement.getAttribute("data-tema") === "claro"
      ? "claro"
      : "escuro";

  const proximoTema = temaAtual === "claro" ? "escuro" : "claro";

  localStorage.setItem("tema", proximoTema);
  aplicarTema(proximoTema);
}

function aplicarTema(tema) {
  const raiz = document.documentElement;

  if (tema === "claro") {
    raiz.setAttribute("data-tema", "claro");

    if (document.getElementById("logoImg")) {
      document.getElementById("logoImg").src = LOGOS.claro;
    }

    if (btnTema) {
      btnTema.textContent = "☾";
      btnTema.setAttribute("aria-label", "Ativar tema escuro");
    }
  } else {
    raiz.removeAttribute("data-tema");

    if (document.getElementById("logoImg")) {
      document.getElementById("logoImg").src = LOGOS.escuro;
    }

    if (btnTema) {
      btnTema.textContent = "☀";
      btnTema.setAttribute("aria-label", "Ativar tema claro");
    }
  }
}

/* ================================================================
   FILTROS
   ================================================================ */

function montarChips() {
  const filtros = FILTROS_RAPIDOS[abaAtiva];
  const filtroSelecionado = estado[abaAtiva].chip;

  chipsEl.innerHTML = filtros.map(filtro => {
    const ativo = filtroSelecionado === filtro;

    return `
      <button
        class="chip${ativo ? " on" : ""}"
        type="button"
        data-filtro="${escaparAtributo(filtro)}"
        aria-pressed="${ativo}"
      >
        ${escaparHTML(filtro)}
      </button>
    `;
  }).join("");
}

function toggleChip(filtro) {
  const estadoAtual = estado[abaAtiva];

  estadoAtual.chip =
    estadoAtual.chip === filtro
      ? null
      : filtro;

  montarChips();
  render();
}

function alternarFiltros() {
  const aberto = chipsEl.classList.toggle("aberto");

  filtroToggle.classList.toggle("ativo", aberto);
  filtroToggle.setAttribute("aria-expanded", String(aberto));
}

/* ================================================================
   ABAS
   ================================================================ */

function trocarAba(aba) {
  abaAtiva = aba;

  botoes.forEach(botao => {
    const ativa = botao.dataset.aba === aba;

    botao.classList.remove(
      "active-cv",
      "active-gr",
      "active-sa"
    );

    botao.setAttribute("aria-selected", String(ativa));

    if (ativa) {
      botao.classList.add(`active-${aba}`);
    }
  });

  buscaEl.value = estado[aba].termo;

  montarChips();
  render();
}

/* ================================================================
   RENDERIZAÇÃO DOS SERVIÇOS
   ================================================================ */

function render() {
  const dados = servicos[abaAtiva];
  const estadoAtual = estado[abaAtiva];

  estadoAtual.termo = buscaEl.value;

  const termo = normalizar(estadoAtual.termo.trim());
  const filtro = estadoAtual.chip
    ? normalizar(estadoAtual.chip)
    : null;

  descricaoEl.textContent = dados.descricao;

  const lista = dados.itens.filter(servico => {
    const texto = normalizar(
      `${servico.nome} ${servico.desc} ${servico.tags.join(" ")}`
    );

    const correspondeAoTermo =
      !termo || texto.includes(termo);

    const correspondeAoFiltro =
      !filtro || texto.includes(filtro);

    return correspondeAoTermo && correspondeAoFiltro;
  });

  if (!lista.length) {
    grade.innerHTML = `
      <p class="vazio">
        Nenhum serviço encontrado.<br>
        Tente outra palavra ou fale conosco pelo WhatsApp.
      </p>
    `;
    return;
  }

  grade.innerHTML = lista.map((servico, indice) => {
    const mensagem = encodeURIComponent(
      `Olá! Encontrei o site da AS Informática e gostaria de solicitar um orçamento para: ${servico.nome}.`
    );

    const nome = escaparHTML(servico.nome);
    const descricao = escaparHTML(servico.desc);
    const imagem = escaparAtributo(servico.img);

    const tags = servico.tags
      .map(tag => `#${escaparHTML(tag)}`)
      .join(" ");

    return `
      <article
        class="card ${abaAtiva}"
        style="animation-delay:${indice * 0.06}s"
      >
        <div class="foto">
          ${
            servico.img
              ? `
                <img
                  src="${imagem}"
                  alt="${escaparAtributo(servico.nome)}"
                  loading="lazy"
                  onerror="this.style.display='none'; this.nextElementSibling.hidden=false;"
                >
                <span class="sem-foto" hidden aria-label="Imagem indisponível">
                  Imagem indisponível
                </span>
              `
              : `
                <span class="sem-foto">
                  Imagem indisponível
                </span>
              `
          }
        </div>

        <div class="corpo">
          <h3>${nome}</h3>
          <p>${descricao}</p>
          <span class="tags">${tags}</span>

          <a
            class="pedir"
            href="https://wa.me/${WHATSAPP}?text=${mensagem}"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Solicitar orçamento para ${escaparAtributo(servico.nome)}"
          >
            Solicitar orçamento
          </a>
        </div>
      </article>
    `;
  }).join("");
}

/* ================================================================
   INICIALIZAÇÃO
   ================================================================ */

document.addEventListener("DOMContentLoaded", () => {
  grade = document.getElementById("grade");
  chipsEl = document.getElementById("chips");
  buscaEl = document.getElementById("busca");
  descricaoEl = document.getElementById("descricao");
  botoes = document.querySelectorAll(".tab-btn");
  btnTema = document.getElementById("btnTema");
  filtroToggle = document.querySelector(".filtro-toggle");

  btnTema.addEventListener("click", alternarTema);

  filtroToggle.addEventListener("click", alternarFiltros);

  buscaEl.addEventListener("input", render);

  botoes.forEach(botao => {
    botao.addEventListener("click", () => {
      trocarAba(botao.dataset.aba);
    });
  });

  chipsEl.addEventListener("click", evento => {
    const botao = evento.target.closest("[data-filtro]");

    if (!botao) {
      return;
    }

    toggleChip(botao.dataset.filtro);
  });

  document.getElementById("anoAtual").textContent =
    new Date().getFullYear();

  aplicarTema(localStorage.getItem("tema") || "escuro");
  trocarAba("cv");
});