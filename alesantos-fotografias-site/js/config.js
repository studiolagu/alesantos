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
   CONFIGURAÇÃO CENTRAL 
   ========================================================== */
window.SITE = {
  brand: "Ale Santos",
  brandFull: "Ale Santos Fotografias",
  logo: cld("logo-light.png", 400),      // logo claro para o tema escuro
  logoLight: cld("logo-light.png", 400),
  favicon: cld("favicon.png", 64),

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
      title: "",
      subtitle: "Casamento",
      src: cld("casamento-noite.webp", 1280),
      thumb: cld("casamento-noite.webp", 600)
    },
    {
      cat: "15anos",
      featured: true,
      title: "",
      subtitle: "Aniversário de 15 anos",
      src: cld("15anos3.jpg", 1280),
      thumb: cld("15anos3.jpg", 600)
    },
    {
      cat: "externos",
      featured: true,
      title: "",
      subtitle: "Externos & Pré-wedding",
      src: cld("pinheiral.webp", 1280),
      thumb: cld("pinheiral.webp", 600)
    },
    {
      cat: "formatura",
      featured: true,
      title: "",
      subtitle: "Recepção de Formatura",
      src: cld("15063fc9-da9c-47a7-9f62-25336d1efa58.jpg", 1280),
      thumb: cld("15063fc9-da9c-47a7-9f62-25336d1efa58.jpg", 600)
    },
    {
      cat: "ensaios",
      featured: true,
      title: "",
      subtitle: "Gestante",
      src: cld("gestante.webp", 1280),
      thumb: cld("gestante.webp", 600)
    },
    {
      cat: "casamento",
      featured: true,
      title: "",
      subtitle: "Casamento ao Ar Livre",
      src: cld("casamento-arco.webp", 1280),
      thumb: cld("casamento-arco.webp", 600)
    },
    /* Fotos adicionais exibidas ao filtrar por categoria */
      /* casamento */
    {
      cat: "casamento",
      featured: false,
      title: "",
      subtitle: "Casamento",
      src: cld("casal-rua.webp", 1280),
      thumb: cld("casal-rua.webp", 600)
    },
    {
      cat: "casamento",
      featured: false,
      title: "",
      subtitle: "Casamento",
      src: cld("casamento-abraco.webp", 1280),
      thumb: cld("casamento-abraco.webp", 600)
    },
    {
      cat: "casamento",
      featured: false,
      title: "",
      subtitle: "Casamento",
      src: cld("casal_.webp", 1280),
      thumb: cld("casal_.webp", 600)
    },
    {
      cat: "casamento",
      featured: false,
      title: "",
      subtitle: "Casamento",
      src: cld("casal_porsche.webp", 1280),
      thumb: cld("casal_porsche.webp", 600)
    },
    {
      cat: "casamento",
      featured: false,
      title: "",
      subtitle: "Casamento",
      src: cld("casal_2.webp", 1280),
      thumb: cld("casal_2.webp", 600)
    },
    {
      cat: "casamento",
      featured: false,
      title: "",
      subtitle: "Casamento",
      src: cld("casal_veu_branco.webp", 1280),
      thumb: cld("casal_veu_branco.webp", 600)
    },
      /* casal e pre wedding */
    {
      cat: "externos",
      featured: false,
      title: "",
      subtitle: "Casal",
      src: cld("281aaefb-24bc-4a68-b28a-8946eba3b6cc.jpg", 1280),
      thumb: cld("281aaefb-24bc-4a68-b28a-8946eba3b6cc.jpg", 600)
    },
    {
      cat: "externos",
      featured: false,
      title: "",
      subtitle: "Pré-wedding",
      src: cld("cavalos.webp", 1280),
      thumb: cld("cavalos.webp", 600)
    },
    {
      cat: "externos",
      featured: false,
      title: "",
      subtitle: "Pré-wedding",
      src: cld("50492a23-5416-44f0-be7a-8ff7d2ffa4aa.jpg", 1280),
      thumb: cld("50492a23-5416-44f0-be7a-8ff7d2ffa4aa.jpg", 600)
    },
    {
      cat: "externos",
      featured: false,
      title: "",
      subtitle: "Casal",
      src: cld("d7047e25-9343-4381-bcd0-7224108f7d71.jpg", 1280),
      thumb: cld("d7047e25-9343-4381-bcd0-7224108f7d71.jpg", 600)
    },
      /* ensaios */
    {
      cat: "ensaios",
      featured: false,
      title: "",
      subtitle: "Gestante",
      src: cld("325dc8dc-ef35-4994-9c0c-8176accbf280.jpg", 1280),
      thumb: cld("325dc8dc-ef35-4994-9c0c-8176accbf280.jpg", 600)
    },
    {
      cat: "ensaios",
      featured: false,
      title: "",
      subtitle: "Individual",
      src: cld("1f8bedfd-eaec-4f9e-b349-0ca4d3c53193.jpg", 1280),
      thumb: cld("1f8bedfd-eaec-4f9e-b349-0ca4d3c53193.jpg", 600)
    },
   {
      cat: "ensaios",
      featured: false,
      title: "",
      subtitle: "Individual",
      src: cld("5d6ed862-d33b-4e0a-856d-2b221d9d79bf.jpg", 1280),
      thumb: cld("5d6ed862-d33b-4e0a-856d-2b221d9d79bf.jpg", 600)
    },
    {
      cat: "ensaios",
      featured: false,
      title: "",
      subtitle: "Individual",
      src: cld("svc-retratos.webp", 1280),
      thumb: cld("svc-retratos.webp", 600)
    },
     /* aniversario */
    {
      cat: "15anos",
      featured: false,
      title: "",
      subtitle: "Aniversário de 15 anos",
      src: cld("15anos1.jpg", 1280),
      thumb: cld("15anos1.jpg", 600)
    },
    {
      cat: "15anos",
      featured: false,
      title: "",
      subtitle: "Aniversário de 15 anos",
      src: cld("15anos2.jpg", 1280),
      thumb: cld("15anos2.jpg", 600)
    },
    {
      cat: "15anos",
      featured: false,
      title: "",
      subtitle: "Aniversário de 15 anos",
      src: cld("15anos3.jpg", 1280),
      thumb: cld("15anos3.jpg", 600)
    }
  ]
};
