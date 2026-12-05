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
    bio_es:   "José Guillermo Fouce Fernández es doctor en Psicología Social por la Universidad Complutense de Madrid (UCM), psicólogo sanitario y profesor universitario. Su trayectoria profesional combina la docencia, la investigación, la intervención psicológica y la gestión de servicios públicos, con un firme compromiso con los derechos humanos y la transformación social. \n\nEs profesor asociado en la Universidad Complutense de Madrid y presidente de la ONG Psicología sin Fronteras, organización desde la que impulsa proyectos de cooperación, intervención psicosocial y defensa de los derechos humanos. Actualmente, desempeña el cargo de coordinador técnico general de Salud y Consumo del Ayuntamiento de Getafe. \n\nA lo largo de su carrera ha trabajado especialmente en ámbitos como la psicología de las emergencias y las catástrofes, la intervención social, la salud mental, las adicciones, las migraciones, la soledad no deseada y la memoria histórica. Ha participado en proyectos de investigación e intervención tanto en España como en contextos internacionales, y cuenta con una amplia experiencia docente en distintas universidades. \n\nSu labor académica y profesional se refleja en numerosos libros, artículos científicos, publicaciones especializadas y colaboraciones en medios de comunicación, así como en su participación en congresos, entrevistas y espacios de divulgación. \n\nDesde una perspectiva comprometida con la justicia social, su trabajo busca acercar la psicología a los problemas reales de las personas y contribuir a la construcción de una sociedad más justa, solidaria y cuidadora.",
    bio_en:   "José Guillermo Fouce Fernández holds a PhD in Social Psychology from the Complutense University of Madrid (UCM). He is a healthcare psychologist and university lecturer whose professional career brings together teaching, research, psychological intervention and public service management, underpinned by a strong commitment to human rights and social change. \n\nHe is an associate professor at UCM and president of the NGO Psicología sin Fronteras, where he promotes cooperation projects, psychosocial support and the protection of human rights. He currently serves as General Technical Coordinator for Health and Consumer Affairs at Getafe City Council. \n\nThroughout his career, he has worked in areas including emergency and disaster psychology, social intervention, mental health, addiction, migration, unwanted loneliness and historical memory. He has taken part in research and intervention projects in Spain and internationally, and has extensive teaching experience at several universities. \n\nHis academic and professional work is reflected in numerous books, scientific papers and specialist publications, as well as media contributions and participation in conferences, interviews and public outreach initiatives. \n\nGuided by a commitment to social justice, his work seeks to bring psychology closer to people’s real-life challenges and help build a fairer, more compassionate and caring society.",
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
      titulo_es: "Soledad no deseada: claves para la acción municipal", 
      titulo_en: "Soledad no deseada: claves para la acción municipal",
      texto_es: "Esteban Sánchez Moreno y J. Guillermo Fouce, Editorial Catarata. Instituto Universitario de Desarrollo y Cooperación. UCM. Fundación psicología sin fronteras. ISBN 978-84-1067-070-9", 
      texto_en: "Esteban Sánchez Moreno and J. Guillermo Fouce, Catarata Publishing House. University Institute for Development and Cooperation (UCM). Psychology Without Borders Foundation. ISbN 978-84-1067-070-9.",
      enlace: "https://share.google/VLlqwSS7bXMoarWQF", 
      archivo: "", imagen: "media/D_NQ_NP_888672-MLA79741009889_102024-O.webp" },

    { etiqueta: "Libro", fecha: "2025",
      titulo_es: "Sin hogarismo y fracturas sociales en España", 
      titulo_en: "Sin hogarismo y fracturas sociales en España",
      texto_es: "Iria Noa de la Fuente- Roldan, Esteban Editorial Catarata. Instituto Universitario de Desarrollo y Cooperación. UCM. Fundación psicología sin fronteras. ISBN 978-84-1067-302-1", 
      texto_en: "Iria Noa de la Fuente-Roldán, Esteban Sánchez Moreno and J. Guillermo Fouce (eds.). Catarata Publishing House. University Institute for Development and Cooperation (UCM). Psychology Without Borders Foundation. ISBN 978-84-1067-302-1",
      enlace: "https://www.catarata.org/libro/sinhogarismo-y-fracturas-sociales-en-espana_161047/", 
      archivo: "", imagen: "media/Sin hogarismo y facturas socailes en España" },

    { etiqueta: "Libro", fecha: "2024",
      titulo_es: "Prevención de riesgos psicosociales y colectivos de personas trabajadoras vulnerables", 
      titulo_en: "Prevención de riesgos psicosociales y colectivos de personas trabajadorasvulnerables",
      texto_es: "UGT Madrid. Instituto Regional de Seguridad y Salud en el Trabajo. CAM. ISBN 978-84-09-62658-8", 
      texto_en: "UGT Madrid. Regional Institute for Occupational Safety and Health of the Community of Madrid (CAM). ISBN: 978-84-09-62658-8.",
      enlace: "", 
      archivo: "media/ESTUDIO-PREV-RIESGOS-PSICOSOCIALES-Y-COLECTIVOS.pdf", imagen: "" },
    
    { etiqueta: "Libro", fecha: "2023",
      titulo_es: "Estudio técnico Riesgos asociados a la digitalización y su prevención", 
      titulo_en: "Estudio técnico Riesgos asociados a la digitalización y su prevención",
      texto_es: "UGT Madrid. Instituto Regional de Seguridad y Salud en el Trabajo. CAM. ISBN 978-84-09-56906-9", 
      texto_en: "UGT Madrid. Regional Institute for Occupational Safety and Health of the Community of Madrid (CAM). ISBN: 978-84-09-56906-9.",
      enlace: "", 
      archivo: "media/OT 0483 - ESTUDIO RIESGOS ASOCIADOS DIGITALIZACION Y PREVENCION - 250 ej (2)-1.pdf", imagen: "" },

    { etiqueta: "Libro", fecha: "2022",
      titulo_es: "Las universidades populares, un compromiso social con la ciudadanía en torno a la salud planetaria", 
      titulo_en: "Las universidades populares, un compromiso social con la ciudadanía en torno a la salud planetaria",
      texto_es: "FEUP Editorial . Capítulo “la salud mental post covid” p.219-240. ISBN 918-84-126291-4-9", 
      texto_en: "FEUP Editorial. Chapter: “Post-COVID Mental Health,” pp. 219–240. ISBN: 978-84-126291-4-9.",
      enlace: "https://editorial.feup.org/wp-content/uploads/2023/10/Publicacion_Salud_Colaboraciones_redux.pdf", 
      archivo: "", imagen: "" },

    { etiqueta: "Libro", fecha: "2023",
      titulo_es: "La psicóloga en casa: las posibilidades de la intervención psicológica en el domicilio de las personas", 
      titulo_en: "La psicóloga en casa: las posibilidades de la intervención psicológica en el domicilio de las personas",
      texto_es: "Natalia Pedraja. Editorial Desclee de Brouwer. ISBN 978-84-3 30-3267-6. Capitulo “emergencias, catástrofes y pobreza: los desahucios” p.156-159.", 
      texto_en: "Natalia Pedraja. Desclée de Brouwer Publishing House. ISBN 978-84-3 30-3267-6. Chapter: “Emergencies, Disasters and Poverty: Evictions,” pp. 156–159.",
      enlace: "https://www.amazon.es/psic%C3%B3loga-posibilidades-intervenci%C3%B3n-psicol%C3%B3gica-domicilio/dp/8433032674", 
      archivo: "", imagen: "" },

    { etiqueta: "Libro", fecha: "",
      titulo_es: "Diccionario de Psicología	Política Latinoamericana", 
      titulo_en: "Diccionario de Psicología Política Latinoamericana",
      texto_es: "Elio Rodolfo Parisi, Domenico Uhung Hur y Fernando Lacerda, Jr. Neu, nueva editorial Universitaria, Universidadnacional de San Luis, Capitulo “xenofobia” p. 743- 750", 
      texto_en: "Elio Rodolfo Parisi, Domenico Uhung Hur, and Fernando Lacerda Jr. Neu. Nueva Editorial Universitaria, National University of San Luis. Chapter: “Xenophobia,” pp. 743–750",
      enlace: "https://eudelar.unlar.edu.ar/index.php/producto/diccionario-de-psicologia-politica-latinoamericana/", 
      archivo: "", imagen: "" },

    { etiqueta: "Libro", fecha: "2025",
      titulo_es: "Manual de intervención clínica y psicosocial", 
      titulo_en: "Manual de intervención clínica y psicosocial",
      texto_es: "María Cantero García y María Rueda Extremera (coord.) Editorial Pirámide. ISBN 978-84-368-5034-5. Capitulo “intervención psicosocial en población Migrante” pág. 453-471", 
      texto_en: "María Cantero García and María Rueda Extremera (eds.). Ediciones Pirámide. Chapter: “Psychosocial Intervention with Migrant Populations,” pp. 453–471. ISBN: 978-84-368-5034-5.",
      enlace: "https://www.edicionespiramide.es/libro/psicologia/manual-de-intervencion-clinica-y-psicosocial-maria-cantero-garcia-9788436850345/", 
      archivo: "", imagen: "" },

    { etiqueta: "Libro", fecha: "2015",
      titulo_es: "Psicología del Miedo", 
      titulo_en: "Psicología del Miedo",
      texto_es: "Editorial grupo5, coordinador de la publicación ISBN M3652-2015.", 
      texto_en: "Editorial Grupo 5, coordinator of the publication, ISBN M3652-2015.",
      enlace: "", 
      archivo: "media/Psicología del Miedo.pdf", imagen: "" },

    { etiqueta: "Libro", fecha: "2020",
      titulo_es: "Riesgos Psicosociales y Covid 19", 
      titulo_en: "Riesgos Psicosociales y Covid 19",
      texto_es: "UGT Madrid y Comunidad de Madrid. V plan director de Prevención de riesgos Laborales Comunidad de Madrid. ISBN 987-84-09-26109-3", 
      texto_en: "UGT Madrid and the Community of Madrid. Fifth Occupational Risk Prevention Master Plan for the Community of Madrid. ISBN 987-84-09-26109-3",
      enlace: "", 
      archivo: "media/informe_final_ugt_fpsf_2020 covid y riesgos laborales.pdf", imagen: "" },

    { etiqueta: "Libro", fecha: "2019",
      titulo_es: "I Mapa de Riesgo Laboral Psicosocial en la Comunidad de Madrid (1ª ed.)", 
      titulo_en: "I Mapa de Riesgo Laboral Psicosocial en la Comunidad de Madrid (1ª ed.)",
      texto_es: "García Bustos, J.M., Fouce Fernández, J.G. y García Villameriel, L. En UGT- Madrid (Ed.), Madrid, España: Gráficas de Diego. ISBN: 978-84-09-17181-1", 
      texto_en: "García Bustos, J.M., Fouce Fernández, J.G., and García Villameriel, L. In UGT-Madrid (Ed.), Madrid, Spain: Gráficas de Diego. ISBN: 978-84-09-17181-1",
      enlace: "", 
      archivo: "media/INFORME-mapa-riesgos-septiembre-2019.pdf", imagen: "" },

    { etiqueta: "Libro", fecha: "2020",
      titulo_es: "El impacto de la pandemia por Virus SARS-CoV-2 (Enfermedad por Coronavirus 019; COVID-19) en los Riesgos Laborales Psicosociales (1ª ed.)", 
      titulo_en: "El impacto de la pandemia por Virus SARS-CoV-2 (Enfermedad por Coronavirus 019; COVID-19) en los Riesgos Laborales Psicosociales (1ª ed.)",
      texto_es: "García Bustos, J.M., Fouce Fernández, J.G., García Villameriel, L., Llavona Serrano, M., Gutiérrez Bachiri, D., Bazo Santos, R. y García Heras, C. En UGT-Madrid (Ed.). Madrid, España: 2 Gráficas de Diego. ISBN: 978-84-09-26109-3", 
      texto_en: "García Bustos, J.M., Fouce Fernández, J.G., García Villameriel, L., Llavona Serrano, M., Gutiérrez Bachiri, D., Bazo Santos, R., and García Heras, C. In UGT-Madrid (Ed.). Madrid, Spain: 2 Gráficas de Diego. ISBN: 978-84-09-26109-3",
      enlace: "", 
      archivo: "", imagen: "" },

    { etiqueta: "Libro", fecha: "2021",
      titulo_es: "Acercando el Contexto del Riesgo Laboral Psicosocial: Contexto de una situación cronificada y una invisibilidad manifiesta con víctimas y responsables", 
      titulo_en: "Acercando el Contexto del Riesgo Laboral Psicosocial: Contexto de una situación cronificada y una invisibilidad manifiesta con víctimas y responsables",
      texto_es: "Fouce Fernández J.G., García Bustos, J.M., Huertas Moya, S., Rufino San José, M., López Reillo, L.M., Alcover, C.M., de la Fuente Roldán, I.N. y Sánchez Moreno, E. Madrid, España: Fundación Psicología Sin Fronteras. ISBN: 978-84-09-30868-2", 
      texto_en: "Fouce Fernández, J.G., García Bustos, J.M., Huertas Moya, S., Rufino San José, M., López Reillo, L.M., Alcover, C.M., de la Fuente Roldán, I.N., and Sánchez Moreno, E. Madrid, Spain: Fundación Psicología Sin Fronteras. ISBN: 978-84-09-30868-2",
      enlace: "", 
      archivo: "", imagen: "" },
      
    { etiqueta: "Libro", fecha: "2016",
      titulo_es: "Comentarios a las Leyes del Tercer sector de Acción social y del Voluntariado", 
      titulo_en: "Comentarios a las Leyes del Tercer sector de Acción social y del Voluntariado",
      texto_es: "Antonio V. Sempere Navarro, R. De Lorenzo Garcia y Pablo Benlloch Sanz. Editorial Thomson Reuters Aranzadi. Capitulo: “medidas de reconocimiento y valoración social del voluntariado” págs. 437-449. ISSBN: 978-84-9135-087-3", 
      texto_en: "Antonio V. Sempere Navarro, R. de Lorenzo García, and Pablo Benlloch Sanz. Thomson Reuters Aranzadi Publishing. Chapter: “Measures for the Recognition and Social Appreciation of Volunteering”, pp. 437–449. ISBN: 978-84-9135-087-3",
      enlace: "https://www.dykinson.com/libros/comentarios-a-las-leyes-del-tercer-sector-de-accion-social-y-del-voluntariado-volumen-i-9788491350866/", 
      archivo: "", imagen: "" },
      
    { etiqueta: "Libro", fecha: "2016",
      titulo_es: "Políticas de la memoria y construcción de la ciudadanía", 
      titulo_en: "Políticas de la memoria y construcción de la ciudadanía",
      texto_es: "De Ariel Jerez y Emilio Silva. Editorial Postmetropolis. Capitulo: Psicología y derechos humanos: el caso de España. Pag.280-290. ISSBN 978-84-944500-0-6", 
      texto_en: "Ariel Jerez and Emilio Silva. Postmetropolis Publishing. Chapter: “Psychology and Human Rights: The Case of Spain”, pp. 280–290. ISBN: 978-84-944500-0-6",
      enlace: "https://postmetropolis.com/producto/ariel-jerez-y-emilio-silva-eds-politicas-de-memoria-y-construccion-de-ciudadania-contribuciones-al-congreso-de-la-granja-2008/", 
      archivo: "", imagen: "" },
      
    { etiqueta: "Libro", fecha: "2016",
      titulo_es: "Guía para la intervención psicológica con inmigrantes y refugiados", 
      titulo_en: "Guía para la intervención psicológica con inmigrantes y refugiados",
      texto_es: "Colegio Oficial de Psicólogos de Madrid ISSBN: 978-84-87556-66-1", 
      texto_en: "Official College of Psychologists of Madrid. ISBN: 978-84-87556-66-1",
      enlace: "https://web.copmadrid.org/docs/img_db/publicaciones/guia_intervencion_psicologica_inmigrantes_y_refugiados-pdf-5775344729c42.pdf", 
      archivo: "", imagen: "" },
      
    { etiqueta: "Libro", fecha: "",
      titulo_es: "Libro ponencias IV congreso psicología Álava", 
      titulo_en: "Libro ponencias IV congreso psicología Álava",
      texto_es: "ISBN: 978-84-947385-5-5 NUEVOS capitulo “RACISMOS Y NUEVAS ESTRATEGIAS PSICOSOCIALES PARA AFRONTARLOS - Guillermo Fouce Fernández/ Sandra Orozco-Ortega y Manuel Fco. Martínez-García 297-395. DESCONOCIDO", 
      texto_en: "Guillermo Fouce Fernández, Sandra Orozco-Ortega, and Manuel Fco. Martínez-García. Chapter: “Racism and New Psychosocial Strategies to Address It”, pp. 297–395. Publisher: Unknown. ISBN: 978-84-947385-5-5 UNKNOWN",
      enlace: "", 
      archivo: "", imagen: "" },
      
    { etiqueta: "Libro", fecha: "2004",
      titulo_es: "Psicología y derechos Humanos", 
      titulo_en: "Psicología y derechos Humanos",
      texto_es: "Editorial Icaria. Capítulo XI. “Voluntariado y Psicología” págs. 323-356", 
      texto_en: "Icaria Publishing. Chapter XI: “Volunteering and Psychology”, pp. 323–356.",
      enlace: "https://books.google.com/books/about/Psicolog%C3%ADa_y_derechos_humanos.html?hl=es&id=K6LGd9qUqywC", 
      archivo: "", imagen: "" },

    { etiqueta: "Libro", fecha: "2009",
      titulo_es: "Cuidar al cuidador: cooperantes y emergencistas", 
      titulo_en: "Cuidar al cuidador: cooperantes y emergencistas",
      texto_es: "Ediciones cooperativas. ISBN 978-987-652-033-1", 
      texto_en: "Cooperative Editions. ISBN: 978-987-652-033-1",
      enlace: "", 
      archivo: "media/libro-cuidar-al-cuidador.pdf", imagen: "" },

    { etiqueta: "Libro", fecha: "2022",
      titulo_es: "Capitulo libro “hacia una sociedad cuidadora", 
      titulo_en: "Book chapter “hacia una sociedad cuidadora",
      texto_es: "libro blanco de ciudades que cuidan. Fundación Memora DESCONOCIDO", 
      texto_en: "white book of caring cities. Memora Foundation UNKNOWN",
      enlace: "", 
      archivo: "", imagen: "" },
      
    { etiqueta: "Libro", fecha: "2016",
      titulo_es: "Protocolo de acompañamiento psicosocial en exhumaciones: documento guía para el trabajo psicosocial", 
      titulo_en: "Protocolo de acompañamiento psicosocial en exhumaciones: documento guía para el trabajo psicosocial",
      texto_es: "Desarrollado Por la asociación psicología sin fronteras y financiado por el ministerio de presidencia España", 
      texto_en: "Developed by the Psychology Without Borders Association and funded by the Spanish Ministry of the Presidency",
      enlace: "https://probando.fundacionpsf.org/wp-content/uploads/2024/01/Documento-guia-para-el-acompanamiento-psicosocial-en-Espana-2008-fosas-e.pdf?_gl=1*1wrt9lg*_ga*ODk2ODk4MDQyLjE3OTYxNDgwNjg.*_ga_0G1HVYPWTM*czE3OTYxNDgwNjgkbzEkZzAkdDE3OTYxNDgwNjgkajYwJGwwJGgw", 
      archivo: "", imagen: "" },

    { etiqueta: "Libro", fecha: "2009",
      titulo_es: "Psicología y Derechos Humanos: el trabajo desarrollado desde Psicólogos Sin Fronteras Madrid", 
      titulo_en: "Psicología y Derechos Humanos: el trabajo desarrollado desde Psicólogos Sin Fronteras Madrid",
      texto_es: "Psicología (s) 2.0 creciendo como psicólog@s: investigación e intervención: libro de actas del II Congreso Nacional de Estudiantes de Psicología CEP-PIE 2008 / coord. por Daniel Mari Ripa, Jennifer Álvarez Contreras, Mónica López López, 2009, ISBN 978-84-8317-802-7, págs. 38-42 DESCONOCIDO", 
      texto_en: "Psychology(s) 2.0: Growing as Psychologists: Research and Intervention. Proceedings of the 2nd National Congress of Psychology Students CEP-PIE 2008 / Edited by Daniel Mari Ripa, Jennifer Álvarez Contreras, and Mónica López López, 2009, ISBN 978-84-8317-802-7, pp. 38–42 UNKNOWN",
      enlace: "",
      archivo: "", imagen: "" },
      
    { etiqueta: "Libro", fecha: "2005",
      titulo_es: "Psicología y compromiso: la experiencia de psicólogos sin fronteras", 
      titulo_en: "Psicología y compromiso: la experiencia de psicólogos sin fronteras",
      texto_es: "CAPITULOS: \n\n“Las preguntas e inquietudes que genera la convivencia con las clases populares: Venezuela” págs. 27-36 \n\n“11-M: acompañando a las víctimas” págs. 57-64 \n\n“Voluntariado y psicología” \n\nOtra psicología es posible / coord. por Elio Rodolfo Parisí, José Guillermo Fouce Fernández, Juan Miguel Flores, ISBN 987-1076-91-6", 
      texto_en: "CHAPTERS: \n\n“The Questions and Concerns Arising from Coexistence with the Working Classes: Venezuela” pp. 27-36 \n\n“11-M: Supporting the Victims” pp. 57-64 \n\n“Volunteering and Psychology” \n\nAnother Psychology Is Possible / edited by Elio Rodolfo Parisí, José Guillermo Fouce Fernández, Juan Miguel Flores, ISBN 987-1076-91-6",
      enlace: "", 
      archivo: "", imagen: "" },
      
    { etiqueta: "Libro", fecha: "2004",
      titulo_es: "Participación sociopolítica", 
      titulo_en: "Participación sociopolítica",
      texto_es: "Libro V Congreso Estatal de Intervención Social: calidad y responsabilidad compartida: retos del bienestar en el cambio de siglo, Vol. 3, 1999, ISBN 8484460142, págs. 1375-1399 DESCONOCIDO", 
      texto_en: "Book: 5th State Congress on Social Intervention: Quality and Shared Responsibility: Challenges of Well-being at the Turn of the Century, Vol. 3, 1999, ISBN 8484460142, pp. 1375-1399 UNKNOWN",
      enlace: "", 
      archivo: "", imagen: "" },

    { etiqueta: "Libro", fecha: "",
      titulo_es: "Elementos para una crítica constructiva del voluntariado social", 
      titulo_en: "Elementos para una crítica constructiva del voluntariado social",
      texto_es: "Libro V Congreso Estatal de Intervención Social: calidad y responsabilidad compartida: retos del bienestar en el cambio de siglo, Vol. 3, 1999, ISBN 8484460142, págs. 1521-1534 DESCONOCIDO", 
      texto_en: "Book: 5th State Congress on Social Intervention: Quality and Shared Responsibility: Challenges of Well-being at the Turn of the Century, Vol. 3, 1999, ISBN 8484460142, pp. 1521-1534 UNKNOWN",
      enlace: "", 
      archivo: "", imagen: "" },
      
     { etiqueta: "Libro", fecha: "2017",
      titulo_es: "Contra el Olvido: Relatos de Supervivencia Durante el Franquismo", 
      titulo_en: "Contra el Olvido: Relatos de Supervivencia Durante el Franquismo",
      texto_es: "Editorial Tirant lo Blanch. ISSN 9788415731788. Colección: Crónica 1ª Edición / 184 págs", 
      texto_en: "Tirant lo Blanch Publishing House. ISBN 9788415731788. Collection: Crónica, 1st Edition / 184 pages",
      enlace: "https://editorial.tirant.com/es/libro/contra-el-olvido--relatos-de-supervivencia-durante-el-franquismo-patricia-barbadillo-grinan-9788415731788", 
      archivo: "", imagen: "" },


    //  Apartado de Articulos dentro de publicaciones
      
    { etiqueta: "Artículo", fecha: "2020",
      titulo_es: "Current status on the opinion and implantation in society of psychologists in Spain",
      texto_es: "Anales de Psicologia Vol 36 No 1: January – April Juan Carlos Fernández Rodríguez/ Diana Pérez Arechaederra/ Ana Navea Martín/ Arturo de Bonis Cañada/ Manuel Nevado Rey/ Guillermo Fouce Fernández. ISSN: 0212-9728", 
      texto_en: "",
      enlace: "", 
      archivo: "", imagen: "" },
    
    { etiqueta: "Artículo", fecha: "2021",
      titulo_es: "Estudio de mapa de riesgos laborales psicosociales en la Comunidad de Madrid",
      texto_es: "Fouce Fernández, J. G., García Bustos, J. M., & García Villameriel, L. RIPS: Revista De Investigaciones Políticas Y Sociológicas, 20(2)", 
      texto_en: "",
      enlace: "https://doi.org/10.15304/rips.20.2.6981", 
      archivo: "", imagen: "" },

    { etiqueta: "Artículo", fecha: "2018",
      titulo_es: "Psicología en tiempos de crisis, psicología y derechos humanos",
      texto_es: "Papeles del Psicólogo / Psychologist Papers. Vol. 39(3), pp. 228-235", 
      texto_en: "",
      enlace: "https://doi.org/10.23923/pap.psicol2018.2871", 
      archivo: "", imagen: "" },

    { etiqueta: "Artículo", fecha: "",
      titulo_es: "Cómo enfrentar un adiós sin abrazos",
      texto_es: "José Guillermo Fouce Fernández Tiempo de paz, ISSN 0212-8926, Nº. 137, 2020 (Ejemplar dedicado a: Pandemia: Covid-19), págs. 125-132", 
      texto_en: "",
      enlace: "", 
      archivo: "", imagen: "" },

    { etiqueta: "Artículo", fecha: "2013",
      titulo_es: "La mentira como arma política",
      texto_es: "José Guillermo Fouce Fernández Estris: revista d'educació en el lleure, ISSN 1699-1486, Nº. 193, (Ejemplar dedicado a: El valor del lleure en temps de crisi), pág. 38", 
      texto_en: "",
      enlace: "", 
      archivo: "", imagen: "" },

    { etiqueta: "Artículo", fecha: "1995",
      titulo_es: "Un proyecto de intervención socio comunitaria desde la escuela el tiempo libre",
      texto_es: "Rev. Intervención Psicosocial, ISSN 1132-0559 Colegio Oficial Psicólogos Madrid. Vol. 6, nº 2, p.249-263.", 
      texto_en: "",
      enlace: "", 
      archivo: "", imagen: "" },

    { etiqueta: "Artículo", fecha: "1998",
      titulo_es: "Valoración de la calidad de un servicio de intervención en emergencias cotidianas de una gran ciudad española con respecto a accidentes de tráfico",
      texto_es: "Clínica y salud, ISSN, 1130-5274. Vol. 9. nº 2. p. 431- 453. Colegio Oficial Psicólogos Madrid", 
      texto_en: "",
      enlace: "", 
      archivo: "", imagen: "" },

    { etiqueta: "Artículo", fecha: "11/2017",
      titulo_es: "Psicología política contemporánea",
      texto_es: "Revista de Psicología Política, I.S.S.N. 1138-0853 nº. p.21-45. Editorial Promolibro", 
      texto_en: "",
      enlace: "", 
      archivo: "", imagen: "" },

    { etiqueta: "Artículo", fecha: "",
      titulo_es: "",
      texto_es: "", 
      texto_en: "",
      enlace: "", 
      archivo: "", imagen: "" },

    { etiqueta: "Artículo", fecha: "",
      titulo_es: "",
      texto_es: "", 
      texto_en: "",
      enlace: "", 
      archivo: "", imagen: "" },
  ],

  // ── 4. PRENSA ESCRITA ────────────────────────────────────────
  prensa: [
    { etiqueta: "Entrevista", fecha: "2/11/2026",
      titulo_es: "Colaboraciones a lo largo de los añost", 
      titulo_en: "Colaborations over the years",
      texto_es: "Un listado de todas las colaboraciones y articulos de prensa que he hecho en toda mi carrerara", 
      texto_en: "A comprehensive list of all the collaborations and press articles I have been featured in throughout my career.",
      enlace: "", 
      archivo: "media/Listado de enlaces de colaboraciones a lo largo de los años.pdf", imagen: "" },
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
