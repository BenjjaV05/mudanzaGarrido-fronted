// Datos de respaldo: se usan si el backend (Spring Boot) no esta encendido.
export const fallbackEmpresa = {
  nombre: "Fletes y Mudanzas Garrido",
  eslogan: "Tu mudanza en buenas manos",
  descripcion:
    "Realizamos mudanzas dentro de Santiago, entregándote un servicio rápido, responsable y seguro para que tu traslado sea lo más cómodo y tranquilo posible.",
  nosotros:
    "Somos Fletes y Mudanzas Garrido, un equipo que se dedica a trasladar hogares y empresas dentro de Santiago. Sabemos que una mudanza es un momento importante, por eso cuidamos tus pertenencias como si fueran nuestras. Contamos con camiones de distintos tamaños, incluidos camiones cerrados con plataforma hidráulica, y con servicio de embalaje opcional para que llegues a tu nuevo lugar sin preocupaciones.",
  zona: "Santiago, Chile",
  instagram: "mudanzas_garrido",
  whatsappNumero: "+56 9 4559 1458",
  whatsappUrl:
    "https://wa.me/56945591458?text=Hola%2C%20quiero%20cotizar%20una%20mudanza%20en%20Santiago",
  beneficios: [
    "Servicio rápido y seguro",
    "Cuidamos tus pertenencias",
    "Servicio de embalaje (opcional)",
    "Servicio en Santiago",
  ],
};

export const fallbackServicios = [
  {
    id: "casas",
    titulo: "Mudanzas de casas y departamentos",
    descripcion: "Te ayudamos a cambiarte de casa o departamento.",
    puntos: [
      "Mudanzas de casas y departamentos",
      "Traslados de muebles y electrodomésticos",
      "Servicio de embalaje opcional",
    ],
  },
  {
    id: "empresas",
    titulo: "Mudanzas de oficinas y empresas",
    descripcion: "Traslados para tu oficina o negocio, con el vehículo adecuado.",
    puntos: [
      "Mudanzas de oficinas y empresas",
      "Camiones de distintos tamaños según tu necesidad",
      "Camiones cerrados con plataforma hidráulica",
    ],
  },
];

export const fallbackTrabajos = [
  { id: 1, titulo: "Mudanza de departamento", tipo: "Casas y departamentos", video: "/videos/mudanza1.mp4", detalle: "Traslado completo de muebles y electrodomésticos, con embalaje y protección de cada pieza.", sector: "Santiago", camion: "Camión cerrado", duracion: "Medio día" },
  { id: 2, titulo: "Mudanza de casa", tipo: "Casas y departamentos", video: "/videos/mudanza2.mp4", detalle: "Carga ordenada de living, dormitorios y cocina, entregada en el nuevo hogar lista para instalar.", sector: "Santiago", camion: "Camión cerrado", duracion: "Un día" },
  { id: 3, titulo: "Traslado de oficina", tipo: "Oficinas y empresas", video: "/videos/mudanza3.mp4", detalle: "Escritorios, archivadores y equipos movidos con plataforma hidráulica.", sector: "Santiago", camion: "Camión con plataforma hidráulica", duracion: "Medio día" },
  { id: 4, titulo: "Traslado de muebles y electrodomésticos", tipo: "Fletes", video: "/videos/mudanza4.mp4", detalle: "Flete rápido de refrigerador, lavadora y muebles grandes con el cuidado que merecen.", sector: "Santiago", camion: "Camión de tamaño medio", duracion: "Pocas horas" },
];
