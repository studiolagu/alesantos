/* ==========================================================
   CONFIGURAÇÃO DO CLOUDINARY — edite apenas estas 2 linhas
   ========================================================== */
const CLOUD_NAME = "tajfoj84"; // troque pelo seu cloud_name se necessário
const CLOUD_FOLDER = "";       // ex: "ale-santos/" (deixe "" se subir direto na raiz)

/**
 * Gera URL otimizada do Cloudinary (WebP/AVIF automático + compressão + redimensionamento)
 * @param {string} file - nome do arquivo no Cloudinary (ex: "hero.webp")
 * @param {number} [width] - largura máxima em pixels (opcional)
 */
const cld = (file, width) => {
  const params = width ? `f_auto,q_auto,w_${width}` : "f_auto,q_auto";
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${params}/${CLOUD_FOLDER}${file}`;
};

/* ==========================================================
   CONFIGURAÇÃO CENTRAL — edite aqui para personalizar o site.
   ========================================================== */
window.SITE = {
  brand: "Ale Santos",
  brandFull: "Ale Santos Fotografias",
  logo: "img/logo-light.png",      // logo claro para o tema escuro
  logoLight: "img/logo-light.png",
  favicon: "img/favicon.png",

  /* PLACEHOLDER: substitua pela frase escolhida pelo Ale Santos */
  heroHeadline: "Mais do que fotografias, <em>histórias </em> que merecem ser lembradas.",
  tagline: "Fotografia autoral com contraste, sensibilidade e verdade.",

  city: "Lages",
  state: "SC",
  region: "Lages e Serra Catarinense",
  serviceArea: "Registrando histórias por todo o Brasil.",

  contact: {
    whatsapp: "5549998130769",
    whatsappLabel: "(49) 99813-0769",
    instagram: "alesantosfotografias",
    /* PLACEHOLDER: cole aqui o link exato da Área do Cliente (Alboom Proof) */
    // clientAreaUrl: "https://alboomproof.com/"
  },

  /* Tema Escuro (Dark Mode) — alto contraste e sombras */
  colors: {
    bg: "#0b0b0d",
    surface: "#141417",
    ink: "#f3f1ed",
    muted: "#9e9a92",
    accent: "#c8b79f"
  },

  /* Ordem de prioridade dos serviços (portfólio + formulário) */
  categories: [
    { id: "casamento", label: "Casamento", short: "Casamento", formLabel: "Casamento" },
    { id: "15anos", label: "Aniversário de 15 anos", short: "15 Anos", formLabel: "Aniversário de 15 anos" },
    { id: "externos", label: "Pré-wedding e Casal", short: "Pré-wedding & Casal", formLabel: "Pré-wedding e Casal" },
    { id: "formatura", label: "Recepção de Formatura", short: "Formatura", formLabel: "Recepção de Formatura" },
    { id: "ensaios", label: "Ensaios: Gestante, Feminino e Corporativo", short: "Ensaios", formLabel: "Ensaios (Gestante, Feminino e Corporativo)" }
  ],

  heroImage: cld("hero.webp", 1920),
  heroImageMobile: cld("hero-m.webp", 1080),
  heroPosition: "center 55%",
  heroPositionMobile: "45% center",
  aboutImage: cld("retrato_ale.jpg", 900),

  /* Portfólio na ordem de prioridade dos serviços */
  portfolio: [
    {
      cat: "casamento",
      featured: true,
      title: "Casamento",
      subtitle: "Cerimônia, emoção e celebração com contraste e verdade",
      src: "img/casamento-noite.webp",
      thumb: "img/casamento-noite-thumb.webp"
    },
    {
      cat: "15anos",
      featured: true,
      title: "Aniversário de 15 anos",
      subtitle: "Retratos marcantes e cobertura completa da noite",
      src: "img/debutante.webp",
      thumb: "img/debutante-thumb.webp"
    },
    {
      cat: "externos",
      featured: true,
      title: "Externos & Pré-wedding",
      subtitle: "Ensaios ao ar livre com luz natural e direção leve",
      src: "img/pinheiral.webp",
      thumb: "img/pinheiral-thumb.webp"
    },
    {
      cat: "formatura",
      featured: true,
      title: "Recepção de Formatura",
      subtitle: "A energia da conquista registrada nos mínimos detalhes",
      src: "img/svc-eventos.webp",
      thumb: "img/svc-eventos.webp"
    },
    {
      cat: "ensaios",
      featured: true,
      title: "Gestante, Feminino & Corporativo",
      subtitle: "Retratos autorais que valorizam sua essência",
      src: "img/gestante.webp",
      thumb: "img/gestante-thumb.webp"
    },
    {
      cat: "casamento",
      featured: true,
      title: "Casamento ao Ar Livre",
      subtitle: "Detalhes que transformam o grande dia em memória",
      src: "img/casamento-arco.webp",
      thumb: "img/casamento-arco-thumb.webp"
    },
    /* Fotos adicionais exibidas ao filtrar por categoria */
    {
      cat: "casamento",
      featured: false,
      title: "Noivos na Cidade",
      subtitle: "Casamento",
      src: "img/casal-rua.webp",
      thumb: "img/casal-rua-thumb.webp"
    },
    {
      cat: "casamento",
      featured: false,
      title: "Abraço dos Noivos",
      subtitle: "Casamento",
      src: "img/casamento-abraco.webp",
      thumb: "img/casamento-abraco-thumb.webp"
    },
    {
      cat: "externos",
      featured: false,
      title: "Ensaio com Sparkler",
      subtitle: "Ensaios Externos e Pré-wedding",
      src: "img/sparkler.webp",
      thumb: "img/sparkler-thumb.webp"
    },
    {
      cat: "externos",
      featured: false,
      title: "Ensaio com Cavalos",
      subtitle: "Ensaios Externos e Pré-wedding",
      src: "img/cavalos.webp",
      thumb: "img/cavalos-thumb.webp"
    },
    {
      cat: "ensaios",
      featured: false,
      title: "Ensaio Feminino",
      subtitle: "Ensaios: Gestante, Feminino e Corporativo",
      src: "img/vestido-verde.webp",
      thumb: "img/vestido-verde-thumb.webp"
    },
    {
      cat: "ensaios",
      featured: false,
      title: "Retrato Corporativo",
      subtitle: "Ensaios: Gestante, Feminino e Corporativo",
      src: "img/svc-retratos.webp",
      thumb: "img/svc-retratos.webp"
    },
    {
      cat: "15anos",
      featured: false,
      title: "Aniversário de 15 anos",
      subtitle: "Retratos marcantes e cobertura completa da noite",
      src: "img/15anos1.jpg",
      thumb: "img/15anos1.jpg"
    },
     {
      cat: "15anos",
      featured: false,
      title: "Aniversário de 15 anos",
      subtitle: "Retratos marcantes e cobertura completa da noite",
      src: "img/15anos2.jpg",
      thumb: "img/15anos2.jpg"
    },
   {
      cat: "15anos",
      featured: false,
      title: "Aniversário de 15 anos",
      subtitle: "Retratos marcantes e cobertura completa da noite",
      src: "img/15anos3.jpg",
      thumb: "img/15anos3.jpg"
    },
  ]
};
