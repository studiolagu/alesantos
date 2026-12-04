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
  const params = width
    ? `f_auto,q_auto:eco,w_${width},c_limit`
    : "f_auto,q_auto:eco";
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
      src: cld("casamento-noite.webp", 1280),
      thumb: cld("casamento-noite.webp", 800)
    },
    {
      cat: "15anos",
      featured: true,
      title: "Aniversário de 15 anos",
      subtitle: "Retratos marcantes e cobertura completa da noite",
      src: cld("15anos1.jpg", 1280),
      thumb: cld("15anos1.jpg", 600)
    },
    {
      cat: "externos",
      featured: true,
      title: "Externos & Pré-wedding",
      subtitle: "Ensaios ao ar livre com luz natural e direção leve",
      src: cld("pinheiral.webp", 1280),
      thumb: cld("pinheiral.webp", 600)
    },
    {
      cat: "formatura",
      featured: true,
      title: "Recepção de Formatura",
      subtitle: "A energia da conquista registrada nos mínimos detalhes",
      src: cld("15063fc9-da9c-47a7-9f62-25336d1efa58.jpg", 1280),
      thumb: cld("15063fc9-da9c-47a7-9f62-25336d1efa58.jpg", 600)
    },
    {
      cat: "ensaios",
      featured: true,
      title: "Gestante, Feminino & Corporativo",
      subtitle: "Retratos autorais que valorizam sua essência",
      src: cld("gestante.webp", 1280),
      thumb: cld("gestante.webp", 600)
    },
    {
      cat: "casamento",
      featured: true,
      title: "Casamento ao Ar Livre",
      subtitle: "Detalhes que transformam o grande dia em memória",
      src: cld("casamento-arco.webp", 1280),
      thumb: cld("casamento-arco.webp", 600)
    },
    /* Fotos adicionais exibidas ao filtrar por categoria */
    {
      cat: "casamento",
      featured: false,
      title: "Noivos na Cidade",
      subtitle: "Casamento",
      src: cld("casal-rua.webp", 12800),
      thumb: cld("casal-rua.webp", 600)
    },
    {
      cat: "casamento",
      featured: false,
      title: "Abraço dos Noivos",
      subtitle: "Casamento",
      src: cld("casamento-abraco.webp", 1600),
      thumb: cld("casamento-abraco.webp", 800)
    },
    {
      cat: "externos",
      featured: false,
      title: "Ensaio com Sparkler",
      subtitle: "Ensaios Externos e Pré-wedding",
      src: cld("sparkler.webp", 1600),
      thumb: cld("sparkler.webp", 800)
    },
    {
      cat: "externos",
      featured: false,
      title: "Ensaio com Cavalos",
      subtitle: "Ensaios Externos e Pré-wedding",
      src: cld("cavalos.webp", 1600),
      thumb: cld("cavalos.webp", 800)
    },
    {
      cat: "ensaios",
      featured: false,
      title: "",
      subtitle: "",
      src: cld("1f8bedfd-eaec-4f9e-b349-0ca4d3c53193.jpg", 1280),
      thumb: cld("1f8bedfd-eaec-4f9e-b349-0ca4d3c53193.jpg", 600)
    },
    {
      cat: "ensaios",
      featured: false,
      title: "Retrato Corporativo",
      subtitle: "Ensaios: Gestante, Feminino e Corporativo",
      src: cld("svc-retratos.webp", 1280),
      thumb: cld("svc-retratos.webp", 600)
    },
    {
      cat: "15anos",
      featured: false,
      title: "Aniversário de 15 anos",
      subtitle: "Retratos marcantes e cobertura completa da noite",
      src: cld("15anos1.jpg", 1280),
      thumb: cld("15anos1.jpg", 800)
    },
    {
      cat: "15anos",
      featured: false,
      title: "Aniversário de 15 anos",
      subtitle: "Retratos marcantes e cobertura completa da noite",
      src: cld("15anos2.jpg", 1600),
      thumb: cld("15anos2.jpg", 800)
    },
    {
      cat: "15anos",
      featured: false,
      title: "Aniversário de 15 anos",
      subtitle: "Retratos marcantes e cobertura completa da noite",
      src: cld("15anos3.jpg", 1600),
      thumb: cld("15anos3.jpg", 800)
    }
  ]
};
