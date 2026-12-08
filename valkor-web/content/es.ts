// Todo el copy de la web en un solo lugar. Para inglés: crear content/en.ts con la misma forma (Content).
// Lo que no está confirmado por los socios va marcado con TODO [PENDIENTE].

export const IMAGES = {
  // Unsplash · puerto de contenedores (vista aérea)
  megaMenu: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=900&q=70&auto=format&fit=crop",
  // Unsplash · trabajo de metal con chispas
  mineria: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1600&q=70&auto=format&fit=crop",
} as const

// TODO [PENDIENTE] correo y WhatsApp de contacto. Mientras sean null, la UI muestra «Por confirmar».
export const CONTACT: { email: string | null; whatsapp: string | null; whatsappHref: string | null } = {
  email: null,
  whatsapp: null,
  whatsappHref: null,
}

const es = {
  meta: {
    title: "Valkor · Connecting to empower",
    description:
      "Conectamos a quien produce con quien lo necesita, en distintos países. Negociamos el mejor precio para los dos y cerramos tratos que impulsan negocios y ciudades.",
  },

  nav: {
    links: [
      { id: "servicios", label: "Servicios", mega: true },
      { id: "industrias", label: "Industrias", mega: true },
      { id: "nosotros", label: "Nosotros", mega: true },
      { id: "proceso", label: "Cómo trabajamos", mega: false },
      { id: "contacto", label: "Contacto", mega: false },
    ],
    cta: "Iniciar una conexión",
    menu: "Menú",
    close: "Cerrar",
    language: { current: "ES", next: "EN", soon: "Versión en inglés: próximamente" },
  },

  mega: {
    columns: [
      {
        title: "Servicios",
        items: [
          { label: "Conexiones internacionales", href: "#servicios" },
          { label: "Mercadotecnia", href: "#servicios" },
          { label: "Desarrollo", href: "#servicios" },
          { label: "Impulsora", href: "#servicios" },
          { label: "Representación de compradores y vendedores", href: "#servicios" },
        ],
      },
      {
        title: "Industrias",
        items: [
          { label: "Minería y metales", href: "#industrias" },
          { label: "Nuevos sectores (próximamente)", href: "#industrias" },
        ],
      },
      {
        title: "Nosotros",
        items: [
          { label: "Por qué Valkor", href: "#valor" },
          { label: "Misión y visión", href: "#nosotros" },
          { label: "Valores", href: "#valores" },
          { label: "Cómo trabajamos", href: "#proceso" },
        ],
      },
    ],
    feature: {
      imageAlt: "Vista aérea de un puerto de contenedores",
      title: "¿Compras o vendes?",
      text: "Cuéntanos qué necesitas y te presentamos a tu contraparte.",
      cta: "Iniciar una conexión",
    },
    copyright: "© 2026 Valkor",
  },

  hero: {
    // TODO [PENDIENTE] confirmar «Connecting to empower» como headline con los socios
    title: "Connecting to empower",
    subtitle:
      "Conectamos a quien produce con quien lo necesita, en distintos países. Negociamos el mejor precio para los dos y cerramos tratos que impulsan negocios y ciudades.",
    primary: "Iniciar una conexión",
    secondary: "Cómo trabajamos",
  },

  // TODO [PENDIENTE] validar la propuesta de valor con los socios
  valor: {
    title: "Del productor al comprador, sin perderse en el camino.",
    pillars: [
      { icon: "handshake", title: "La contraparte correcta", text: "Te presentamos a quien tiene lo que buscas o necesita lo que produces." },
      { icon: "scales", title: "Un trato justo", text: "Negociamos para que las dos partes salgan ganando." },
      { icon: "path", title: "De origen a destino", text: "Acompañamos cada operación hasta la entrega." },
    ],
    closing: "No movemos toneladas: movemos el futuro de las personas detrás de cada una.",
  },

  // TODO [PENDIENTE] textos de servicios a validar por los socios
  servicios: {
    title: "Todo lo que un trato necesita para cerrarse.",
    items: [
      {
        icon: "globe",
        title: "Conexiones internacionales",
        text: "Encontramos al comprador o proveedor que necesitas en otro país y te lo presentamos.",
      },
      {
        icon: "handshake",
        title: "Representación de compradores y vendedores",
        text: "Negociamos en tu nombre el mejor precio y las mejores condiciones, hasta cerrar.",
      },
      {
        icon: "lightning",
        title: "Impulsora",
        text: "Aceleramos negocios con potencial para que lleguen a mercados más grandes.",
      },
      {
        icon: "trend",
        title: "Desarrollo",
        text: "Preparamos a productores y proveedores para cumplir lo que piden los compradores internacionales.",
      },
      {
        icon: "megaphone",
        title: "Mercadotecnia",
        text: "Presentamos tu producto con la seriedad que exigen los mercados globales.",
      },
      {
        icon: "legal",
        title: "Regularización fiscal y jurídico",
        text: "Acompañamiento fiscal y legal para operar entre países.",
        soon: true,
      },
    ],
    soon: "Próximamente",
  },

  proceso: {
    title: "Cerramos el circuito, paso por paso.",
    steps: [
      { n: "01", title: "Encontrar", text: "Buscamos a la contraparte correcta en el país correcto." },
      { n: "02", title: "Verificar", text: "Revisamos origen, licencias y contrapartes antes de comprometer a nadie." },
      { n: "03", title: "Negociar", text: "Negociamos con firmeza y respeto el mejor precio para las dos partes." },
      { n: "04", title: "Cerrar", text: "Cerramos tratos que cumplen lo que prometen." },
      { n: "05", title: "Acompañar", text: "Seguimos ahí hasta la entrega, y después." },
    ],
  },

  industrias: {
    title: "Empezamos por lo que mejor conocemos.",
    active: {
      tag: "Sector activo",
      title: "Minería y metales",
      text: "Nuestro primer sector. Conectamos productores con compradores industriales en otros países.",
      imageAlt: "Trabajo de metal con chispas",
    },
    next: {
      title: "Cualquier producto con ventaja de origen",
      text: "Lo que un país produce y otro necesita. Próximamente, nuevos sectores.",
      tag: "Próximamente",
    },
  },

  // Borrador v1.2 de la lexis. TODO [PENDIENTE] aprobación final de misión, visión y valores por los socios.
  nosotros: {
    titleStart: "Conexión que",
    rotating: ["impulsa", "acelera", "enciende"],
    mision: {
      label: "Misión",
      text: "Buscamos a las personas que se necesitan y todavía no se conocen. Escuchamos a cada una, negociamos con firmeza y respeto el mejor precio para las dos, y cerramos tratos que cumplen lo que prometen. Hacemos que cada conexión se convierta en impulso para sus negocios, sus familias y sus ciudades.",
    },
    vision: {
      label: "Visión",
      text: "Soñamos con un mundo donde ningún productor se quede con su esfuerzo guardado y ningún comprador se quede sin lo que necesita. Queremos ser la red humana de conexiones comerciales más confiable del mundo.",
    },
    valoresLabel: "Valores",
    valores: [
      { name: "Integridad", text: "Si un trato no se puede contar con orgullo, no lo cerramos." },
      { name: "Palabra", text: "Nuestra palabra es lo más valioso que tenemos. Si se rompe, se rompe la conexión." },
      { name: "Impulso mutuo", text: "Una conexión solo vale si los dos salen más fuertes." },
      { name: "De origen a destino", text: "Detrás de cada tonelada hay una familia que la produjo y otra que la espera." },
      { name: "Corriente continua", text: "Una conexión no termina con una firma: termina cuando la promesa se cumple." },
    ],
  },

  contacto: {
    title: "Cerremos el circuito.",
    text: "Cuéntanos qué produces o qué necesitas. Te presentamos a tu contraparte.",
    form: {
      name: "Nombre",
      company: "Empresa",
      country: "País",
      role: "¿Compras o vendes?",
      rolePlaceholder: "Elige una opción",
      roles: [
        { value: "compro", label: "Compro" },
        { value: "vendo", label: "Vendo" },
        { value: "ambos", label: "Ambos" },
      ],
      product: "Producto o material",
      message: "Mensaje",
      submit: "Enviar",
      sending: "Enviando…",
      success: "Recibimos tu mensaje. Te contactamos pronto para presentarte a tu contraparte.",
      error: "Revisa los campos marcados.",
      again: "Enviar otro mensaje",
    },
    emailLabel: "Correo",
    whatsappLabel: "WhatsApp",
    pending: "Por confirmar",
  },

  footer: {
    pitch: "¿Compras o vendes? Cuéntanos qué necesitas y te presentamos a tu contraparte.",
    formLink: "Escríbenos",
    columns: {
      contacto: "Contacto",
      secciones: "Secciones",
    },
    links: [
      { label: "Servicios", href: "#servicios" },
      { label: "Cómo trabajamos", href: "#proceso" },
      { label: "Industrias", href: "#industrias" },
      { label: "Nosotros", href: "#nosotros" },
    ],
    card: {
      title: "Intermediario comercial internacional",
      text: "Conectamos a quien produce con quien lo necesita, en distintos países.",
    },
    copyright: "Valkor ©2026",
    rights: "Todos los derechos reservados.",
  },

  preloader: {
    label: "Valkor",
    tagline: "Connecting to empower",
  },

  fx: {
    reference: "Tipo de cambio de referencia",
    ecb: "BCE",
    erApi: "ExchangeRate-API",
    stale: "Dato guardado, puede estar desactualizado",
    attribution: "Rates by Exchange Rate API",
    loading: "Cargando…",
  },

  clock: {
    label: "Hora local",
  },
}

export type Content = typeof es
export default es
