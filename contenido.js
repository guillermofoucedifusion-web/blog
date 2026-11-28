// ═══════════════════════════════════════════════════════════════
//  CONTENIDO.JS  ·  AQUÍ CAMBIAS TODO EL CONTENIDO DE LA WEB
//
//  REGLAS DE ORO (solo estas tres):
//   1. Cambia únicamente lo que está entre "comillas".
//   2. No borres comillas, comas, llaves { } ni corchetes [ ].
//   3. Cada elemento va entre llaves { } y termina con coma.
//
//  Idiomas:  _es = español   ·   _en = inglés
//  Archivos: súbelos a la carpeta "media" y escribe "media/nombre.pdf"
// ═══════════════════════════════════════════════════════════════

const SITIO = {

  // ── 1. DATOS GENERALES (portada y contacto) ──────────────────
  general: {
    nombre:   "José Guillermo Fouce",
    cargo_es: "Psicólogo Social",
    cargo_en: "Social Psychologist",
    lema_es:  "Psicología Sin Fronteras, psicología y solidaridad",
    lema_en:  "Psicología Sin Fronteras, pshycology and solidarity",
    bio_es:   "Loremsur indoor americ",
    bio_en:   "Loremsum outdoor ametic dolor",
    foto:     "media/foto facebook.jpeg",                       // ej: "media/foto.jpg"
    cv:       "",                       // ej: "media/curriculum.pdf"
    email:    "guillermofouce.difusion@gmail.com",
    color:    "#800080"                 // color principal de la web
  },

  // ── 2. REDES SOCIALES (una por línea) ────────────────────────
  redes: [
    { nombre: "LinkedIn",     enlace: "https://www.linkedin.com/in/guillermo-fouce-fernandez-43b749331?utm_source=share_via&utm_content=profile&utm_medium=member_ios" },
    { nombre: "X",     enlace: "https://x.com/gfouce?s=11&t=o-3D02RnwDk66vuUs1JvpQ" },
    { nombre: "Threads",     enlace: "https://www.threads.com/@guillermofouce?invite=0" },
    { nombre: "Instagram",    enlace: "https://www.instagram.com/guillermofouce?srtk=MXgzejVkamN5ZGIxdw%3D%3D&utm_source=qr" },
    { nombre: "YouTube",      enlace: "https://www.youtube.com" },
    { nombre: "Facebook", enlace: "https://www.facebook.com/share/1CLbFWYnv3/?mibextid=wwXIfr" }
  ],

  // ── 3. PUBLICACIONES: artículos y libros ─────────────────────
  publicaciones: [
    { etiqueta: "Libro", fecha: "2025",
      titulo_es: "Soledad no deseada: claves para la acción municipal", titulo_en: "Soledad no deseada: claves para la acción municipal",
      texto_es: "Esteban Sánchez Moreno y J. Guillermo Fouce, Editorial Catarata. Instituto Universitario de Desarrollo y Cooperación. UCM. Fundación psicología sin fronteras. ISSN 978-84-1067-070-9", texto_en: "Esteban Sánchez Moreno and J. Guillermo Fouce, Catarata Publishing House. University Institute for Development and Cooperation (UCM). Psychology Without Borders Foundation. ISSN 978-84-1067-070-9.",
      enlace: "https://share.google/VLlqwSS7bXMoarWQF", archivo: "", imagen: "media/D_NQ_NP_888672-MLA79741009889_102024-O.webp" },

    { etiqueta: "Libro", fecha: "2025",
      titulo_es: "Sin hogarismo y fracturas sociales en España", titulo_en: "Sin hogarismo y fracturas sociales en España",
      texto_es: "Iria Noa de la Fuente- Roldan, Esteban Sánchez Moreno, J. Guillermo Fouce (coords.) Editorial Catarata. Instituto Universitario de Desarrollo y Cooperación. UCM. Fundación psicología sin fronteras. ISSN 978-84-1067-302-1", texto_en: "Iria Noa de la Fuente-Roldán, Esteban Sánchez Moreno and J. Guillermo Fouce (eds.). Catarata Publishing House. University Institute for Development and Cooperation (UCM). Psychology Without Borders Foundation. 2025. ISSN 978-84-1067-302-1",
      enlace: "", archivo: "", imagen: "" },

    { etiqueta: "Libro", fecha: "",
      titulo_es: "", titulo_en: "",
      texto_es: "", texto_en: "",
      enlace: "", archivo: "", imagen: "" },

    { etiqueta: "Libro", fecha: "",
      titulo_es: "", titulo_en: "",
      texto_es: "", texto_en: "",
      enlace: "", archivo: "", imagen: "" },

    { etiqueta: "Libro", fecha: "",
      titulo_es: "", titulo_en: "",
      texto_es: "", texto_en: "",
      enlace: "", archivo: "", imagen: "" },

    { etiqueta: "Artículo", fecha: "2025-11",
      titulo_es: "Colaboraciones a lo largo de los años", titulo_en: "Colaborations over the years",
      texto_es: "Un listado de todas las colaboraciones y articulos de prensa hechos en toda mi carrera", texto_en: "Tecum ametic lorex dolor",
      enlace: "https://www.ejemplo.com", archivo: "media/Listado de enlaces de colaboraciones a lo largo de los años.pdf", imagen: "" },

    { etiqueta: "Artículo", fecha: "2025-06",
      titulo_es: "Camet ipsun", titulo_en: "Sitamet lorex",
      texto_es: "Indoor lorempsur dolux tecum", texto_en: "Outdoor loremsum ipsin ametic",
      enlace: "https://www.ejemplo.com", archivo: "", imagen: "" }
  ],

  // ── 4. PRENSA ESCRITA ────────────────────────────────────────
  prensa: [
    { etiqueta: "Entrevista", fecha: "2026-01",
      titulo_es: "Dolux sitamet", titulo_en: "Ametic tecum",
      texto_es: "Lorex ipsun camet indoor", texto_en: "Dolor ipsin loremsum outdoor",
      enlace: "https://www.ejemplo.com", archivo: "", imagen: "" },

    { etiqueta: "Opinión", fecha: "2025-09",
      titulo_es: "Ipsun lorempsur", titulo_en: "Dolor camet",
      texto_es: "Tecum dolux sitamet lorex", texto_en: "Ipsin ametic loremsum tecum",
      enlace: "https://www.ejemplo.com", archivo: "", imagen: "" }
  ],

  // ── 5. VÍDEOS (enlace de YouTube o archivo .mp4 en media) ────
  videos: [
    { etiqueta: "Conferencia", fecha: "2026-02",
      titulo_es: "Indoor dolux", titulo_en: "Outdoor ametic",
      texto_es: "Camet lorex ipsun sitamet", texto_en: "Tecum dolor ipsin loremsum",
      enlace: "", archivo: "", imagen: "" },

    { etiqueta: "Entrevista", fecha: "2025-10",
      titulo_es: "Lorex tecum", titulo_en: "Ipsin camet",
      texto_es: "Sitamet ipsun dolux indoor", texto_en: "Loremsum ametic dolor outdoor",
      enlace: "", archivo: "", imagen: "" }
  ],

  // ── 6. PROPUESTAS Y COMENTARIOS ──────────────────────────────
  propuestas: [
    { etiqueta: "Propuesta", fecha: "2026-04",
      titulo_es: "Sitamet camet", titulo_en: "Lorex dolux",
      texto_es: "Ipsun tecum lorempsur dolux", texto_en: "Ametic ipsin outdoor camet",
      enlace: "", archivo: "", imagen: "" },

    { etiqueta: "Comentario", fecha: "2025-12",
      titulo_es: "Dolux ipsun", titulo_en: "Tecum sitamet",
      texto_es: "Camet indoor lorex ipsun", texto_en: "Dolor loremsum ipsin ametic",
      enlace: "", archivo: "", imagen: "" }
  ],

  // ── 7. TRAYECTORIA: formación, docencia, experiencia ─────────
  trayectoria: [
    { etiqueta: "Docencia", fecha: "2020",
      titulo_es: "Tecum ipsun", titulo_en: "Lorex sitamet",
      texto_es: "Dolux camet indoor tecum", texto_en: "Ametic dolor outdoor ipsin",
      enlace: "", archivo: "", imagen: "" },

    { etiqueta: "Formación", fecha: "2010",
      titulo_es: "Camet dolux", titulo_en: "Ipsin tecum",
      texto_es: "Lorempsur sitamet ipsun lorex", texto_en: "Loremsum ametic dolor camet",
      enlace: "", archivo: "", imagen: "" }
  ]
};
