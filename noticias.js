const noticias = [
  {
    id: 305,
    titulo: "Tres Mundiales y un triunfo ante Alemania, el 2026 de las Selecciones argentinas",
    resumen: "La Mayor sacó el pasaje a Brasil 2027 y le ganó por primera vez a Alemania. La Sub 17 debutó en un Mundial y la Sub 20 volvió a llegar a octavos.",
    imagen: "seleccion-gano-2-1-alemania-remate.jpg",
    categoria: "seleccion",
    fecha: "30 dic 2026",
    pagina: "balance-2026-selecciones-argentinas-femeninas-tres-mundiales-triunfo-alemania.html"
  },
  {
    id: 304,
    titulo: "The Guardian incluyó a Annika Paz entre las 10 jóvenes a seguir en el Mundial 2027",
    resumen: "La delantera argentina de 18 años integra la lista del medio británico rumbo a Brasil, que también incluye a dos posibles rivales de la Selección en el Grupo C.",
    imagen: "https://www.infobae.com/resizer/v2/UJVORBLY3BG3TO5Y477V7BOQMY.jpg?auth=d86692e5262f25058e4d1f63afc285bbc30cc934854801f3454df95cd7a11e3d&smart=true&width=800&height=533&quality=85",
    categoria: "seleccion",
    fecha: "30 dic 2026",
    pagina: "annika-paz-the-guardian-10-jovenes-a-seguir-mundial-femenino-2027.html"
  },
  {
    id: 303,
    titulo: "74.095 personas: la final América-Rayadas rompió el récord de asistencia de la Liga MX Femenil",
    resumen: "Superó por 15.939 personas la marca de 2023 y entró entre los diez partidos de fútbol femenino más concurridos del mundo.",
    imagen: "https://assets.ejecentral.com.mx/dims4/default/4f013b7/2147483647/strip/true/crop/1280x720+0+0/resize/1440x810!/quality/90/?url=https%3A%2F%2Fk3-prod-ejecentral.s3.us-west-2.amazonaws.com%2Fbrightspot%2F73%2Fbe%2F6b8a3d614e8c8729fabe643866e3%2Frecord-america-vs-rayadas-estadio-banorte.jpeg",
    categoria: "internacional",
    fecha: "28 dic 2026",
    pagina: "america-rayadas-final-liga-mx-femenil-74095-record-asistencia.html"
  },
  {
    id: 302,
    titulo: "América es bicampeón de la Liga MX Femenil: 3-3 con Rayadas y una final de 12 goles",
    resumen: "Las Águilas ganaron 7-5 en el global y lograron su primer bicampeonato de liga, con un gol de Priscila da Silva sobre el final.",
    imagen: "https://24-horas.mx/wp-content/uploads/mexico/2026/12/AMERICA-BICAMPEON-FEMENIL-afp-2.jpg",
    categoria: "internacional",
    fecha: "28 dic 2026",
    pagina: "america-bicampeon-liga-mx-femenil-rayadas-3-3-final-12-goles.html"
  },
  {
    id: 301,
    titulo: "Indiana Fernández se sumaría al cuerpo técnico de Portanova en la Selección rumbo al Mundial 2027",
    resumen: "Según Infobae, la entrenadora que dirigió siete años a Banfield será ayudante de campo del equipo mayor en 2027.",
    imagen: "https://www.infobae.com/resizer/v2/TKY4TIPMHJGPFBAPMZACSDFDMY.jpg?auth=13cc17dbdd8590c5f562669fafaa95cc83689abb690287c7cd10d2d17f7c64bc&smart=true&width=1200&height=630&quality=85",
    categoria: "seleccion",
    fecha: "22 dic 2026",
    pagina: "indiana-fernandez-cuerpo-tecnico-seleccion-argentina-portanova-mundial-2027.html"
  },
  {
    id: 300,
    titulo: "Racing será el único representante argentino en la Libertadores Femenina 2027",
    resumen: "La Academia ganó el Trofeo de Campeonas ante Boca y jugará por primera vez el torneo continental.",
    imagen: "https://i.headtopics.com/images/2026/12/20/pagina12/racing-venci-a-boca-por-penales-y-se-clasific-a-la-racing-venci-a-boca-por-penales-y-se-clasific-a-la-DE6C5E994C80C59578CA38D01528D797.webp",
    categoria: "apertura",
    fecha: "22 dic 2026",
    pagina: "racing-unico-representante-argentino-libertadores-femenina-2027.html"
  },
  {
    id: 299,
    titulo: "Racing, campeón del Trofeo de Campeonas: el año perfecto de la Academia",
    resumen: "Con el triunfo ante Boca, el equipo de Bracamonte sumó su segundo título de 2026, después del Apertura.",
    imagen: "https://a.espncdn.com/combiner/i?img=%2Fphoto%2F2026%2F1220%2Fr1762307_1000x563_16%2D9.jpg",
    categoria: "apertura",
    fecha: "22 dic 2026",
    pagina: "racing-campeon-trofeo-de-campeonas-femenino-segundo-titulo-2026.html"
  },
  {
    id: 298,
    titulo: "Así fue la final: Racing y Boca igualaron 0-0 y la Academia ganó 7-6 por penales",
    resumen: "Racing tuvo las mejores ocasiones, Boca respondió y la definición llegó a diez penales por lado. Bobadilla fue figura y Reche marcó el último.",
    imagen: "https://static.misionesonline.news/wp-content/uploads/2026/12/trofeo-de-campeonas-racing-vencio-7-6-a-boca-en-los-penales-.jpg",
    categoria: "apertura",
    fecha: "22 dic 2026",
    pagina: "racing-boca-trofeo-de-campeonas-femenino-0-0-penales-cronica-final.html"
  },
  {
    id: 297,
    titulo: "Ya están a la venta las entradas para Boca-Racing por el Trofeo de Campeonas",
    resumen: "Generales a $10.000 y plateas a $20.000, solo por Deportick. El partido es el sábado 19 de diciembre en Quilmes.",
    imagen: "https://upload.wikimedia.org/wikipedia/commons/0/0a/Quilmes_Cancha_Partido.jpg",
    categoria: "apertura",
    fecha: "16 dic 2026",
    pagina: "boca-racing-entradas-trofeo-de-campeonas-femenino-deportick-precios.html"
  },
  {
    id: 296,
    titulo: "Boca y Racing definen el Trofeo de Campeonas en el estadio de Quilmes",
    resumen: "El sábado 19 de diciembre, en el Centenario Ciudad de Quilmes, se juega el título y el único cupo argentino a la Libertadores 2027.",
    imagen: "boca-campeon-clausura-plantel-trofeo.jpg",
    categoria: "apertura",
    fecha: "16 dic 2026",
    pagina: "boca-racing-trofeo-de-campeonas-femenino-sabado-19-diciembre-estadio-quilmes.html"
  },
  {
    id: 295,
    titulo: "Boca revirtió el séptimo puesto del Apertura y sumó su estrella 33",
    resumen: "Del séptimo lugar al título del Clausura: el año de Boca y el Trofeo de Campeonas ante Racing, el 19 de diciembre, por el cupo a la Libertadores.",
    imagen: "boca-campeon-clausura-beso-trofeo.jpg",
    categoria: "apertura",
    fecha: "12 dic 2026",
    pagina: "boca-campeon-trofeo-de-campeonas-racing-cupo-libertadores-2027.html"
  },
  {
    id: 294,
    titulo: "Boca es campeón del Clausura: empató 1-1 con Talleres con gol de Troncoso a los 40'",
    resumen: "Talleres abrió el marcador a los 8' con gol de Primo, pero Carolina Troncoso igualó a los 40' del complemento y Boca ganó el Clausura con 33 puntos.",
    imagen: "boca-campeon-clausura-plantel-trofeo.jpg",
    categoria: "apertura",
    fecha: "12 dic 2026",
    pagina: "boca-campeon-clausura-femenino-empate-talleres-troncoso.html"
  },
  {
    id: 293,
    titulo: "Argentina quedó en el Grupo C del Mundial con España, Australia y Malaui",
    resumen: "La Selección de Portanova enfrentará a la campeona del mundo, a Australia y a Malaui en Brasil 2027, y buscará su primera victoria mundialista.",
    imagen: "https://fotos.perfil.com/2026/12/11/trim/1140/641/seleccion-argentina-en-el-sorteo-del-mundial-femenino-2027-2375134.jpg",
    categoria: "seleccion",
    fecha: "11 dic 2026",
    pagina: "argentina-grupo-c-espana-australia-malaui-mundial-femenino-2027.html"
  },
  {
    id: 292,
    titulo: "Quedaron definidos los grupos del Mundial Femenino 2027",
    resumen: "Se sortearon los ocho grupos de Brasil 2027 en Río de Janeiro. España, campeona del mundo, cayó con Argentina en el Grupo C.",
    imagen: "https://a3.espncdn.com/combiner/i?img=%2Fphoto%2F2026%2F1211%2Fr1758714_1296x729_16%2D9.jpg",
    categoria: "mundial2027",
    fecha: "11 dic 2026",
    pagina: "mundial-femenino-2027-grupos-definidos-sorteo.html"
  },
  {
    id: 291,
    titulo: "Mañana se sortea el Mundial 2027: hora, bombos y posibles rivales de Argentina",
    resumen: "El viernes 11, a las 13.30, en Río de Janeiro. Argentina está en el bombo 3 y puede caer en cualquier grupo menos el de Brasil.",
    imagen: "https://media.losandes.com.ar/p/dbb409079b898cab405ec9671d416490/adjuntos/368/imagenes/100/760/0100760324/1200x675/smart/mundial-femenino-brasil-2027.jpg",
    categoria: "mundial2027",
    fecha: "10 dic 2026",
    pagina: "manana-sorteo-mundial-femenino-2027-bombos-rivales-argentina.html"
  },
  {
    id: 290,
    titulo: "Boca y Talleres definen el campeón del Clausura este viernes en La Boutique",
    resumen: "Boca llega con 32 puntos y Talleres con 30. Si Boca gana o empata, será campeón; Talleres necesita ganar.",
    imagen: "https://www.clubtalleres.com.ar/wp-content/uploads/2026/11/Talleres-River-Clausura-2026-Resultado-1024x684.jpg",
    categoria: "apertura",
    fecha: "9 dic 2026",
    pagina: "boca-talleres-final-clausura-femenino-viernes-11-diciembre.html"
  },
  {
    id: 289,
    titulo: "Portanova: “Para el Mundial tenemos que jugar en nuestra mejor versión”",
    resumen: "Tras el 2-1 a Uruguay, el DT destacó el apoyo del público, la mejora del plantel y habló del camino al Mundial 2027.",
    imagen: "https://www.analisisdigital.com.ar/sites/default/files/styles/grande_900x507/public/imagenes/noticiasDigitales/german-portanova.jpg.webp?h=75236aa7&itok=iFmaq3Nt",
    categoria: "seleccion",
    fecha: "9 dic 2026",
    pagina: "portanova-para-el-mundial-tenemos-que-jugar-en-nuestra-mejor-version.html"
  },
  {
    id: 288,
    titulo: "Una Argentina imparable: la Selección sigue haciendo historia rumbo al Mundial 2027",
    resumen: "Empate en Brasil, primer triunfo ante Alemania y victoria ante Uruguay: la Selección llega al sorteo en su mejor momento.",
    imagen: "seleccion-gano-2-1-alemania-remate.jpg",
    categoria: "seleccion",
    fecha: "9 dic 2026",
    pagina: "seleccion-argentina-imparable-haciendo-historia-rumbo-mundial-2027.html"
  },
  {
    id: 287,
    titulo: "Argentina venció 2-1 a Uruguay con doblete de Holzheier y cerró 2026 con triunfo",
    resumen: "Holzheier marcó dos veces, Uruguay descontó en contra y la Selección ganó el amistoso en Barracas Central.",
    imagen: "https://www.rosario3.com/__export/1796472330865/sites/rosario3/img/2026/12/05/argentina_femenina.jpg_2106848869.jpg",
    categoria: "seleccion",
    fecha: "9 dic 2026",
    pagina: "argentina-vencio-2-1-uruguay-doblete-holzheier-cierre-2026.html"
  },
  {
    id: 286,
    titulo: "Crónica: Argentina 2-1 Alemania, con los titulares, los goles y las claves del partido histórico",
    resumen: "Nüsken puso en ventaja a Alemania, Holzheier empató antes del descanso y Maricel Pereyra selló el 2-1. Los equipos, las jugadas y las voces de las alemanas.",
    imagen: "https://img.lagaceta.com.ar/fotos/notas/2026/11/30/las-elegidas-11-titulares-dispuso-portanova-posan-estadio-nico-diego-armando-maradona-antes-pitazo-inicial-1164943-094131.jpg",
    categoria: "seleccion",
    fecha: "30 nov 2026",
    pagina: "cronica-argentina-2-1-alemania-titulares-goles-estadio-unico.html"
  },
  {
    id: 285,
    titulo: "La Selección femenina hizo historia: venció 2-1 a Alemania en la reinauguración del Estadio Único",
    resumen: "Argentina dio vuelta el partido con goles de Agostina Holzheier y Maricel Pereyra y le ganó por primera vez a Alemania, bicampeona mundial.",
    imagen: "seleccion-gano-2-1-alemania-remate.jpg",
    categoria: "seleccion",
    fecha: "30 nov 2026",
    pagina: "seleccion-femenina-hizo-historia-vencio-2-1-alemania-estadio-unico.html"
  },
  {
    id: 284,
    titulo: "20.150 hinchas en la reinauguración del Estadio Único con la Selección femenina",
    resumen: "El fútbol volvió a La Plata con una multitud que acompañó al equipo de Portanova en la victoria 2-1 ante Alemania.",
    imagen: "estadio-unico-publico-seleccion-alemania.jpg",
    categoria: "seleccion",
    fecha: "30 nov 2026",
    pagina: "mas-de-20-mil-personas-reinauguracion-estadio-unico-seleccion-femenina.html"
  },
  {
    id: 283,
    titulo: "Portanova, tras vencer a Alemania: “Vamos por buen camino”",
    resumen: "El entrenador se mostró orgulloso de sus jugadoras, destacó la alegría que le dieron a la gente y pidió que no los subestimen.",
    imagen: "portanova-conferencia-tras-alemania.jpg",
    categoria: "seleccion",
    fecha: "30 nov 2026",
    pagina: "portanova-vamos-por-buen-camino-tras-victoria-alemania.html"
  },
  {
    id: 282,
    titulo: "Después de ganarle a Alemania, la Selección está obligada a ganarle a Uruguay",
    resumen: "El equipo de Portanova cierra el año el viernes 4 de diciembre en Barracas Central. Tras el 2-1, el clásico rioplatense ya no admite un tropiezo.",
    imagen: "https://statics.bigbangnews.com/2026/11/6b0d6896088db.jpg",
    categoria: "seleccion",
    fecha: "30 nov 2026",
    pagina: "seleccion-obligada-ganarle-uruguay-cierre-2026.html"
  },
  {
    id: 281,
    titulo: "Aldana Cometti: “Ya no molestamos, ya somos parte”",
    resumen: "La capitana habló antes del amistoso con Alemania: hambre, balance positivo del año y el objetivo de pasar de ronda en el Mundial 2027.",
    imagen: "https://www.infobae.com/resizer/v2/M4UN5U6WOFHHNHH2TI6PUHW6IM.jpg?auth=f4363ffb57841f8c5c1fd1ecde0bd571ef5eeb53facc602f2681b7c539c8e383&smart=true&width=800&height=533&quality=85",
    categoria: "seleccion",
    fecha: "27 nov 2026",
    pagina: "cometti-ya-no-molestamos-ya-somos-parte-seleccion-femenina.html"
  },
  {
    id: 280,
    titulo: "Portanova, antes de Alemania: “Intentamos competir de igual a igual”",
    resumen: "El entrenador habló de la identidad que construyó el equipo, de la exigencia de enfrentar a una potencia y de cerrar bien 2026.",
    imagen: "https://www.infobae.com/resizer/v2/OKHTF7GWWRAXHPO5XH2UFPYQDE.jpg?auth=ea091bb18b2d4dad061f3f1c437085f55bdcc4e23442accc32975ab5b64deec8&smart=true&width=800&height=533&quality=85",
    categoria: "seleccion",
    fecha: "27 nov 2026",
    pagina: "portanova-competimos-de-igual-a-igual-previa-alemania.html"
  },
  {
    id: 279,
    titulo: "Ferro vuelve a jugar en su estadio principal después de dos años",
    resumen: "El equipo femenino recibe a SAT este sábado a las 9 en el Arq. Ricardo Etcheverri. Entrada libre y gratuita, y último partido del año.",
    imagen: "https://www.ferrocarriloeste.org.ar/wp-content/uploads/2025/05/f.equipo-scaled.jpg",
    categoria: "apertura",
    fecha: "26 nov 2026",
    pagina: "ferro-vuelve-a-jugar-en-su-estadio-principal-ante-sat.html"
  },
  {
    id: 278,
    titulo: "Argentina vs Alemania: ya están las entradas y el domingo se reinaugura el Estadio Único",
    resumen: "El amistoso es el domingo 29 de noviembre en La Plata. Entradas solo online por Deportick: General $15.000 y Platea $25.000.",
    imagen: "https://www.infobae.com/resizer/v2/ZLLRM32QEJHAZEEB4YM2V7I2OA.jpg?auth=6be58f08d5ef991889e916e2454b278851c41086db2ecbabdb3c6b38c2b1ed11&smart=true&width=800&height=533&quality=85",
    categoria: "seleccion",
    fecha: "25 nov 2026",
    pagina: "argentina-alemania-entradas-reinauguracion-estadio-unico-la-plata.html"
  },
  {
    id: 277,
    titulo: "Homenaje a Indiana Fernández: la cancha 10 de Banfield llevará su nombre",
    resumen: "Tras siete años como entrenadora del fútbol femenino del Taladro, Indiana se despidió con un homenaje. La reemplaza Josefina Duffo.",
    imagen: "https://www.inforegion.com.ar/wp-content/uploads/2026/11/indiana.jpg",
    categoria: "apertura",
    fecha: "25 nov 2026",
    pagina: "banfield-homenaje-indiana-fernandez-cancha-10-josefina-duffo.html"
  },
  {
    id: 276,
    titulo: "All Boys es campeón del Reducido de la Primera B tras ganarle a Vélez",
    resumen: "Las Albas, que nunca habían jugado en Primera, cerraron su año histórico con el título en la final única del Amalfitani.",
    imagen: "https://caallboys.com.ar/wp-content/uploads/2026/11/Picsart_26-11-16_18-57-17-836.jpg-1200x600.jpeg",
    categoria: "apertura",
    fecha: "23 nov 2026",
    pagina: "all-boys-campeon-del-reducido-primera-b-le-gano-a-velez.html"
  },
  {
    id: 275,
    titulo: "Talleres le ganó a River y define el Clausura con Boca en La Boutique",
    resumen: "Las Matadoras ganaron 2-0 el partido postergado y quedaron a dos puntos de Boca. En la última fecha, el que gane será campeón.",
    imagen: "https://www.clubtalleres.com.ar/wp-content/uploads/2026/11/Talleres-River-Clausura-2026-Resultado-1024x684.jpg",
    categoria: "apertura",
    fecha: "23 nov 2026",
    pagina: "talleres-le-gano-a-river-y-define-el-clausura-con-boca-en-la-boutique.html"
  },
  {
    id: 274,
    titulo: "Sedes confirmadas para los próximos Mundiales femeninos: 2031 y 2035",
    resumen: "Estados Unidos, México, Costa Rica y Jamaica organizarán 2031; Inglaterra, Irlanda del Norte, Gales y Escocia, 2035.",
    imagen: "https://livesport-ott-images.ssl.cdn.cra.cz/r900xfq60/5b5f9b25-2a0d-4f92-a8aa-1b4e1102ec17.jpeg",
    categoria: "internacional",
    fecha: "23 nov 2026",
    pagina: "fifa-confirmo-sedes-mundiales-femeninos-2031-2035.html"
  },
  {
    id: 273,
    titulo: "Confirmado: la Selección femenina jugará con Uruguay el 4 de diciembre",
    resumen: "El equipo de Portanova cerrará 2026 con un clásico rioplatense en Buenos Aires, cinco días después del partido con Alemania.",
    imagen: "https://www.infobae.com/resizer/v2/OI4FHU6CSRGDTBHDFTO2EO4GBM.jpg?auth=d07c8dd3bb58557f8ddc06a508ce1016412fe6f108b1572f8f88a80ca5b13105&smart=true&width=800&height=533&quality=85",
    categoria: "seleccion",
    fecha: "18 nov 2026",
    pagina: "confirmado-amistoso-seleccion-femenina-uruguay-4-de-diciembre.html"
  },
  {
    id: 272,
    titulo: "Talleres y Boca pueden ser campeones del Clausura: qué tiene que pasar",
    resumen: "Boca lidera con 32 puntos y le queda un partido; Talleres tiene 27 y dos por jugar. Los escenarios para el título.",
    imagen: "https://www.clubtalleres.com.ar/wp-content/uploads/2026/09/Festejo-vs-Belgrano-Clausura-2026.jpg",
    categoria: "apertura",
    fecha: "18 nov 2026",
    pagina: "talleres-y-boca-pueden-ser-campeones-del-clausura-que-tiene-que-pasar.html"
  },
  {
    id: 271,
    titulo: "Vélez y All Boys juegan este sábado en el José Amalfitani la final de la Primera B",
    resumen: "Las Fortineras y las Albas, ya ascendidas a Primera, definen el sábado a las 17 al campeón del Reducido, en final única. Bono Contribución: $10.000.",
    imagen: "https://velez.com.ar/img/noticias/26/gr/img_7172.jpeg",
    categoria: "apertura",
    fecha: "18 nov 2026",
    pagina: "velez-all-boys-final-primera-b-reducido-jose-amalfitani.html"
  },
  {
    id: 270,
    titulo: "Newell's y Unión de Santa Fe descendieron a la Primera B",
    resumen: "Las Leprosas confirmaron la caída el 6 de noviembre y las Tatengues, tras el 4-1 de Racing. Los dos jugarán en la Segunda División en 2027.",
    imagen: "https://media.lacapital.com.ar/p/21a08e770f97b7c4a2ee9d404cbf0233/adjuntos/203/imagenes/102/227/0102227874/1200x675/smart/image-51jpg.jpg",
    categoria: "apertura",
    fecha: "17 nov 2026",
    pagina: "newells-y-union-descendieron-a-la-primera-b-2027.html"
  },
  {
    id: 269,
    titulo: "Vélez y All Boys ascendieron a Primera y se suman a Platense y Central",
    resumen: "Las Fortineras y las Albas ganaron sus semifinales del Reducido y ya tienen lugar en 2027. Se enfrentarán en la final de la B.",
    imagen: "https://velez.com.ar/img/noticias/26/gr/img_6562.jpeg",
    categoria: "apertura",
    fecha: "17 nov 2026",
    pagina: "velez-y-all-boys-ascendieron-a-primera-se-suman-a-platense-y-central.html"
  },
  {
    id: 268,
    titulo: "Todo sobre el descenso de Unión: un año en Primera con tres victorias",
    resumen: "Las Tatengues cayeron 4-1 con Racing y jugarán en la Primera B en 2027. Los números de su primer año en la máxima categoría.",
    imagen: "https://www.racingclub.com.ar/fotos/racing-vs-union-fecha-14-del-torneo-clausura/_cal3888.webp",
    categoria: "apertura",
    fecha: "17 nov 2026",
    pagina: "todo-sobre-el-descenso-de-union-de-santa-fe-primera-b-2027.html"
  },
  {
    id: 267,
    titulo: "Todo sobre el descenso de Newell's: del título a la Primera B en un año",
    resumen: "Campeona del Apertura y de la Copa Federal en 2025, la Lepra perdió la categoría con dos victorias en 26 partidos.",
    imagen: "https://media.lacapital.com.ar/p/70fb93faa37bee7b4dd27c86691a0ece/adjuntos/203/imagenes/102/233/0102233568/1200x675/smart/imagepng.png",
    categoria: "apertura",
    fecha: "17 nov 2026",
    pagina: "todo-sobre-el-descenso-de-newells-del-campeonato-a-la-primera-b.html"
  },
  {
    id: 266,
    titulo: "All Boys ascendió a Primera por primera vez en su historia",
    resumen: "Las Albas igualaron 1-1 con Camioneros, ganaron la semifinal del Reducido 3-2 en el global y jugarán en Primera en 2027.",
    imagen: "https://caallboys.com.ar/wp-content/uploads/2026/11/Picsart_26-11-16_18-57-17-836.jpg-1200x600.jpeg",
    categoria: "apertura",
    fecha: "17 nov 2026",
    pagina: "all-boys-ascendio-a-primera-por-primera-vez-empato-con-camioneros.html"
  },
  {
    id: 265,
    titulo: "Vélez volvió a Primera: empató con El Porvenir y va por el título de la B",
    resumen: "Las Fortineras ganaron la serie 4-2 y regresaron a la máxima categoría un año después de su descenso. Ahora van por la final.",
    imagen: "https://velez.com.ar/img/noticias/26/gr/img_7172.jpeg",
    categoria: "apertura",
    fecha: "17 nov 2026",
    pagina: "velez-volvio-a-primera-empato-con-el-porvenir-y-va-por-el-titulo-de-la-b.html"
  },
  {
    id: 264,
    titulo: "La Reserva de Talleres se coronó campeona: el primer título del interior",
    resumen: "Las Matadoras ganaron el Torneo de Juveniles de AFA 2026 y recibieron la copa tras vencer 2-1 a Racing.",
    imagen: "https://www.clubtalleres.com.ar/wp-content/uploads/2026/10/Reserva-fem-1024x576.jpg",
    categoria: "apertura",
    fecha: "17 nov 2026",
    pagina: "talleres-reserva-campeona-primer-titulo-afa-juveniles-femenino-2026.html"
  },
  {
    id: 263,
    titulo: "Racing goleó 5-1 a Independiente y se quedó con el clásico en el Cilindro",
    resumen: "Doblete de Marleidy Cossio y goles de Ramírez, Bueno y Moreno en el clásico de Avellaneda, por la Fecha 13 del Clausura.",
    imagen: "https://www.racingclub.com.ar/fotos/racing-vs-independiente-fecha-13-del-torneo-clausura/_cal0665.webp",
    categoria: "apertura",
    fecha: "17 nov 2026",
    pagina: "racing-goleo-5-1-a-independiente-clasico-de-avellaneda-en-el-cilindro.html"
  },
  {
    id: 262,
    titulo: "La Selección Argentina cerrará el año con Alemania y Uruguay",
    resumen: "Argentina jugará con Alemania el 29 de noviembre en La Plata y con Uruguay el 4 de diciembre, en una sede a confirmar.",
    imagen: "https://www.infobae.com/resizer/v2/OI4FHU6CSRGDTBHDFTO2EO4GBM.jpg?auth=d07c8dd3bb58557f8ddc06a508ce1016412fe6f108b1572f8f88a80ca5b13105&smart=true&width=800&height=533&quality=85",
    categoria: "seleccion",
    fecha: "17 nov 2026",
    pagina: "seleccion-argentina-femenina-uruguay-4-de-diciembre-alemania-la-plata.html"
  },
  {
    id: 261,
    titulo: "Mundial 2027: las entradas salen a la venta el 1 de diciembre",
    resumen: "La FIFA abre la venta a las 10 de Brasil, con entradas desde 30 reales por partido y tres tipos de abono, incluido el de seguir a Brasil.",
    imagen: "https://digitalhub.fifa.com/transform/00d34081-bcaa-4c93-af55-6cf3dab394f1/FIFA-Women-s-World-Cup-Brazil-2027-ticket-sales",
    categoria: "mundial2027",
    fecha: "17 nov 2026",
    pagina: "mundial-2027-entradas-a-la-venta-1-de-diciembre-como-seguir-a-brasil.html"
  },
  {
    id: 260,
    titulo: "Fecha 13 del Clausura: Banfield-River y Talleres-San Luis, los partidos grandes",
    resumen: "Ocho partidos entre el miércoles 11 y el viernes 13 de noviembre, todos por LPF Play. Boca, líder con 26 puntos, recibe a SAT en Casa Amarilla.",
    imagen: "https://pxbcdn.eldiariodelarepublica.com/republica/092026/1790593449677.jpg",
    categoria: "apertura",
    fecha: "10 nov 2026",
    pagina: "fecha-13-clausura-programacion-banfield-river-talleres-san-luis-boca-sat.html"
  },
  {
    id: 259,
    titulo: "Boca empató 1-1 con Lanús y sigue puntero del Clausura",
    resumen: "Las Gladiadoras igualaron en Valentín Alsina, llegaron a 26 puntos y mantienen la cima, pero Talleres, Banfield y San Luis FC quedaron a dos.",
    imagen: "https://pxbcdn.eldiariodelarepublica.com/republica/102026/1791065146887.jpg",
    categoria: "apertura",
    fecha: "10 nov 2026",
    pagina: "boca-empato-con-lanus-1-1-sigue-puntero-clausura-fecha-12.html"
  },
  {
    id: 258,
    titulo: "River le ganó a Gimnasia y se prende en la pelea del Clausura",
    resumen: "Las Millonarias vencieron 2-1 en el River Camp, llegaron a 17 puntos y están a nueve de Boca con tres partidos menos.",
    imagen: "superclasico.jpg",
    categoria: "apertura",
    fecha: "10 nov 2026",
    pagina: "river-vencio-a-gimnasia-y-se-prende-en-la-pelea-clausura-fecha-12.html"
  },
  {
    id: 257,
    titulo: "San Lorenzo goleó 5-1 a Independiente con triplete de Zacmon",
    resumen: "Las Santitas llegaron a 22 puntos con un partido menos y son las líderes de la Tabla Anual, con 57.",
    imagen: "https://vamosciclon.com/wp-content/uploads/2026/10/las-santitas-san-lorenzo-gano-clasico-huracan-1536x864.webp",
    categoria: "apertura",
    fecha: "10 nov 2026",
    pagina: "san-lorenzo-goleo-5-1-a-independiente-triplete-zacmon-clausura-fecha-12.html"
  },
  {
    id: 256,
    titulo: "Alexia Putellas estrenó sus propios botines Nike en la Barclays WSL",
    resumen: "Un modelo exclusivo dorado y blanco, diseñado por la tres veces Balón de Oro, con su logo personal y un mensaje grabado adentro.",
    imagen: "https://www.infobae.com/resizer/v2/QBV4MPGDMNCJ7J6CG53OKTJW5I.JPG?auth=154704dd242fb94b7b3b44966c27696787244659927e7a86a7cee1df3f5d3037&smart=true&width=1200&height=630&quality=85",
    categoria: "internacional",
    fecha: "3 nov 2026",
    pagina: "alexia-putellas-botines-nike-exclusivos-barclays-wsl.html"
  },
  {
    id: 255,
    titulo: "Vuelve el fútbol femenino argentino: así se juega la Fecha 12",
    resumen: "Tras el parate por la fecha FIFA y la Libertadores, la Primera A retoma el Segundo Torneo 2026 entre el jueves 5 y el sábado 7 de noviembre.",
    imagen: "https://pxbcdn.eldiariodelarepublica.com/republica/102026/1791065146887.jpg",
    categoria: "apertura",
    fecha: "3 nov 2026",
    pagina: "vuelve-el-futbol-femenino-argentino-fecha-12-segundo-torneo-2026.html"
  },
  {
    id: 254,
    titulo: "Libertadores Femenina 2026: cuánto ganó cada campeona y quiénes fueron las goleadoras",
    resumen: "Cruzeiro cobró US$ 2,05 millones, Corinthians US$ 600 mil y Santa Fe US$ 250 mil. Vic Albuquerque, Zamorano y Byanca cerraron con 6 goles.",
    imagen: "https://static.centraldatoca.com/2026/11/Elenco-do-Cruzeiro-comemora-o-titulo-da-Libertadores.jpg",
    categoria: "libertadores",
    fecha: "3 nov 2026",
    pagina: "premios-libertadores-femenina-2026-cruzeiro-santa-fe-olimpia-goleadoras.html"
  },
  {
    id: 253,
    titulo: "Cruzeiro remontó un 0-3 ante Corinthians y es campeón de la Libertadores Femenina",
    resumen: "Las Cabulosas empataron 4-4 en el último minuto y ganaron 5-4 por penales en Quito. Primer título continental del club, en su debut en el torneo.",
    imagen: "https://lasfutbolistas.com/wp-content/uploads/2026/11/HWAi_DpWsAAR1hQ.jpg",
    categoria: "libertadores",
    fecha: "2 nov 2026",
    pagina: "cruzeiro-campeon-libertadores-femenina-remontada-corinthians-penales.html"
  },
  {
    id: 252,
    titulo: "Locura en Belo Horizonte: así recibieron los hinchas de Cruzeiro a las campeonas de América",
    resumen: "Bombos y bengalas en Confins, desfile en auto abierto y un gimnasio lleno en Barro Preto: la bienvenida a las Cabulosas con la copa.",
    imagen: "https://static.centraldatoca.com/2026/11/cabulosasconfins.jpg",
    categoria: "libertadores",
    fecha: "2 nov 2026",
    pagina: "cruzeiro-recibimiento-hinchas-confins-barro-preto-libertadores-femenina.html"
  },
  {
    id: 251,
    titulo: "Cruzeiro, campeón de la Libertadores, enfrentará al Barcelona en la Copa de Campeonas de la FIFA",
    resumen: "Será el 27 de enero de 2027 en el Nu Stadium de Miami, en las semifinales del torneo que reúne a las campeonas de cada confederación.",
    imagen: "https://lasfutbolistas.com/wp-content/uploads/2026/11/1000811526.jpg",
    categoria: "internacional",
    fecha: "2 nov 2026",
    pagina: "cruzeiro-barcelona-semifinal-copa-campeonas-fifa-miami.html"
  },
  {
    id: 250,
    titulo: "Gotham ganó su primer NWSL Shield y Ashley Sánchez igualó el récord de goles",
    resumen: "Gotham cerró la temporada regular con 61 puntos, Seattle sacó el último boleto a playoffs y Sánchez ganó la Bota de Oro con 20 goles.",
    imagen: "https://www.theixsports.com/wp-content/uploads/2026/11/2026-11-02T003556Z_2127649843_MT1USATODAY30252159_RTRMADP_3_NWSL-UTAH-ROYALS-FC-AT-NJ-NY-GOTHAM-FC-780x520.jpg",
    categoria: "internacional",
    fecha: "2 nov 2026",
    pagina: "gotham-primer-nwsl-shield-playoffs-cruces-ashley-sanchez-bota-de-oro.html"
  },
  {
    id: 249,
    titulo: "Corinthians y Cruzeiro jugarán la final de la Libertadores Femenina el sábado 31 de octubre",
    resumen: "Las Brabas remontaron 2-1 a Santa Fe y las Cabulosas, en su debut, vencieron 1-0 a Olimpia. La final es en el Rodrigo Paz Delgado, de Quito.",
    imagen: "https://lncimg.lance.com.br/cdn-cgi/image/width=950,quality=60,fit=pad,format=webp/uploads/2026/10/corinthians-avanca-final-libertadores-feminina-1920x1280.jpg",
    categoria: "libertadores",
    fecha: "29 oct 2026",
    pagina: "corinthians-cruzeiro-final-libertadores-femenina-31-octubre.html"
  },
  {
    id: 248,
    titulo: "Argentina cayó por penales ante Ghana y quedó afuera del Mundial Sub-17 femenino",
    resumen: "La Sub-17 empató 1-1 con un cabezazo de Mercedes Diz a los 86 minutos y perdió 5-4 en la tanda. Se despidió en octavos, en su primer Mundial.",
    imagen: "https://assets1.afa.com.ar/2025/LEA-2026/OCTUBRE/IMG_1244.JPG.jpeg",
    categoria: "seleccion",
    fecha: "28 oct 2026",
    pagina: "argentina-cayo-penales-ghana-eliminada-mundial-sub-17-femenino.html"
  },
  {
    id: 247,
    titulo: "Argentina juega hoy ante Ghana por los octavos del Mundial Sub-17 femenino",
    resumen: "La Albiceleste de Christian Meloni busca en Rabat un lugar en los cuartos de final de su primer Mundial. Mercedes Diz llega con seis goles.",
    imagen: "https://assets1.afa.com.ar/2025/LEA-2026/OCTUBRE/IMG_1244.JPG.jpeg",
    categoria: "seleccion",
    fecha: "28 oct 2026",
    pagina: "argentina-ghana-octavos-mundial-sub-17-femenino-hoy.html"
  },
  {
    id: 246,
    titulo: "Platense es el primer campeón del Sub-12 femenino de AFA: goleó 4-1 a Vélez",
    resumen: "Las Calamares llegaron a 23 puntos en la última fecha en el Predio Lionel Messi. Independiente fue segundo y Banfield, tercero.",
    imagen: "https://www.infobae.com/resizer/v2/TZYCPXYXCZFOPIBRIXW32RUG3A.jpg?auth=fdc28b4bb723664614b0ba2979210a1516b44d3159d35a3baf05d1ed29e4a056&smart=true&width=1200&height=800&quality=85",
    categoria: "apertura",
    fecha: "28 oct 2026",
    pagina: "platense-campeon-primer-torneo-sub-12-femenino-afa.html"
  },
  {
    id: 245,
    titulo: "Balón de Oro femenino 2026: las 30 nominadas, el top 10 y todos los premios de la gala",
    resumen: "Alexia Putellas ganó, por delante de Ewa Pajor y Khadija Shaw. Repaso de la lista completa, el ranking final y los premios a portera, entrenador, joven y club.",
    imagen: "https://www.infobae.com/resizer/v2/IRFMLV6BEJEUPCJCRID3NDZZHQ.jpg?auth=da299399b495ae91c5cd9f04b55fb1b62ab0bc1cec061d3bf605c2dc007954fc&smart=true&width=1200&height=675&quality=85",
    categoria: "internacional",
    fecha: "26 oct 2026",
    pagina: "balon-de-oro-femenino-2026-nominadas-top-10-premios.html"
  },
  {
    id: 244,
    titulo: "Alexia Putellas ganó su tercer Balón de Oro, cuatro años después del último",
    resumen: "La jugadora del London City Lionesses igualó a Aitana Bonmatí con tres premios. Ewa Pajor fue segunda y Khadija Shaw, tercera.",
    imagen: "https://www.infobae.com/resizer/v2/QBV4MPGDMNCJ7J6CG53OKTJW5I.JPG?auth=154704dd242fb94b7b3b44966c27696787244659927e7a86a7cee1df3f5d3037&smart=true&width=1200&height=630&quality=85",
    categoria: "internacional",
    fecha: "26 oct 2026",
    pagina: "alexia-putellas-gano-tercer-balon-de-oro-2026.html"
  },
  {
    id: 243,
    titulo: "Lula fue reelecto y Brasil va por el mejor Mundial femenino de la historia",
    resumen: "El presidente ganó el balotaje con el 51,79%. El Mundial 2027, del 24 de junio al 25 de julio, será el primero en Sudamérica y ya tiene ley propia.",
    imagen: "https://media.losandes.com.ar/p/dbb409079b898cab405ec9671d416490/adjuntos/368/imagenes/100/760/0100760324/1200x675/smart/mundial-femenino-brasil-2027.jpg",
    categoria: "mundial2027",
    fecha: "26 oct 2026",
    pagina: "lula-reelecto-mundial-femenino-2027-brasil-mejor-mundial.html"
  },
  {
    id: 242,
    titulo: "Olimpia y Cruzeiro completan las semifinales de la Libertadores Femenina: así se juegan el miércoles",
    resumen: "Olimpia eliminó a Deportivo Cali con un gol en el último minuto y Cruzeiro goleó 3-0 a Libertad. Semis: Corinthians-Santa Fe y Olimpia-Cruzeiro.",
    imagen: "https://cdn.esbrasil.com.br/wp-content/uploads/2026/10/jogadoras-do-cruzeiro-comemoram-gol-contra-o-olimpia-235801.webp",
    categoria: "libertadores",
    fecha: "26 oct 2026",
    pagina: "olimpia-cruzeiro-semifinales-libertadores-femenina-corinthians-santa-fe.html"
  },
  {
    id: 241,
    titulo: "Corinthians goleó 5-0 a Dragonas IDV en el segundo tiempo y se cita con Santa Fe en semifinales",
    resumen: "El campeón vigente dejó afuera a la única ecuatoriana que seguía en carrera, con todos los goles después del descanso.",
    imagen: "https://imagenes2.eltiempo.com/files/image_1200_535/files/fp/uploads/2026/10/21/6ad92df170dc9.r_d.1455-582-4000.jpeg",
    categoria: "libertadores",
    fecha: "24 oct 2026",
    pagina: "corinthians-goleo-5-0-dragonas-idv-cuartos-libertadores-femenina.html"
  },
  {
    id: 240,
    titulo: "Santa Fe eliminó por penales a Palmeiras tras remontar un 0-2 y es semifinalista de la Libertadores Femenina",
    resumen: "Las colombianas empataron 2-2 en el último minuto, ganaron 3-2 desde los doce pasos y ahora van por Corinthians.",
    imagen: "https://www.semana.com/resizer/v2/356GOJE6VRB4RNEHMPYUNNF2AE.jpg?smart=true&auth=856f2b10944ee5e507500f50e9a7d5f71c9da8ba1b79599c02eed5e40decceb7&width=1280&height=720",
    categoria: "libertadores",
    fecha: "24 oct 2026",
    pagina: "santa-fe-elimino-palmeiras-penales-cuartos-libertadores-femenina.html"
  },
  {
    id: 239,
    titulo: "Argentina goleó 5-1 a Marruecos con triplete de Mercedes Diz y pasó a octavos del Mundial Sub-17",
    resumen: "La Sub-17 cerró el Grupo A en segundo lugar y logró por primera vez el pase a la fase final de un Mundial de la categoría.",
    imagen: "https://assets1.afa.com.ar/2025/LEA-2026/OCTUBRE/IMG_1244.JPG.jpeg",
    categoria: "seleccion",
    fecha: "23 oct 2026",
    pagina: "argentina-goleo-5-1-marruecos-hat-trick-mercedes-diz-octavos-mundial-sub-17.html"
  },
  {
    id: 238,
    titulo: "Cruzeiro goleó 3-0 a Olimpia, cerró el Grupo C con puntaje perfecto y va con Libertad",
    resumen: "Gisseli, Marília y Rafa Levis marcaron para la debutante, que terminó primera. Olimpia, pese a perder, también clasificó a cuartos.",
    imagen: "https://cdn.esbrasil.com.br/wp-content/uploads/2026/10/jogadoras-do-cruzeiro-comemoram-gol-contra-o-olimpia-235801.webp",
    categoria: "libertadores",
    fecha: "23 oct 2026",
    pagina: "cruzeiro-goleo-3-0-olimpia-lider-grupo-c-libertadores-femenina.html"
  },
  {
    id: 237,
    titulo: "Deportivo Cali ganó 3-2 a la U de Chile, lideró el Grupo D y eliminó a las chilenas",
    resumen: "María Morales marcó dos veces y Cali avanzó como primero del grupo. En cuartos jugará con Olimpia el domingo 25.",
    imagen: "https://www.contragolpe.cl/wp-content/uploads/2026/10/55605102417_363fec8826_k-e1792704873549.jpg",
    categoria: "libertadores",
    fecha: "23 oct 2026",
    pagina: "deportivo-cali-vencio-3-2-universidad-de-chile-libertadores-femenina.html"
  },
  {
    id: 236,
    titulo: "Infantino confirmó que el primer Mundial de Clubes femenino será en Estados Unidos",
    resumen: "Se jugará del 5 al 30 de enero de 2028, con 19 participantes y cuadro final de 16. Ya hay siete clubes clasificados, entre ellos Corinthians.",
    imagen: "https://www.infobae.com/resizer/v2/B33X4P2S7RBB3LAORM4C4GPPME.png?auth=af21c1b7cd84fe4e9d62595e45052c2dd4e0c471eca4ba25cb22c5e5365e5dbd&smart=true&width=1200&height=700&quality=85",
    categoria: "internacional",
    fecha: "23 oct 2026",
    pagina: "infantino-confirmo-mundial-de-clubes-femenino-estados-unidos-2028.html"
  },
  {
    id: 235,
    titulo: "Es oficial: la Selección femenina juega con Alemania el 29 de noviembre en La Plata",
    resumen: "El amistoso reinaugurará el Estadio Único Diego Armando Maradona, en la fecha FIFA de fin de año. Aún no se informó el horario.",
    imagen: "https://www.infobae.com/resizer/v2/OKV3TAYKWJD67C5AV227FN7PEU.jpg?auth=e181c3a29a28a7eaac10b6c0a7ce7d44582e486df969c10f362192de08365f32&smart=true&width=1200&height=630&quality=85",
    categoria: "seleccion",
    fecha: "23 oct 2026",
    pagina: "argentina-alemania-29-noviembre-estadio-unico-seleccion-femenina.html"
  },
  {
    id: 234,
    titulo: "Triplete de Ceballos, pero no alcanzó: Belgrano le ganó 4-2 a Universitario y quedó afuera de la Libertadores",
    resumen: "Las Piratas dieron vuelta el partido, pero el 1-1 entre Palmeiras e Independiente del Valle les cerró la puerta de los cuartos en su primera Libertadores.",
    imagen: "https://hoydia.com.ar/wp-content/uploads/2026/10/Las-Piratas-ganaron-pero-quedaron-afuera-de-la-Libertadores-1024x683-optimized.jpg",
    categoria: "libertadores",
    fecha: "22 oct 2026",
    pagina: "belgrano-gano-4-2-universitario-quedo-afuera-libertadores-femenina.html"
  },
  {
    id: 233,
    titulo: "Amistoso internacional: Talleres vuelve a jugar con Alianza Lima el sábado en Matute",
    resumen: "Tras perder 1-0 en el estreno de su primera gira internacional, el equipo cordobés vuelve a enfrentar a Alianza Lima el sábado 24 a las 17, con público.",
    imagen: "https://canalshowsport.com.ar/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-21-at-3.12.16-PM-2048x1638-1.jpeg",
    categoria: "apertura",
    fecha: "22 oct 2026",
    pagina: "talleres-alianza-lima-amistoso-internacional-sabado-matadoras.html"
  },
  {
    id: 232,
    titulo: "Quedaron definidos los primeros cruces de cuartos: Corinthians–Dragonas IDV y Palmeiras–Santa Fe",
    resumen: "Con los Grupos A y B cerrados, el sábado 24 se juegan los dos primeros cuartos de final. Los otros dos se definen con la última fecha de los Grupos C y D.",
    imagen: "https://imagenes2.eltiempo.com/files/image_1200_535/files/fp/uploads/2026/10/21/6ad92df170dc9.r_d.1455-582-4000.jpeg",
    categoria: "libertadores",
    fecha: "22 oct 2026",
    pagina: "cuartos-libertadores-femenina-corinthians-dragonas-palmeiras-santa-fe.html"
  },
  {
    id: 231,
    titulo: "Empate que sirvió a las dos: Palmeiras y Dragonas IDV igualaron 1-1 y pasaron a cuartos",
    resumen: "Bia Zaneratto abrió de penal y Evelyn Burgos empató a los 83'. Palmeiras jugará con Santa Fe y Dragonas IDV con Corinthians.",
    imagen: "https://imagenes.teleamazonas.com/files/og_thumbnail/uploads/2026/09/14/6aa84c11d07dd.jpeg",
    categoria: "libertadores",
    fecha: "22 oct 2026",
    pagina: "palmeiras-dragonas-idv-empataron-1-1-cuartos-libertadores-femenina.html"
  },
  {
    id: 230,
    titulo: "Corinthians no tuvo piedad: goleó 5-1 a Santa Fe y cerró el Grupo A como líder",
    resumen: "Kelly Ibargüen adelantó a las colombianas a los 4 minutos, pero el tricampeón vigente respondió con goles de Duda Sampaio, Albuquerque, Aquino (2) y Robledo.",
    imagen: "https://imagenes2.eltiempo.com/files/image_1200_535/files/fp/uploads/2026/10/21/6ad92df170dc9.r_d.1455-582-4000.jpeg",
    categoria: "libertadores",
    fecha: "22 oct 2026",
    pagina: "corinthians-goleo-5-1-santa-fe-libertadores-femenina.html"
  },
  {
    id: 229,
    titulo: "Banini cerró con gol la despedida de Colo-Colo: 3-0 a Caracas y \"nos vamos tristes\"",
    resumen: "Eliminada desde la fecha 2, Colo-Colo ganó su único partido del torneo con goles de Yanara Aedo, Mary Valencia y Estefanía Banini en el 90+2'.",
    imagen: "https://www.contragolpe.cl/wp-content/uploads/2026/10/HVL5IFGWEAA_buo-e1792621840754.jpeg",
    categoria: "libertadores",
    fecha: "22 oct 2026",
    pagina: "colo-colo-gano-3-0-caracas-banini-nos-vamos-tristes.html"
  },
  {
    id: 228,
    titulo: "Belgrano se juega la clasificación hoy ante Universitario: hora y dónde verlo",
    resumen: "La Pirata cordobesa necesita ganar esta noche (21 hs) y esperar que Independiente del Valle no sume ante Palmeiras. Se ve por Telefe Córdoba y Pluto TV.",
    imagen: "https://www.infobae.com/resizer/v2/RDJGNWUT3FFWDFFCJ73PB4HY3A.jfif?auth=38d697d35d059658b51f559d2ef51292e7261d38bfd0f19c3d7e8603c34a5224&smart=true&width=1200&height=675&quality=85",
    categoria: "libertadores",
    fecha: "21 oct 2026",
    pagina: "belgrano-se-juega-todo-universitario-libertadores-femenina-hoy.html"
  },
  {
    id: 227,
    titulo: "Golpe para Banini: Colo-Colo quedó afuera de la Libertadores tras perder 2-1 en el último suspiro",
    resumen: "Mariana Zamorano marcó dos veces para Santa Fe, la segunda en el 90+2', y el equipo de Estefanía Banini quedó eliminado en la fase de grupos.",
    imagen: "https://media.dalealbo.cl/wp-content/uploads/sites/14/2026/10/19072128/HUtij4yXMAEGEkl-1-e1792405322126-1200x740.webp",
    categoria: "libertadores",
    fecha: "21 oct 2026",
    pagina: "colo-colo-banini-eliminado-libertadores-femenina.html"
  },
  {
    id: 226,
    titulo: "Ya hay cuatro en cuartos: Corinthians, Palmeiras, Santa Fe y Cruzeiro avanzan en la Libertadores Femenina",
    resumen: "Tres brasileñas y una colombiana aseguraron su lugar entre las ocho mejores. Los cuartos de final se juegan el 24 y 25 de octubre.",
    imagen: "https://lncimg.lance.com.br/cdn-cgi/image/width=1200,quality=75,fit=pad,format=webp/uploads/2026/10/Jogadoras-do-Corinthians-comemoram-o-gol-sobre-o-Colo-Colo-pela-Libertadores-1920x1256.jpg",
    categoria: "libertadores",
    fecha: "21 oct 2026",
    pagina: "corinthians-palmeiras-santa-fe-cruzeiro-cuartos-libertadores-femenina.html"
  },
  {
    id: 225,
    titulo: "Histórico: Argentina ganó por primera vez en un Mundial Sub-17 con doblete de Mercedes Diz",
    resumen: "La Selección Sub-17 venció 2-0 a Nueva Zelanda en Marruecos, sumó sus primeros tres puntos y se juega la clasificación el viernes ante las anfitrionas.",
    imagen: "https://assets1.afa.com.ar/2026/D/SEP26/IMG_1162.JPG.jpeg",
    categoria: "seleccion",
    fecha: "21 oct 2026",
    pagina: "argentina-vencio-nueva-zelanda-mundial-sub-17-femenino.html"
  },
  {
    id: 224,
    titulo: "Las Dragonas rugieron en Chillo Jijón: 4-2 a Universitario y primera alegría en la Libertadores",
    resumen: "La anfitriona se puso 3-1 en 41 minutos, Pierina Núñez descontó dos veces para el equipo peruano y Universitario terminó el primer tiempo con una jugadora menos.",
    imagen: "https://imagenes.primicias.ec/files/og_thumbnail/files/fp/uploads/2026/10/18/6ad562bdf33a8.r_d.752-942-7999.jpeg",
    categoria: "libertadores",
    fecha: "19 oct 2026",
    pagina: "dragonas-idv-vencio-universitario-libertadores-femenina.html"
  },
  {
    id: 223,
    titulo: "Debut soñado para Cruzeiro: ganó 2-1 en su primera Libertadores y dejó a LDU sin puntos",
    resumen: "Gisseli abrió el marcador, Justine Cuadra igualó para Guerreras Albas y Byanca Brasil definió en un contraataque a los 64 minutos.",
    imagen: "https://imagenes.primicias.ec/files/og_thumbnail/files/fp/uploads/2026/10/16/6ad2d65e93f32.r_d.2138-1130-4709.jpeg",
    categoria: "libertadores",
    fecha: "19 oct 2026",
    pagina: "cruzeiro-vencio-ldu-debut-libertadores-femenina.html"
  },
  {
    id: 222,
    titulo: "Locura en Quito: Santa Fe remontó dos veces y le ganó 3-2 a Caracas en el último suspiro",
    resumen: "Las Leonas remontaron dos veces y lo ganaron en el 90+2 con un cabezazo de Andrea Pérez, en un partido postergado por los visados de Caracas.",
    imagen: "https://www.infobae.com/resizer/v2/RIO3XRRHWFEQRJDNEDIMW2FJ5Q.jpg?auth=392305e2444aa1d2da2b16499714edbfab2268acb83285a7519abe7fbf5a05ca&smart=true&width=1200&height=675&quality=85",
    categoria: "libertadores",
    fecha: "19 oct 2026",
    pagina: "santa-fe-remonto-caracas-debut-libertadores-femenina.html"
  },
  {
    id: 221,
    titulo: "Palmeiras no perdonó: Brena Carolina la rompió a los 14' y las brasileñas lideran el Grupo B",
    resumen: "Brena Carolina marcó a los 14 minutos y las brasileñas controlaron el partido, aunque desperdiciaron un penal en el segundo tiempo.",
    imagen: "https://imagenes.teleamazonas.com/files/og_thumbnail/uploads/2026/09/14/6aa84c11d07dd.jpeg",
    categoria: "libertadores",
    fecha: "19 oct 2026",
    pagina: "palmeiras-vencio-universitario-debut-libertadores-femenina.html"
  },
  {
    id: 220,
    titulo: "Corinthians, el máximo ganador de la Libertadores, arrancó con el pie derecho: 2-0 a Colo-Colo",
    resumen: "El campeón vigente arrancó con una victoria en Quito: Vic Albuquerque abrió el marcador a los 4 minutos y Jaqueline, de penal, lo cerró en el segundo tiempo.",
    imagen: "https://lncimg.lance.com.br/cdn-cgi/image/width=1200,quality=75,fit=pad,format=webp/uploads/2026/10/Jogadoras-do-Corinthians-comemoram-o-gol-sobre-o-Colo-Colo-pela-Libertadores-1920x1256.jpg",
    categoria: "libertadores",
    fecha: "19 oct 2026",
    pagina: "corinthians-vencio-colo-colo-debut-libertadores-femenina.html"
  },
  {
    id: 219,
    titulo: "Se suspendió Deportivo Cali vs. Nacional por tormenta eléctrica en la Libertadores Femenina",
    resumen: "El partido del Grupo D se frenó en el minuto 30, con 0-0, por la amenaza de tormenta eléctrica en Quito. Conmebol aún no informó cuándo se retoma.",
    imagen: "https://www.infobae.com/resizer/v2/THBFNYF2GBBRLD73SVADH532GI.jpg?auth=41af2ded7a10d089d67c67c7b2c1841397eff0ff02df022b1d313b6295a277e5&smart=true&width=1200&height=675&quality=85",
    categoria: "libertadores",
    fecha: "19 oct 2026",
    pagina: "suspendido-deportivo-cali-nacional-tormenta-libertadores-femenina.html"
  },
  {
    id: 218,
    titulo: "Belgrano vs. Universitario: hora, TV y qué necesita para clasificar a cuartos",
    resumen: "El miércoles 21 a las 21, las Piratas cierran la fase de grupos de la Libertadores Femenina y salen a buscar la clasificación. Se ve por el YouTube de TyC Sports Play.",
    imagen: "https://www.infobae.com/resizer/v2/Z6RSXBDMYNAMJBGXARK34J6BHM.jfif?auth=14dc99460256b0b49401ae3e53601237ce6155611641bd425f3d1cec4a65dbe6&smart=true&width=1200&height=675&quality=85",
    categoria: "libertadores",
    fecha: "19 oct 2026",
    pagina: "belgrano-universitario-libertadores-femenina-hora-donde-ver.html"
  },
  {
    id: 217,
    titulo: "La Sub 17 enfrenta a Nueva Zelanda: hora y cómo verlo por TV Pública",
    resumen: "Este martes 20 a las 12, la Selección busca sus primeros puntos en el Mundial Sub 17 de Marruecos. Se transmite por TV Pública y DSports.",
    imagen: "https://www.infobae.com/resizer/v2/LH7J7ZY5TFEAXBAEARBCVBBI3M.jpg?auth=df0bf782596d87489a19e1b7f348d0297b0f00db5b026309c726d209fe229b0c&smart=true&width=1200&height=675&quality=85",
    categoria: "seleccion",
    fecha: "19 oct 2026",
    pagina: "sub-17-nueva-zelanda-mundial-femenino-hora-tv-publica.html"
  },
  {
    id: 216,
    titulo: "Belgrano cayó 3-1 ante Palmeiras y se juega su pase a cuartos en la última fecha",
    resumen: "Alaides Paz puso en ventaja a las Piratas, pero Palmeiras lo dio vuelta con dos goles de Zaneratto y uno de Brena. Belgrano suma un punto y cierra ante Universitario.",
    imagen: "https://www.infobae.com/resizer/v2/RDJGNWUT3FFWDFFCJ73PB4HY3A.jfif?auth=38d697d35d059658b51f559d2ef51292e7261d38bfd0f19c3d7e8603c34a5224&smart=true&width=1200&height=675&quality=85",
    categoria: "libertadores",
    fecha: "19 oct 2026",
    pagina: "belgrano-cayo-3-1-palmeiras-libertadores-femenina.html"
  },
  {
    id: 215,
    titulo: "La Sub 17 cayó 2-1 ante Alemania en su debut histórico en el Mundial femenino",
    resumen: "Mercedes Diz hizo el primer gol de Argentina en un Mundial Sub 17 femenino, pero Alemania dio vuelta el partido en Rabat. El martes, ante Nueva Zelanda.",
    imagen: "https://www.infobae.com/resizer/v2/7WKOQ4IBBRCSZKART7NRZC6OHI.jpg?auth=d37ae6573f919777036c59cfa42ab7c9b0d56eeb1585447df7bd4f5b0285806f&smart=true&width=1200&height=675&quality=85",
    categoria: "seleccion",
    fecha: "19 oct 2026",
    pagina: "sub-17-cayo-2-1-alemania-mundial-femenino-marruecos.html"
  },
  {
    id: 214,
    titulo: "Belgrano debutó en la Libertadores Femenina con un 1-1 ante Independiente del Valle",
    resumen: "Alaides Paz hizo el primer gol de la historia del club en el torneo y Karen Páez igualó de penal. El domingo, las Piratas juegan ante Palmeiras.",
    imagen: "https://images-tools.cadena3.com/tools/r/f0c8c018-9f3b-4c79-8b03-4f0e9dcf6824.jpg?width=1200&height=798",
    categoria: "libertadores",
    fecha: "15 oct 2026",
    pagina: "belgrano-empato-1-1-independiente-del-valle-debut-libertadores-femenina.html"
  },
  {
    id: 213,
    titulo: "Heroico empate 2-2 de la Selección femenina ante Brasil: perdía 2-0 y aguantó con diez",
    resumen: "Falfán y Bonsegundo, de penal, igualaron en Recife. Sofía Domínguez fue expulsada y Argentina resistió más de media hora con una jugadora menos.",
    imagen: "https://www.infobae.com/resizer/v2/OKV3TAYKWJD67C5AV227FN7PEU.jpg?auth=e181c3a29a28a7eaac10b6c0a7ce7d44582e486df969c10f362192de08365f32&smart=true&width=1200&height=630&quality=85",
    categoria: "seleccion",
    fecha: "15 oct 2026",
    pagina: "argentina-empato-2-2-brasil-recife-amistoso-femenino.html"
  },
  {
    id: 212,
    titulo: "Mañana arranca la Libertadores Femenina: Belgrano debuta ante Independiente del Valle",
    resumen: "Este jueves 15 de octubre empieza el torneo en Quito, con cuatro partidos en la primera jornada. Las Piratas debutan a las 17, hora argentina, en el Banco Guayaquil.",
    imagen: "https://viapais.com.ar/images/2026/10/13/EncrgJTYgF_1200x675.jpg",
    categoria: "libertadores",
    fecha: "14 oct 2026",
    pagina: "manana-arranca-libertadores-femenina-belgrano-debuta.html"
  },
  {
    id: 211,
    titulo: "Los 16 equipos de la Libertadores Femenina 2026 y las más campeonas de la historia",
    resumen: "Corinthians defiende el título y lidera con seis coronas en 17 ediciones. Repasamos quiénes juegan en Quito y quiénes ya levantaron la copa.",
    imagen: "https://imagenes.teleamazonas.com/files/og_thumbnail/uploads/2026/09/14/6aa84c11d07dd.jpeg",
    categoria: "libertadores",
    fecha: "14 oct 2026",
    pagina: "libertadores-femenina-2026-equipos-participantes-mas-campeonas.html"
  },
  {
    id: 210,
    titulo: "Los dos estadios de la Libertadores Femenina en Quito: dónde se juega y cuánto cuestan las entradas",
    resumen: "El Rodrigo Paz Delgado (41.575 espectadores) y el Banco Guayaquil (unos 12.000) reciben los 32 partidos. Qué se juega en cada uno y dónde debuta Belgrano.",
    imagen: "https://imagenes.primicias.ec/files/og_thumbnail/uploads/2024/05/25/6652ab7096251.jpeg",
    categoria: "libertadores",
    fecha: "14 oct 2026",
    pagina: "libertadores-femenina-2026-estadios-quito-donde-se-juega.html"
  },
  {
    id: 209,
    titulo: "Argentina y Brasil se vuelven a ver las caras hoy en el Arena Pernambuco",
    resumen: "La Selección femenina busca la revancha tras el 3-1 de Porto Alegre. El segundo amistoso arranca a las 20.30 en Recife y se transmite por LPF Play.",
    imagen: "https://images.metroimg.com/2026/10/selecao-brasileira-feminina.jpg",
    categoria: "seleccion",
    fecha: "13 oct 2026",
    pagina: "argentina-brasil-segundo-amistoso-arena-pernambuco-recife.html"
  },
  {
    id: 208,
    titulo: "Las Piratas de Belgrano debutan el jueves en la Libertadores ante Independiente del Valle",
    resumen: "El único representante argentino estrena la Copa Libertadores Femenina el 15 de octubre, a las 17 (hora argentina), en Guayaquil. Después enfrentará a Palmeiras y a Universitario.",
    imagen: "https://viapais.com.ar/images/2026/10/13/EncrgJTYgF_1200x675.jpg",
    categoria: "apertura",
    fecha: "13 oct 2026",
    pagina: "belgrano-debuta-libertadores-femenina-independiente-del-valle.html"
  },
  {
    id: 207,
    titulo: "Belgrano presentó a las jugadoras que viajan a la Copa Libertadores Femenina",
    resumen: "El club dio a conocer la lista de Mariana Sánchez para su primera participación continental. Artime despidió al plantel con una arenga antes de partir hacia Ecuador.",
    imagen: "https://images-tools.cadena3.com/tools/r/3c27eaf4-273f-4321-990c-564c112b729b.jpg?width=1200&height=798",
    categoria: "apertura",
    fecha: "13 oct 2026",
    pagina: "belgrano-presento-lista-copa-libertadores-femenina-ecuador.html"
  },
  {
    id: 206,
    titulo: "La Selección femenina llegó a Recife en avión para preparar la revancha ante Brasil",
    resumen: "Tras el 3-1 de Porto Alegre, el plantel de Portanova entrenó el domingo y el lunes antes del segundo amistoso en el Arena Pernambuco.",
    imagen: "https://elfemenino.com.ar/wp-content/uploads/2026/10/DSC_4517.jpg",
    categoria: "seleccion",
    fecha: "13 oct 2026",
    pagina: "seleccion-femenina-viajo-recife-segundo-amistoso-brasil.html"
  },
  {
    id: 205,
    titulo: "Más de 28 mil personas presenciaron el Argentina-Brasil en el Beira-Rio",
    resumen: "El primer amistoso entre las selecciones femeninas tuvo una gran concurrencia en un estadio que será sede del Mundial 2027.",
    imagen: "https://static.gazetaesportiva.com/uploads/2026/10/Brasil_x_Argentina_Jogo_1_a430ba3825.webp",
    categoria: "seleccion",
    fecha: "13 oct 2026",
    pagina: "mas-de-28-mil-espectadores-argentina-brasil-beira-rio-femenino.html"
  },
  {
    id: 204,
    titulo: "Las 21 convocadas de la Selección Sub 17 para el Mundial de Marruecos",
    resumen: "Christian Meloni confirmó la nómina para la primera Copa del Mundo Sub 17 de Argentina. River aporta seis futbolistas, Boca cuatro y Belgrano dos.",
    imagen: "https://canalshowsport.com.ar/wp-content/uploads/2026/10/seleccion.jpg",
    categoria: "seleccion",
    fecha: "13 oct 2026",
    pagina: "lista-21-convocadas-sub-17-mundial-marruecos.html"
  },
  {
    id: 203,
    titulo: "La Selección Sub 17 viajó a Marruecos para disputar por primera vez un Mundial",
    resumen: "La delegación de Christian Meloni partió el 5 de octubre rumbo a Rabat. Argentina integra el Grupo A y debuta el sábado 17 ante Alemania.",
    imagen: "https://assets1.afa.com.ar/2026/DSC_3153.JPG",
    categoria: "seleccion",
    fecha: "13 oct 2026",
    pagina: "seleccion-sub-17-viajo-marruecos-primer-mundial.html"
  },
  {
    id: 202,
    titulo: "Brasil goleó 3-1 a la Selección femenina en Porto Alegre y Argentina buscará la revancha el martes",
    resumen: "Luany, Geyse y Angelina marcaron en el primer tiempo en el Beira-Rio. Maricel Pereyra descontó y Agustina Vargas fue expulsada. El segundo amistoso es el martes 13 en Recife.",
    imagen: "https://static.gazetaesportiva.com/uploads/2026/10/Brasil_x_Argentina_Jogo_1_a430ba3825.webp",
    categoria: "seleccion",
    fecha: "10 oct 2026",
    pagina: "brasil-vencio-3-1-argentina-amistoso-porto-alegre-femenino.html"
  },
  {
    id: 201,
    titulo: "LPF Play dejará de ser gratuita: el fútbol femenino de Primera pasa al plan pago desde el 16 de octubre",
    resumen: "El Plan Plus costará $15.000 por mes e incluye la Primera División femenina. Seguirán gratis el Federal A, el futsal femenino, los resúmenes y los partidos destacados de las selecciones.",
    imagen: "lpfplay.jpg",
    categoria: "apertura",
    fecha: "8 oct 2026",
    pagina: "lpf-play-sera-paga-15000-futbol-femenino-16-octubre.html"
  },
  {
    id: 200,
    titulo: "Ariadna Palacios será la primera mujer en dirigir un partido de la Primera B Metropolitana",
    resumen: "La árbitra de 29 años dirigirá Ituzaingó vs. Argentino de Quilmes este sábado 10 de octubre en el estadio Carlos Sacaan.",
    imagen: "https://lvdsjcdn.eleco.com.ar/media/2026/10/ariadna_palacios.webp",
    categoria: "apertura",
    fecha: "8 oct 2026",
    pagina: "ariadna-palacios-primera-arbitra-primera-b-metropolitana.html"
  },
  {
    id: 199,
    titulo: "Jugadoras de River fueron alcanzapelotas en la despedida de Messi en el Monumental",
    resumen: "Seis futbolistas de las formativas del club vivieron de cerca la noche del 3-0 de Argentina ante Benín, el último partido de Messi con la Selección.",
    imagen: "riverseleccion.jpg",
    categoria: "apertura",
    fecha: "8 oct 2026",
    pagina: "alcanzapelotas-river-despedida-messi-monumental.html"
  },
  {
    id: 198,
    titulo: "LPF Play transmitirá en vivo los dos amistosos de la Selección femenina ante Brasil",
    resumen: "Argentina juega el sábado 10 (16.30, Beira-Rio) y el martes 13 de octubre (20.30, Arena Pernambuco) en la preparación para el Mundial 2027.",
    imagen: "https://prefeitura.poa.br/sites/default/files/usu_img/noticias/2026/10/05/all%20p005%20out%202026%20Alex%20Rocha_selecao%20Argentina%20feminina%20de%20futebol_-2.jpg.jpeg",
    categoria: "seleccion",
    fecha: "8 oct 2026",
    pagina: "lpf-play-transmite-amistosos-argentina-brasil-femenino.html"
  },
  {
    id: 197,
    titulo: "Boca le ganó 2-0 a San Luis FC en Casa Amarilla y es el único líder del Clausura",
    resumen: "Doblete de Agustina Arias en el segundo tiempo: Boca llegó a 25 puntos y desplazó a San Luis FC (24) de la cima a falta de cuatro fechas.",
    imagen: "https://pxbcdn.eldiariodelarepublica.com/republica/102026/1791065146887.jpg",
    categoria: "apertura",
    fecha: "5 oct 2026",
    pagina: "boca-lider-clausura-vencio-san-luis-casa-amarilla.html"
  },
  {
    id: 196,
    titulo: "Récord de asistencia en el fútbol femenino: 49.405 personas en la final del Brasileirão",
    resumen: "La definición entre São Paulo y Corinthians en el MorumBIS superó la marca de 44.529 espectadores y es la mayor asistencia entre clubes de Sudamérica.",
    imagen: "https://elciudadanoweb.com/wp-content/uploads/2026/10/49.405-hinchas-en-la-final-del-Brasileirao-entre-Sao-Paulo-y-Corinthians.webp",
    categoria: "internacional",
    fecha: "5 oct 2026",
    pagina: "record-asistencia-final-brasileirao-femenino-morumbis.html"
  },
  {
    id: 195,
    titulo: "Maricel Pereyra y Vanina Preininger, campeonas del Brasileirão femenino con São Paulo",
    resumen: "São Paulo igualó 1-1 con Corinthians en el MorumBIS y se consagró campeón con un global de 3-2. Las dos argentinas integraron el plantel campeón.",
    imagen: "https://cdn.saopaulofc.net/2026/10/r5_4408.jpg",
    categoria: "internacional",
    fecha: "5 oct 2026",
    pagina: "sao-paulo-campeon-brasileirao-femenino-pereyra-preininger.html"
  },
  {
    id: 194,
    titulo: "San Lorenzo se quedó con el clásico: venció 3-1 a Huracán en el Clausura femenino",
    resumen: "Goles de Florencia Coronel, Katherine Castillo y Luciana Zacmon en el primer tiempo para que las Santitas lleguen a los 19 puntos.",
    imagen: "https://vamosciclon.com/wp-content/uploads/2026/10/las-santitas-san-lorenzo-gano-clasico-huracan-1536x864.webp",
    categoria: "apertura",
    fecha: "5 oct 2026",
    pagina: "san-lorenzo-clasico-huracan-femenino-fecha-11.html"
  },
  {
    id: 193,
    titulo: "Rosario Central es campeón de la Primera B femenina: venció 5-4 por penales a Platense",
    resumen: "Las Guerreras igualaron la serie en el Gigante de Arroyito y ganaron la definición desde los doce pasos. El equipo de Giugno ya había ascendido a Primera.",
    imagen: "https://www.rosario3.com/__export/1791194158143/sites/rosario3/img/2026/10/05/image_-13-.jpg_2106848869.jpg",
    categoria: "apertura",
    fecha: "5 oct 2026",
    pagina: "central-campeon-primera-b-femenino-platense-penales.html"
  },
  {
    id: 192,
    titulo: "Argentina confirmó sus convocadas para los amistosos ante Brasil",
    resumen: "Germán Portanova citó a 22 futbolistas, con dos jugadoras de Talleres, para la doble fecha FIFA del 10 y 13 de octubre en Brasil, de cara al Mundial 2027.",
    imagen: "https://canalshowsport.com.ar/wp-content/uploads/2026/10/FOTO-PRINCIPAL-WEB-1.png",
    categoria: "seleccion",
    fecha: "1 oct 2026",
    pagina: "convocatoria-argentina-amistosos-brasil-octubre.html"
  },
  {
    id: 191,
    titulo: "Lula sancionó una ley que impulsa la profesionalización del fútbol femenino en Brasil",
    resumen: "El presidente brasileño firmó la norma a menos de un año del Mundial 2027. Busca reducir las futbolistas no profesionales y obliga a los clubes a tener equipo femenino.",
    imagen: "https://efeminista.com/wp-content/uploads/2026/09/ley-brasil-profesionalizacion-futbol-femenino.jpg",
    categoria: "internacional",
    fecha: "1 oct 2026",
    pagina: "lula-ley-futbol-femenino-brasil.html"
  },
  {
    id: 190,
    titulo: "Boca se quedó con el superclásico femenino y venció 2-1 a River",
    resumen: "Goles de Julieta Lema, Mercedes Diz y un tanto agónico de Andrea Ojeda en tiempo de descuento, por la sexta fecha reprogramada del Clausura.",
    imagen: "superclasico.jpg",
    categoria: "apertura",
    fecha: "1 oct 2026",
    pagina: "boca-gano-superclasico-femenino.html"
  },
  {
    id: 189,
    titulo: "El gol agónico de Andrea Ojeda que decidió el superclásico",
    resumen: "La goleadora histórica de Boca, de 41 años, entró desde el banco y marcó a los 47 minutos del segundo tiempo el 2-1 final ante River.",
    imagen: "andrea-ojeda-festejo.png",
    categoria: "apertura",
    fecha: "1 oct 2026",
    pagina: "andrea-ojeda-gol-agonico-superclasico.html"
  },
  {
    id: 188,
    titulo: "San Luis FC le ganó a Lanús y sigue puntero del Clausura",
    resumen: "Venció 1-0 con gol de Victoria Vázquez y se mantiene primero, con tres puntos de ventaja, a cinco fechas del final.",
    imagen: "https://pxbcdn.eldiariodelarepublica.com/republica/092026/1790593449677.jpg",
    categoria: "apertura",
    fecha: "28 sep 2026",
    pagina: "san-luis-puntero-le-gano-a-lanus.html"
  },
  {
    id: 187,
    titulo: "El superclásico femenino se juega este miércoles",
    resumen: "River Plate y Boca Juniors disputan el superclásico reprogramado de la fecha 6 este miércoles a las 15 horas en River Camp.",
    imagen: "https://img.vavel.com/b/whatsapp-image-2026-05-21-at-8-37-41-pm-1779407262390.jpg",
    categoria: "apertura",
    fecha: "28 sep 2026",
    pagina: "superclasico-river-boca-reprogramado.html"
  },
  {
    id: 186,
    titulo: "Linda Caicedo sorprendió a Shakira en su show de Madrid",
    resumen: "La delantera del Real Madrid acompañó a la cantante en la 'Caminata de la Loba' y le regaló una camiseta de la Selección Colombia.",
    imagen: "https://www.publimetro.co/resizer/v2/4HG22NQNYNGN5KMGW43MSKEWBE.jpg?smart=true&auth=f43d8f74a77f3f884c92aabfe7bfb15de8672349d5f7d0b201f91630b7c5a39d&width=1920&height=1080",
    categoria: "internacional",
    fecha: "28 sep 2026",
    pagina: "linda-caicedo-shakira-madrid.html"
  },
  {
    id: 185,
    titulo: "España es campeón del Mundial Sub-20 tras vencer a Corea del Norte",
    resumen: "La Roja empató 0-0 tras 120 minutos y se impuso 4-3 en los penales, con dos atajadas de Laia López. Es su segundo título en la categoría.",
    imagen: "https://theobjective.com/wp-content/uploads/2026/09/copia-de-copia-de-copia-de-copia-de-imagen-redes-7-10.jpg",
    categoria: "internacional",
    fecha: "28 sep 2026",
    pagina: "espana-campeona-mundial-sub20-corea-del-norte.html"
  },
  {
    id: 184,
    titulo: "Ya salió la programación de la Fecha 10 del Torneo Clausura",
    resumen: "La Liga Profesional confirmó los ocho partidos de la décima fecha, entre el viernes 25 y el lunes 28 de septiembre. Huracán, con Speranza al mando, recibe a Talleres.",
    imagen: "Programacion_feed (3).png",
    categoria: "apertura",
    fecha: "23 sep 2026",
    pagina: "fixture-fecha-10-clausura-femenino.html"
  },
  {
    id: 183,
    titulo: "Juan Alonso dejó de ser el DT de Huracán femenino",
    resumen: "El club comunicó que, de común acuerdo, finalizó el vínculo con Alonso y su cuerpo técnico tras la derrota ante Ferro. Guido Speranza asumirá como entrenador interino junto a Lucas Miracca.",
    imagen: "https://pbs.twimg.com/media/HSxGl2QWUAAMyQt.jpg",
    categoria: "apertura",
    fecha: "21 sep 2026",
    pagina: "huracan-juan-alonso-dejo-de-ser-dt.html"
  },
  {
    id: 182,
    titulo: "Fuerte comunicado del plantel femenino de San Lorenzo por deudas e irregularidades",
    resumen: "Las jugadoras de Primera División denunciaron premios adeudados, más de un año sin cobertura médica y que viajaron a Banfield en autos particulares por falta de micro.",
    imagen: "https://mundoazulgrana.com.ar/wp-content/uploads/2026/09/Santitas.jpg",
    categoria: "apertura",
    fecha: "21 sep 2026",
    pagina: "san-lorenzo-comunicado-plantel-femenino-deudas.html"
  },
  {
    id: 181,
    titulo: "Lali Esquivel se va de Gimnasia: la capitana se declaró libre por falta de pago",
    resumen: "La histórica capitana del Lobo, que había renovado contrato a comienzos de año, intimó a la dirigencia por salarios adeudados. Sofía Olivera, la arquera, seguiría sus pasos.",
    imagen: "https://www.infocielo.com/wp-content/uploads/2026/01/LAli-Esquivel-1-1068x712.jpg",
    categoria: "apertura",
    fecha: "21 sep 2026",
    pagina: "lali-esquivel-se-va-libre-gimnasia.html"
  },
  {
    id: 180,
    titulo: "Annika Paz es nueva jugadora del Sassuolo",
    resumen: "La delantera argentina, figura del Mundial Sub-20, llega a préstamo desde el Inter hasta 2027 y renovó su contrato con el club italiano hasta el 30 de junio de 2029.",
    imagen: "https://pbs.twimg.com/media/HS02HEbWkAAZ7a5.jpg",
    categoria: "internacional",
    fecha: "21 sep 2026",
    pagina: "annika-paz-nueva-jugadora-sassuolo.html"
  },
  {
    id: 179,
    titulo: "Argentinos Juniors descendió por primera vez a la Primera C femenina",
    resumen: "Las Bichas empataron 1-1 con San Miguel bajo el diluvio en Los Polvorines y la victoria de Luján en Gerli terminó de condenarlas. Por primera vez en su historia, el club jugará en la tercera división.",
    imagen: "https://tribunero.com/wp-content/uploads/2026/09/Descendio-Argentinos.webp",
    categoria: "apertura",
    fecha: "21 sep 2026",
    pagina: "argentinos-juniors-descendio-primera-c-femenina.html"
  },
  {
    id: 178,
    titulo: "La Copa de Campeones Femenina de la FIFA 2027 se jugará en el estadio del Inter Miami",
    resumen: "Las semifinales, el partido por el tercer puesto y la final del 31 de enero se disputarán en el Nu Stadium de Miami. Club América Femenil y FC Barcelona Femení ya están clasificados.",
    imagen: "https://assets1.afa.com.ar/2026/D/AGO26/image.png",
    categoria: "internacional",
    fecha: "21 sep 2026",
    pagina: "copa-campeones-femenina-fifa-2027-inter-miami.html"
  },
  {
    id: 177,
    titulo: "Gimnasia ganó su primer partido del Clausura ante Newell's",
    resumen: "El Lobo se impuso 1-0 como visitante en el Predio Griffa de Rosario, con gol de Lali Esquivel en el complemento, por la fecha 9 del Torneo Clausura.",
    imagen: "https://www.gimnasia.org.ar/wp-content/uploads/2026/09/gimnasia-esgrima-fem-port_150926-2.jpg",
    categoria: "apertura",
    fecha: "21 sep 2026",
    pagina: "gimnasia-primera-victoria-clausura-newells.html"
  },
  {
    id: 176,
    titulo: "San Luis FC se aferró a la punta del Clausura tras vencer a SAT",
    resumen: "Con goles de Victoria Vásquez y María Miranda, las puntanas ganaron 2-0 en Villa Deportiva y llegaron a 21 puntos como único líder, a seis fechas del final.",
    imagen: "https://pxbcdn.eldiariodelarepublica.com/republica/092026/1789851941028.jpeg",
    categoria: "apertura",
    fecha: "21 sep 2026",
    pagina: "san-luis-fc-puntero-clausura-vencio-sat.html"
  },
  {
    id: 175,
    titulo: "Talleres goleó a Belgrano en su estreno como local en La Boutique",
    resumen: "Las Matadoras vencieron 3-0 al Pirata, con goles de Fonseca, Rodríguez y Primo, y se quedaron con el primer clásico cordobés femenino disputado en La Boutique.",
    imagen: "https://www.clubtalleres.com.ar/wp-content/uploads/2026/09/Festejo-vs-Belgrano-Clausura-2026.jpg",
    categoria: "apertura",
    fecha: "21 sep 2026",
    pagina: "talleres-goleo-belgrano-la-boutique-resultado.html"
  },
  {
    id: 174,
    titulo: "La Selección femenina jugará dos amistosos ante Brasil en octubre",
    resumen: "La CBF confirmó los partidos para el 10 de octubre en el Beira-Rio de Porto Alegre y el 13 en la Arena Pernambuco de Recife, dos sedes del Mundial 2027. El DT brasileño Arthur Elias destacó la evolución del equipo argentino.",
    imagen: "brasilargentina.jpg",
    categoria: "seleccion",
    fecha: "17 sep 2026",
    pagina: "seleccion-femenina-amistosos-brasil-octubre-2026.html"
  },
  {
    id: 173,
    titulo: "Talleres, el único equipo que abre su estadio principal este fin de semana",
    resumen: "De los ocho partidos de la fecha 9 del Clausura femenino, Talleres-Belgrano es el único que se juega en el estadio principal de un club: este sábado, La Boutique será por primera vez sede del clásico cordobés.",
    imagen: "laboutique.jfif",
    categoria: "apertura",
    fecha: "17 sep 2026",
    pagina: "talleres-abre-boutique-clasico-cordobes-belgrano.html"
  },
  {
    id: 172,
    titulo: "Histórico: Brasil eliminó a Estados Unidos por penales en el Mundial Sub 20",
    resumen: "Brasil empató 1-1 con Estados Unidos en los octavos de final del Mundial Sub 20 femenino de Polonia y se impuso 5-4 en los penales, en uno de los resultados más resonantes de la instancia.",
    imagen: "https://www.semana.com/resizer/v2/AKF6LSBAEVBVLLWPH2G4FWNCFM.jpg?auth=ccddf871bafdef3080270eaace1f96b7de75256b2d535b19e1b647fd56eb1a19&width=1600&height=1200",
    categoria: "internacional",
    fecha: "16 sep 2026",
    pagina: "brasil-elimino-estados-unidos-penales-mundial-sub20-2026.html"
  },
  {
    id: 171,
    titulo: "La Sub 20 cayó 1-0 ante Corea del Sur y se despidió del Mundial",
    resumen: "La Selección Sub 20 perdió en los octavos de final del Mundial de Polonia ante Corea del Sur, con un solo gol de Beom Yeju. El equipo de Christian Meloni dominó gran parte del complemento pero no logró el empate.",
    imagen: "https://www.infobae.com/resizer/v2/F25647SQZNF7PLOIC7HIX3LNSI.jpg?auth=9557c8e128220dd7b270ddc5bf33d28fc4544acf05e06b6dc134b2dfe5db0a9a&smart=true&width=1200&height=630&quality=85",
    categoria: "seleccion",
    fecha: "16 sep 2026",
    pagina: "seleccion-sub20-corea-del-sur-octavos-mundial-2026.html"
  },
  {
    id: 170,
    titulo: "La Selección femenina reabrirá el Estadio Único de La Plata ante Alemania",
    resumen: "Chiqui Tapia recorrió las obras del Estadio Único Diego Armando Maradona y confirmó que la reinauguración será a fines de noviembre, con un amistoso entre la Selección Argentina femenina y Alemania, antes de la final del Torneo Clausura.",
    imagen: "estadio-unico-la-plata-interior.jpg.jpg",
    categoria: "seleccion",
    fecha: "16 sep 2026",
    pagina: "seleccion-femenina-estadio-unico-la-plata-alemania.html"
  },
  {
    id: 169,
    titulo: "Se sortearon los grupos de la Copa Libertadores Femenina 2026",
    resumen: "Corinthians, vigente campeón, quedó en el Grupo A junto a Colo Colo y Caracas. Belgrano, único argentino, integrará el Grupo B con Palmeiras, Independiente del Valle y Universitario. El torneo se juega en Quito del 15 al 31 de octubre.",
    imagen: "https://cdn.conmebol.com/wp-content/uploads/2025/10/000_79AB34T-1-scaled.jpg",
    categoria: "internacional",
    fecha: "14 sep 2026",
    pagina: "sorteo-grupos-copa-libertadores-femenina-2026.html"
  },
  {
    id: 168,
    titulo: "La Sub 20 sigue su preparación en Polonia de cara a Corea del Sur",
    resumen: "Tras clasificar a octavos por segunda vez consecutiva, el equipo de Christian Meloni entrenó pensando en el cruce ante República de Corea, que se juega este miércoles a las 10 por TV Pública y DSports.",
    imagen: "https://assets1.afa.com.ar/2026/DSC_2852.JPG",
    categoria: "seleccion",
    fecha: "14 sep 2026",
    pagina: "seleccion-sub20-entrenamiento-polonia-corea-del-sur.html"
  },
  {
    id: 167,
    titulo: "Belgrano ya conoce a sus rivales en la Copa Libertadores Femenina",
    resumen: "El sorteo ubicó al equipo cordobés en el Grupo B junto a Palmeiras, Independiente del Valle y Universitario. El torneo se disputará en Quito entre el 15 y el 31 de octubre.",
    imagen: "https://www.infobae.com/resizer/v2/ST7WUJHNJVCEDGY7ARYFIVGL2Y.jpg?auth=c189069d70deb2d88da9e3523d3c066caabb30159602451abb1e196317359191&smart=true&width=1200&height=800&quality=85",
    categoria: "apertura",
    fecha: "14 sep 2026",
    pagina: "belgrano-rivales-copa-libertadores-femenina-2026.html"
  },
  {
    id: 166,
    titulo: "Se conoció la programación de la fecha 9 del Clausura: hay clásico cordobés",
    resumen: "La AFA confirmó los ocho partidos de la novena fecha. El plato fuerte es Talleres-Belgrano, el sábado en La Boutique de Barrio Jardín.",
    imagen: "https://canalshowsport.com.ar/wp-content/uploads/2026/09/y7j.png",
    categoria: "apertura",
    fecha: "14 sep 2026",
    pagina: "fixture-fecha-9-clausura-femenino.html"
  },
  {
    id: 165,
    titulo: "Arrancó la CONMEBOL Evolución: la Sub 15 empató ante Bolivia",
    resumen: "La Selección Sub 15 femenina igualó 1-1 con Bolivia en la tercera fecha de la Liga Evolución, que se disputa en el CARFEM de Ypané, Paraguay.",
    imagen: "https://assets1.afa.com.ar/2026/sub15fem.jpg",
    categoria: "seleccion",
    fecha: "13 sep 2026",
    pagina: "seleccion-sub15-empato-bolivia-liga-evolucion.html"
  },
  {
    id: 164,
    titulo: "La AFA ratificó el triunfo de Belgrano sobre Lanús tras la polémica por el sexto cambio",
    resumen: "El Tribunal de Disciplina descartó la quita de puntos que pedía Lanús por \"alineación indebida\" y confirmó el 3-1 a favor de Belgrano. El club cordobés deberá pagar una multa y un ayudante de campo presentó su renuncia.",
    imagen: "https://canalshowsport.com.ar/wp-content/uploads/2026/09/FOTO-PRINCIPAL-WEB-33.jpg",
    categoria: "apertura",
    fecha: "13 sep 2026",
    pagina: "afa-ratifico-triunfo-belgrano-lanus-polemica-cambios.html"
  },
  {
    id: 163,
    titulo: "Ya tiene rival: la Selección Sub 20 juega los octavos ante Corea del Sur el miércoles",
    resumen: "Argentina enfrentará a Corea del Sur el miércoles 16 de septiembre a las 10 (hora argentina) en el Arena Sosnowiec, por los octavos de final del Mundial Sub 20 femenino.",
    imagen: "https://www.infobae.com/resizer/v2/4GBRSJDNNBAD3K3D5QB4ZDYGWM.jpg?auth=722df26e268e08fc55254f0b5fac113f3895a648fd2d3425732660bf014b0efd&smart=true&width=1200&height=630&quality=85",
    categoria: "seleccion",
    fecha: "12 sep 2026",
    pagina: "seleccion-vs-corea-del-sur-octavos-mundial-sub20.html"
  },
  {
    id: 162,
    titulo: "La Selección Sub 20 remontó ante México y clasificó a octavos del Mundial de Polonia",
    resumen: "Argentina ganó 3-2 en el cierre del Grupo A con un gol sobre la hora de María Delgado, tras ir abajo en el marcador ante las mexicanas. Es la segunda vez que la Albiceleste llega a octavos en un Mundial Sub 20.",
    imagen: "https://www.infobae.com/resizer/v2/PM52DOBWHNCABATF4SCNPMYRUE.jfif?auth=a2f864054f7f7fdce418e2b98429cb18b46418d800f39caeb5272ea86858280e&smart=true&width=1200&height=675&quality=85",
    categoria: "seleccion",
    fecha: "11 sep 2026",
    pagina: "seleccion-vencio-mexico-octavos-mundial-sub20.html"
  },
  {
    id: 161,
    titulo: "Se conoció el fixture de la fecha 8 del Torneo Clausura femenino",
    resumen: "San Luis FC, puntero tras la fecha 7, visita a Unión de Santa Fe. Belgrano, flamante clasificado a la Copa Libertadores Femenina, recibe a Ferro. Repasá los siete partidos de la fecha.",
    imagen: "https://www.ladiez.com.ar/wp-content/uploads/2026/07/Union-Fem-AFA.jpeg",
    categoria: "apertura",
    fecha: "10 sep 2026",
    pagina: "fixture-fecha-8-clausura-femenino.html"
  },
  {
    id: 160,
    titulo: "Belgrano, el único representante argentino en la Copa Libertadores Femenina 2026",
    resumen: "El Celeste se ganó el lugar al quedarse con el Trofeo de Campeonas 2025 ante Newell's y es el primer equipo del interior en jugar la Libertadores. Por el bolillero, no se cruzará con Colo Colo ni con Olimpia.",
    imagen: "https://canalshowsport.com.ar/wp-content/uploads/2026/09/FOTO-PRINCIPAL-WEB-24.png",
    categoria: "apertura",
    fecha: "10 sep 2026",
    pagina: "belgrano-clasificado-copa-libertadores-femenina.html"
  },
  {
    id: 159,
    titulo: "La Selección Sub 20 se juega el pase a octavos ante México en el cierre del Grupo A",
    resumen: "Este viernes a las 13 (hora argentina), Argentina cierra la fase de grupos del Mundial de Polonia. Con la diferencia de gol que dejó la goleada a Benín, le alcanza con un empate para clasificar.",
    imagen: "https://www.infobae.com/resizer/v2/OOXU2GUHVNHWBAUH7FHRYKWGC4.JPG?auth=e93504f3c90960b957727d3c4f7015af2c0141323e7454e15baf5930f152c369&smart=true&width=1200&height=807&quality=85",
    categoria: "seleccion",
    fecha: "10 sep 2026",
    pagina: "seleccion-vs-mexico-mundial-sub20.html"
  },
  {
    id: 158,
    titulo: "Colo Colo Femenino cerró con campaña perfecta su gira por Argentina: le ganó a San Lorenzo y a Lanús",
    resumen: "Las chilenas vencieron 3-1 a las Santitas en el Nuevo Gasómetro y 2-0 a las Granates. Ya conocen su bolillero para la Copa Libertadores Femenina: comparte pozo con Belgrano, así que no se cruzarán en la fase de grupos.",
    imagen: "https://media.dalealbo.cl/wp-content/uploads/sites/14/2026/09/09193748/colo-colo-femenino-lanus-amistoso-e1788993481841-1200x740.webp",
    categoria: "internacional",
    fecha: "10 sep 2026",
    pagina: "colo-colo-gano-amistosos-lanus-san-lorenzo.html"
  },
  {
    id: 157,
    titulo: "La Selección Sub 20 goleó 8-0 a Benín y quedó a un paso de los octavos de final",
    resumen: "Con cuatro goles de Annika Paz y un doblete de Mercedes Diz, el equipo de Christian Meloni firmó la goleada más contundente de su historia en un Mundial de la categoría. Ahora depende de sí mismo ante México.",
    imagen: "https://www.lanacion.com.ar/resizer/v2/julia-vinhas-argentina-futbol-femenino-deportes-ME4P4M46KVBZPIAWY5NBSQAONA.JPG?auth=d63ee0d1f1d5437050f9ecbf46f0938e95cdbbacabbeb6e90f095f8f43da3752&width=1200&height=800&quality=70&smart=true",
    categoria: "seleccion",
    fecha: "8 sep 2026",
    pagina: "seleccion-goleo-8-0-benin-mundial-sub20.html"
  },
  {
    id: 156,
    titulo: "Quién es Annika Paz, la figura de 17 años que hizo 4 goles y fue elegida mejor jugadora ante Benín",
    resumen: "La delantera surgida en las inferiores de River Plate y hoy en el Inter de Milán encabezó la goleada 8-0 sobre Benín con un póker de goles y fue distinguida como la mejor jugadora del partido.",
    imagen: "https://www.infobae.com/resizer/v2/SGWEWN4JF5BSJFD3X4ZXLZFD6M.jpg?auth=31d7a4d62ebda90f3cf20299f78d833b12861efa3fbbd2f8b335941de8126f25&smart=true&width=1200&height=630&quality=85",
    categoria: "seleccion",
    fecha: "8 sep 2026",
    pagina: "annika-paz-mejor-jugadora-mundial-sub20.html"
  },
  {
    id: 155,
    titulo: "Platense y Rosario Central ascendieron a la Primera División femenina",
    resumen: "Platense lo cerró con un triunfo ante Camioneros y lidera la Zona A con 43 puntos. Central subió pese a caer ante All Boys, gracias al empate entre Estrella del Sur y Defensa y Justicia.",
    imagen: "https://www.infobae.com/resizer/v2/FAE7ADZJVVEMTBGGQBSSWEQ42A.jpg?auth=db1e0e6d5a4b016ea39c3c6f597a1b08a5ec5175d15ca3c8d177e82a5e0e1ddb&smart=true&width=1200&height=630&quality=85",
    categoria: "apertura",
    fecha: "8 sep 2026",
    pagina: "platense-central-ascenso-confirmado.html"
  },
  {
    id: 154,
    titulo: "Colo Colo Femenino debuta su gira en Argentina ante San Lorenzo en el Nuevo Gasómetro",
    resumen: "Las chilenas juegan hoy en Boedo el primero de los dos amistosos de preparación que confirmó Tatiele Silveira, antes de enfrentar a Lanús, pensando en los playoffs y la Copa Libertadores Femenina.",
    imagen: "https://media.dalealbo.cl/wp-content/uploads/sites/14/2026/08/29144724/HQ6G9WbXYAAP-iP-1200x740.webp",
    categoria: "internacional",
    fecha: "8 sep 2026",
    pagina: "colo-colo-san-lorenzo-amistoso-gasometro.html"
  },
  {
    id: 153,
    titulo: "San Luis FC es el nuevo puntero del Clausura tras la fecha 7",
    resumen: "Las 'Puntanas' vencieron 3-1 a Independiente y llegaron a los 15 puntos para meterse solas en la cima, escoltadas de cerca por San Lorenzo, Banfield y SAT, que llegan igualadas a 14.",
    imagen: "https://elfemenino.com.ar/wp-content/uploads/2022/04/SLFC.png",
    categoria: "apertura",
    fecha: "7 sep 2026",
    pagina: "san-luis-fc-puntero-clausura-fecha7.html"
  },
  {
    id: 152,
    titulo: "La Selección cayó 3-0 ante Polonia en el debut del Mundial Sub 20",
    resumen: "El equipo de Christian Meloni no pudo ante la anfitriona en el partido inaugural, disputado en el Arena Katowice. La Albiceleste deberá recuperarse ante Benín y México.",
    imagen: "https://www.infobae.com/resizer/v2/AN5SLHSZQFA73IEIJ5AKR5UXZ4.jpg?auth=e00bac4cded6d0658d382d3618d6124e923b7e41bc70fc80f0035994a0faea33&smart=true&width=1200&height=675&quality=85",
    categoria: "seleccion",
    fecha: "7 sep 2026",
    pagina: "seleccion-cayo-3-0-polonia-mundial-sub20.html"
  },
  {
    id: 151,
    titulo: "Colo Colo Femenino viaja a Buenos Aires para jugar amistosos ante Lanús y San Lorenzo",
    resumen: "Las chilenas, líderes invictas de su torneo local, se preparan para los playoffs y la Copa Libertadores Femenina con dos pruebas internacionales en Argentina.",
    imagen: "https://media.dalealbo.cl/wp-content/uploads/sites/14/2026/08/29151556/HQ6C9LAXUAAmdyI-e1788030988511-1200x740.webp",
    categoria: "internacional",
    fecha: "7 sep 2026",
    pagina: "colo-colo-viaja-buenos-aires-amistosos.html"
  },
  {
    id: 150,
    titulo: "Primera B: Platense y Rosario Central, a un paso del ascenso",
    resumen: "Tras la fecha 15, Platense sigue puntero en la Zona A y está a dos puntos de subir. En la Zona B, Rosario Central llegó a 41 puntos y puede ascender este fin de semana con solo sumar un punto.",
    imagen: "https://rosariocentral.com/wp-content/uploads/2026/08/IMG_6464.jpg-1024x683.jpeg",
    categoria: "apertura",
    fecha: "4 sep 2026",
    pagina: "primera-b-platense-central-ascenso.html"
  },
  {
    id: 149,
    titulo: "Mercedes Diz y Dolores Delgado, las hijas de futbolistas que ilusionan en el Mundial Sub 20",
    resumen: "La delantera de River y la de Real Madrid, ambas de 17 años, son hijas de exfutbolistas profesionales y se consolidaron como dos de las figuras de la Selección Sub 20 en Polonia.",
    imagen: "https://www.infobae.com/resizer/v2/RCLMCM62LJBHJALFISDQ35KPWQ.jpg?auth=b59fcb3f6e78f6e6bc2bef17e7dbe52777cf268a18a0f654f3bcec4ee787e9b3&smart=true&width=1200&height=630&quality=85",
    categoria: "seleccion",
    fecha: "4 sep 2026",
    pagina: "mercedes-diz-dolores-delgado-hijas-futbolistas.html"
  },
  {
    id: 148,
    titulo: "Gimnasia y Newell's, las únicas sin sumar en seis fechas del Clausura",
    resumen: "Ambos equipos perdieron sus seis partidos y comparten el último lugar de la tabla con cero puntos. Este viernes buscan su primer punto ante San Lorenzo y Racing.",
    imagen: "https://elfemenino.com.ar/wp-content/uploads/2022/02/PORTADAS_MICROSITIO_GIMNASIALP_PAGINAWEB_EF.jpg",
    categoria: "apertura",
    fecha: "4 sep 2026",
    pagina: "gimnasia-newells-sin-sumar-puntos-clausura.html"
  },
  {
    id: 147,
    titulo: "Así es el fixture completo de la Selección Argentina Sub 20 en el Mundial de Polonia",
    resumen: "La Albiceleste debuta este sábado ante Polonia y luego enfrenta a Benín y México en la fase de grupos. Con la clasificación a octavos de 2024 como antecedente, así es el camino completo del equipo de Christian Meloni.",
    imagen: "https://www.infobae.com/resizer/v2/LDBXSA4UFFC7XCF737K3V36KM4.jpg?auth=db3fda33c5b95b5990d2c0b3522acaf10a81afdeec2dddde7234e17f2bd967eb&smart=true&width=1200&height=675&quality=90",
    categoria: "seleccion",
    fecha: "4 sep 2026",
    pagina: "sub20-fixture-mundial-argentina.html"
  },
  {
    id: 146,
    titulo: "El fútbol femenino bate récord: los clubes gastaron 29 millones de dólares en fichajes en 2026",
    resumen: "Según la FIFA se registraron 1.406 traspasos internacionales en el fútbol profesional femenino, un 19,2% más que el récord anterior. Fichajes como los de Alexia Putellas y Kadidiatou Diani impulsaron la cifra.",
    imagen: "https://editorial.aristeguinoticias.com/wp-content/uploads/2026/09/Futbol-femneil-fifa-030926-720x450.jpg",
    categoria: "internacional",
    fecha: "4 sep 2026",
    pagina: "futbol-femenino-record-fichajes-2026.html"
  },
  {
    id: 145,
    titulo: "Alexia Putellas lanza Eleven TV para transmitir la Women's Super League gratis en España",
    resumen: "El nuevo canal de YouTube de la capitana catalana ofrecerá un partido de la WSL por jornada, en alianza con Mundo Maldini. El estreno fue este viernes con el debut de Putellas ante el Manchester United.",
    imagen: "https://lasfutbolistas.com/wp-content/uploads/2026/08/Eleven-TV-by-Alexia-1024x567.jpg",
    categoria: "internacional",
    fecha: "4 sep 2026",
    pagina: "alexia-putellas-eleven-tv-wsl.html"
  },
  {
    id: 144,
    titulo: "La TV Pública transmitirá todos los partidos de la Selección en el Mundial Sub-20",
    resumen: "La cobertura arranca este sábado 5 de septiembre con el debut de Argentina frente a Polonia desde las 10:00. Los partidos también se podrán ver por DirecTV.",
    imagen: "IMG_1532.jpg",
    categoria: "seleccion",
    fecha: "4 sep 2026",
    pagina: "sub20-tv-publica-transmision.html"
  },
  {
    id: 143,
    titulo: "Agustina Maldonado, la capitana de 17 años de la Sub 20 en el Mundial de Polonia",
    resumen: "La defensora de River Plate, formada en All Boys de Santa Rosa, llevará la cinta de la Selección Argentina Sub-20 en la Copa Mundial Femenina de Polonia 2026.",
    imagen: "46234394-995E-44E4-A058-3EEE3B33ACB2.jpg",
    categoria: "seleccion",
    fecha: "4 sep 2026",
    pagina: "sub20-agustina-maldonado-capitana.html"
  },
  {
    id: 142,
    titulo: "La Sub 20 ya entrena en Katowice a días del debut ante Polonia",
    resumen: "El plantel argentino llegó a suelo europeo y realizó su primer entrenamiento, con trabajos tácticos y preparación específica para las arqueras, a días del debut en la Copa Mundial Femenina Sub 20.",
    imagen: "F8CEC829-CA19-477C-986C-7E07E65BB847.jpg",
    categoria: "seleccion",
    fecha: "4 sep 2026",
    pagina: "sub20-katowice-entrenamiento.html"
  },
  {
    id: 141,
    titulo: "La RFEF ultima un acuerdo para que las jugadoras de la selección puedan congelar óvulos",
    resumen: "La federación firmará en las próximas semanas un convenio con una clínica de fertilidad para facilitar que las futbolistas encajen la maternidad con su carrera. Alexia Putellas trasladó la inquietud como una de las capitanas.",
    imagen: "https://theobjective.com/wp-content/uploads/2026/08/alexia-putellas-seleccion.jpg",
    categoria: "internacional",
    fecha: "1 sep 2026",
    pagina: "rfef-congelacion-ovulos-jugadoras.html"
  },
  {
    id: 140,
    titulo: "Quito, confirmada como sede de la Copa Libertadores Femenina 2026",
    resumen: "La CONMEBOL ratificó a la capital ecuatoriana como escenario del torneo, que se juega del 15 al 31 de octubre. Belgrano, campeón del Trofeo de Campeonas 2025, será el único representante argentino.",
    imagen: "https://imagenes.primicias.ec/files/og_thumbnail/files/fp/uploads/2025/10/06/68e426452d949.r_d.1324-1603-0.jpeg",
    categoria: "internacional",
    fecha: "1 sep 2026",
    pagina: "libertadores-femenina-2026-sede-quito.html"
  },
  {
    id: 139,
    titulo: "Arrancó la Liga F: el Barcelona goleó 5-0 y es el primer líder",
    resumen: "El vigente campeón goleó al Costa Adeje Tenerife en el Johan Cruyff en la Jornada 1. El Real Madrid ganó el derbi madrileño 3-2 y el recién ascendido Logroño United dio la sorpresa al vencer a la Real Sociedad.",
    imagen: "https://ligaf.es/media/images/img_news/3996.jpg",
    categoria: "internacional",
    fecha: "31 ago 2026",
    pagina: "liga-f-arranco-jornada-1-2026-27.html"
  },
  {
    id: 138,
    titulo: "Independiente, puntero del histórico Sub-12 tras la fecha 3",
    resumen: "El primer torneo oficial de AFA para nacidas entre 2014 y 2016 tuvo su tercera fecha. Independiente le ganó a UAI Urquiza y quedó puntero con 9 puntos, escoltado por Platense y Banfield.",
    imagen: "https://elfemenino.com.ar/wp-content/uploads/2026/08/Screenshot_20260826_213611_Instagram-400x250.jpg",
    categoria: "apertura",
    fecha: "28 ago 2026",
    pagina: "independiente-puntero-sub12-fecha3.html"
  },
  {
    id: 137,
    titulo: "Rosario Central, a un paso del ascenso a la Primera A",
    resumen: "Goleó 4-0 a Defensores de Belgrano con gol de la estadounidense Zoey Kuhn y lidera la Zona B de la Primera B con nueve puntos de ventaja. Podría sellar el ascenso ante All Boys en la próxima fecha.",
    imagen: "https://www.infobae.com/resizer/v2/L7MTQNI6FFGSFOWJQMDNQ5TUUI.jpg?auth=6bf5e3509b689b6136fa4ceb9b76c6adb0a5042e539d5bd31a28405a7a58dca2&smart=true&width=1200&height=800&quality=95",
    categoria: "apertura",
    fecha: "31 ago 2026",
    pagina: "rosario-central-al-borde-ascenso-primera-b.html"
  },
  {
    id: 136,
    titulo: "Banfield venció a Ferro y es el nuevo puntero tras completarse la Fecha 6 del Clausura",
    resumen: "Se jugaron siete de los ocho partidos de la fecha. El Superclásico entre River y Boca sigue postergado.",
    imagen: "river-boca-superclasico.png",
    categoria: "apertura",
    fecha: "1 sep 2026",
    pagina: "fixture-fecha-6-clausura.html"
  },
  {
    id: 135,
    titulo: "El Superclásico femenino de la fecha 6 entre River y Boca quedó postergado",
    resumen: "AFA confirmó que el partido entre River Plate y Boca Juniors no se disputará en la fecha prevista. Todavía no hay nueva fecha ni motivo oficial confirmados.",
    imagen: "river-boca-superclasico.png",
    categoria: "apertura",
    fecha: "28 ago 2026",
    pagina: "superclasico-femenino-postergado.html"
  },
  {
    id: 134,
    titulo: "Real Madrid, Chelsea y Wolfsburg juegan hoy la ida de la última ronda clasificatoria a la Champions femenina",
    resumen: "Nueve series definen los últimos boletos a la fase de liga 2026/27 de la Women's Champions League. Real Madrid visita a Ajax, Chelsea recibe a Real Sociedad y Wolfsburg se mide con Inter, todas con la ida programada para este miércoles.",
    imagen: "https://assets.realmadrid.com/is/image/realmadrid/ND-AMISTOSO-FEMENINO-DEPORTIVO-ALEGRIA-GRUPO_MJ25422?wid=1200&hei=675",
    categoria: "internacional",
    fecha: "26 ago 2026",
    pagina: "real-madrid-ajax-champions-league-femenina.html"
  },
  {
    id: 133,
    titulo: "El Clásico femenino Barcelona-Real Madrid se jugará en el Spotify Camp Nou",
    resumen: "La Liga F confirmó que el partido de la jornada 6, el domingo 4 de octubre, será el primero entre ambos equipos en el estadio azulgrana. Las entradas ya están a la venta desde 25 euros.",
    imagen: "clasico-barcelona-real-madrid-camp-nou.jpg",
    categoria: "internacional",
    fecha: "26 ago 2026",
    pagina: "clasico-barcelona-real-madrid-camp-nou.html"
  },
  {
    id: 132,
    titulo: "Siete de los 14 equipos de la WSL serán dirigidos por mujeres en la 2026/27",
    resumen: "Arsenal, Chelsea, Manchester United, West Ham, Birmingham City, Crystal Palace y Charlton Athletic arrancan la temporada con entrenadoras al mando, en una de las ligas más importantes del mundo.",
    imagen: "wsl-dt-mujeres-2026-27.jpg",
    categoria: "internacional",
    fecha: "26 ago 2026",
    pagina: "wsl-siete-entrenadoras-2026-27.html"
  },
  {
    id: 131,
    titulo: "El sorteo del Mundial Femenino 2027 será el 11 de diciembre en Río de Janeiro",
    resumen: "La FIFA confirmó que el Museo de Arte Moderno de Río albergará el sorteo de grupos, con más de 1000 invitados esperados. La cita definirá los cruces de la fase de grupos rumbo al torneo.",
    imagen: "sorteo-mundial-2027-diciembre-rio.jpg",
    categoria: "mundial2027",
    fecha: "26 ago 2026",
    pagina: "sorteo-mundial-2027-rio.html"
  },
  {
    id: 130,
    titulo: "Ya se palpita: la Sub 20 debuta ante Polonia el 5 de septiembre en el Mundial",
    resumen: "La Selección argentina Sub 20 conoció el fixture completo de su grupo en Polonia 2026: debuta ante las anfitrionas, sigue ante Benín y cierra la fase de grupos frente a México, todo en Katowice.",
    imagen: "https://assets1.afa.com.ar/2026/DSC_3517.JPG",
    categoria: "seleccion",
    fecha: "25 ago 2026",
    pagina: "sub20-debut-polonia-mundial-2026.html"
  },
  {
    id: 129,
    titulo: "La Sub 17 ya sabe con quién se juega el Mundial: Marruecos, Nueva Zelanda y Alemania",
    resumen: "En su primera clasificación histórica a un Mundial de la categoría, la Selección argentina Sub 17 integrará el Grupo A del Mundial de Marruecos 2026 junto al anfitrión, a Nueva Zelanda y a Alemania.",
    imagen: "https://assets1.afa.com.ar/2026/Lau/Web-clasificadas.jpg",
    categoria: "seleccion",
    fecha: "25 ago 2026",
    pagina: "sub17-grupo-marruecos-mundial-2026.html"
  },
  {
    id: 128,
    titulo: "Ecuador ya sabe con quién se juega el repechaje sudamericano rumbo a Brasil 2027",
    resumen: "En el sorteo realizado en Zúrich, Ecuador quedó emparejado con Ghana, Sudáfrica y China Taipéi en la fase preliminar del repechaje que reparte los últimos tres boletos para el Mundial.",
    imagen: "https://images.copaamerica.com/editions/copa-america-femenina-2025/teams/covers/ecuador.webp",
    categoria: "mundial2027",
    fecha: "25 ago 2026",
    pagina: "ecuador-repechaje-brasil-2027.html"
  },
  {
    id: 127,
    titulo: "Ya son más de 730 mil los interesados en entradas para el Mundial de Brasil 2027",
    resumen: "A menos de un año del partido inaugural, la organización reveló que la mitad de los registrados son extranjeros. Argentina aparece entre los países con mayor demanda, junto a México, Estados Unidos y Colombia.",
    imagen: "https://elfemenino.com.ar/wp-content/uploads/2026/08/17859536926a737d9c6e956_1785953692_3x2_lg-e1786297360273-400x250.jpg",
    categoria: "mundial2027",
    fecha: "25 ago 2026",
    pagina: "entradas-mundial-brasil-2027.html"
  },
  {
    id: 126,
    titulo: "Lucy Bronze, Verón y otras leyendas de la FIFA firman un comunicado contra Gianni Infantino",
    resumen: "Un grupo de exjugadores y jugadoras, entre ellos Lucy Bronze, Briana Scurry, Juan Sebastián Verón y Emmanuel Petit, denunció que el poder cegó al liderazgo de la FIFA y advirtió que ya no van a callarse.",
    imagen: "leyendas-fifa-comunicado-infantino.jpg",
    categoria: "internacional",
    fecha: "24 ago 2026",
    pagina: "leyendas-fifa-comunicado-infantino.html"
  },
  {
    id: 125,
    titulo: "Banfield, Boca y Ferro lideran el Clausura tras completarse (casi) toda la fecha 5",
    resumen: "Los tres quedaron empatados en la cima con 10 puntos, tras el 0 a 0 entre Boca y Banfield y los triunfos de Ferro y San Lorenzo el lunes. El Lanús-River sigue sin jugarse.",
    imagen: "tabla-clausura-resultados-fecha-5.jpg",
    categoria: "apertura",
    fecha: "24 ago 2026",
    pagina: "tabla-clausura-resultados-fecha-5.html"
  },
  {
    id: 124,
    titulo: "Katharina Kiel fue elegida presidenta de la nueva Frauen-Bundesliga FBL",
    resumen: "La directora de fútbol femenino del Eintracht Frankfurt encabezará la asociación creada por los clubes, que asumirá la organización y comercialización de la liga a partir de julio de 2027.",
    imagen: "katharina-kiel-presidenta-frauen-bundesliga-fbl.jpg.jpg",
    categoria: "internacional",
    fecha: "22 ago 2026",
    pagina: "katharina-kiel-presidenta-frauen-bundesliga-fbl.html"
  },
  {
    id: 123,
    titulo: "Independiente definió su nuevo cuerpo técnico para lo que resta del Apertura",
    resumen: "Leandro Capuccio y Hernán Herrera quedaron a cargo de las Diablas. Además, Matías Nicolás Arias se suma como preparador físico en reemplazo de Juan Manuel Campos.",
    imagen: "independiente-diablas-nuevo-cuerpo-tecnico.jpg.jpg",
    categoria: "apertura",
    fecha: "22 ago 2026",
    pagina: "independiente-diablas-nuevo-cuerpo-tecnico.html"
  },
  {
    id: 122,
    titulo: "El Bayern Munich arrancó la Bundesliga femenina con un contundente 4-1 ante el Unión Berlín",
    resumen: "Klara Bühl, Pernille Harder, Glódís Perla Viggósdóttir y Sophie Proost marcaron los goles del campeón alemán, que jugó ante 17.083 espectadores en el Alte Försterei.",
    imagen: "bayern-munich-4-1-union-berlin-apertura-bundesliga.jpg.jpg",
    categoria: "internacional",
    fecha: "21 ago 2026",
    pagina: "bayern-munich-4-1-union-berlin-apertura-bundesliga.html"
  },
  {
    id: 121,
    titulo: "Así se juega la fecha 5 del Torneo Clausura del fútbol femenino",
    resumen: "Ocho partidos entre el sábado y el lunes, con Boca-Banfield abriendo la jornada en Casa Amarilla y el clásico entre San Lorenzo y Racing como uno de los platos fuertes.",
    imagen: "fixture-fecha-5-torneo-clausura-femenino.jpg",
    categoria: "apertura",
    fecha: "21 ago 2026",
    pagina: "fixture-fecha-5-torneo-clausura.html"
  },
  {
    id: 120,
    titulo: "Hoy se celebra el Día de la Futbolista Argentina, a 55 años de la hazaña de Las Pioneras",
    resumen: "Cada 21 de agosto se homenajea a las futbolistas argentinas en conmemoración del 4-1 histórico ante Inglaterra en el Mundial no oficial de 1971, con los cuatro goles de Elba Selva.",
    imagen: "dia-de-la-futbolista-argentina-las-pioneras-1971.jpg",
    categoria: "seleccion",
    fecha: "21 ago 2026",
    pagina: "dia-de-la-futbolista-argentina.html"
  },
  {
    id: 119,
    titulo: "La Liga F resolvió a último momento su crisis de televisión antes de arrancar la temporada",
    resumen: "DAZN seguirá con los ocho partidos de cada fecha en modalidad paga, mientras que TVE y TV3 transmitirán cuatro encuentros por jornada en abierto, tras semanas sin operador confirmado.",
    imagen: "liga-f-resuelve-crisis-television-dazn-tve-tv3.jpg",
    categoria: "internacional",
    fecha: "20 ago 2026",
    pagina: "liga-f-resuelve-crisis-television-dazn-tve-tv3.html"
  },
  {
    id: 118,
    titulo: "El Maracaná será sede del partido inaugural y la final del Mundial Femenino Brasil 2027",
    resumen: "FIFA presentó el calendario completo del torneo, que se disputará entre el 24 de junio y el 25 de julio de 2027 con 32 selecciones en ocho ciudades brasileñas.",
    imagen: "maracana-sede-inaugural-final-mundial-2027.jpg",
    categoria: "mundial2027",
    fecha: "20 ago 2026",
    pagina: "maracana-sede-inaugural-final-mundial-2027.html"
  },
  {
    id: 117,
    titulo: "Ema Modric, hija de Luka Modric, se sumó al Cadete Femenino del Real Madrid",
    resumen: "La futbolista de 13 años dejó las inferiores del AC Milan, donde había sido campeona de la Copa Garino, para sumarse a la cantera femenina del club en el que juega su padre.",
    imagen: "ema-modric-real-madrid-cadete-femenino.jpg",
    categoria: "internacional",
    fecha: "20 ago 2026",
    pagina: "ema-modric-real-madrid-cadete-femenino.html"
  },
  {
    id: 116,
    titulo: "Kishi Núñez se despidió de Boca para cuidar su salud mental",
    resumen: "La delantera de 18 años, pieza clave en la campaña de Boca en la última Copa Libertadores Femenina, anunció en sus redes sociales que da un paso al costado del club para priorizar su bienestar.",
    imagen: "kishi-nunez-se-despide-de-boca-salud-mental.jpg",
    categoria: "apertura",
    fecha: "19 ago 2026",
    pagina: "kishi-nunez-se-despide-de-boca-salud-mental.html"
  },
  {
    id: 115,
    titulo: "Chiqui Tapia estuvo presente en el Sub-12 de Boca ante Vélez, que se transmitió por LPF Play",
    resumen: "El presidente de AFA visitó Casa Amarilla para el partido de la fecha 2 del Torneo Sub-12, que además tuvo transmisión oficial de LPF Play.",
    imagen: "tapia-presente-sub12-boca-velez-lpf-play.jpg",
    categoria: "apertura",
    fecha: "19 ago 2026",
    pagina: "tapia-presente-sub12-boca-velez-lpf-play.html"
  },
  {
    id: 114,
    titulo: "Dolores Delgado sumó sus primeros minutos con el primer equipo del Real Madrid",
    resumen: "La delantera argentina, goleadora del Juvenil merengue, fue parte del banco en el amistoso ante el Deportivo y disputó minutos con el plantel superior.",
    imagen: "dolores-delgado-debut-real-madrid.jpg",
    categoria: "internacional",
    fecha: "18 ago 2026",
    pagina: "dolores-delgado-debut-real-madrid.html"
  },
  {
    id: 113,
    titulo: "Se jugó la primera Copa Raíces en homenaje al Día de la Futbolista Argentina",
    resumen: "Banfield fue sede de un torneo +35 y +50 organizado junto a El Femenino y Mónica Santino, con la presencia de Vanina Correa.",
    imagen: "copa-raices-torneo-mas35-banfield.jpg",
    categoria: "apertura",
    fecha: "18 ago 2026",
    pagina: "copa-raices-torneo-mas35-banfield.html"
  },
  {
    id: 112,
    titulo: "River, Banfield y Boca son los nuevos punteros del Clausura",
    resumen: "Los tres equipos llegaron a 9 puntos tras la Fecha 4 y comparten la cima de la tabla, con River al frente por diferencia de gol.",
    imagen: "river-banfield-boca-punteros-clausura-fecha-4.jpg",
    categoria: "apertura",
    fecha: "17 ago 2026",
    pagina: "river-banfield-boca-punteros-clausura-fecha-4.html"
  },
  {
    id: 111,
    titulo: "Banfield le ganó el clásico del sur a Lanús",
    resumen: "El Taladro se impuso 3-2 en el Florencio Sola por la Fecha 4 del Clausura, en un partido intenso que Lanús peleó hasta el final.",
    imagen: "banfield-lanus-clasico-del-sur-clausura-f4.jpg",
    categoria: "apertura",
    fecha: "17 ago 2026",
    pagina: "banfield-lanus-clasico-del-sur-clausura-f4.html"
  },
  {
    id: 110,
    titulo: "Sophia Braun debutó con Dallas Trinity en la USL Super League",
    resumen: "La mediocampista argentina fue titular como capitana en el empate 1-1 ante Tampa Bay Sun, en el partido inaugural de Dallas Trinity en la temporada.",
    imagen: "sophia-braun-debut-dallas-trinity-usl.jpg",
    categoria: "internacional",
    fecha: "16 ago 2026",
    pagina: "sophia-braun-debut-dallas-trinity-usl.html"
  },
  {
    id: 109,
    titulo: "Agostina Holzheier debutó con Bay FC en la NWSL",
    resumen: "La entrerriana ingresó a los 82 minutos en la derrota 3-2 ante Utah Royals y jugó sus primeros minutos oficiales con la camiseta de Bay FC.",
    imagen: "holzheier-debut-bay-fc-nwsl.jpg",
    categoria: "internacional",
    fecha: "15 ago 2026",
    pagina: "holzheier-debut-bay-fc-nwsl.html"
  },
  {
    id: 108,
    titulo: "Arrancó el primer Campeonato Sub-12 de fútbol femenino organizado por AFA",
    resumen: "Se jugó la primera fecha del torneo formativo que reúne a 11 clubes del AMBA, pensado para que las futbolistas empiecen a competir de forma oficial desde los 10 años.",
    imagen: "sub12-femenino-arranco-primera-fecha.jpg",
    categoria: "apertura",
    fecha: "12 ago 2026",
    pagina: "sub12-femenino-arranco-primera-fecha.html"
  },
  {
    id: 107,
    titulo: "Así quedó la tabla del Torneo Clausura tras la Fecha 3",
    resumen: "Belgrano quedó como líder por diferencia de gol en un Clausura apretadísimo, con ocho equipos empatados en 6 puntos tras la tercera fecha.",
    imagen: "asi-quedo-tabla-clausura-fecha-3.jpg",
    categoria: "apertura",
    fecha: "11 ago 2026",
    pagina: "asi-quedo-tabla-clausura-fecha-3.html"
  },
  {
    id: 106,
    titulo: "Histórico: la Sub-16 de River se consagró campeona de la Fiesta Conmebol Evolución",
    resumen: "River goleó 4-0 a Inter Stars Rush de Bolivia en la final y se convirtió en el primer club argentino en ganar el torneo continental.",
    imagen: "river-sub16-campeon-conmebol-evolucion.jpg",
    categoria: "internacional",
    fecha: "8 ago 2026",
    pagina: "river-sub16-campeon-conmebol-evolucion.html"
  },
  {
    id: 105,
    titulo: "Boca le ganó a Newell's en Casa Amarilla",
    resumen: "Las Gladiadoras sumaron una nueva victoria como local, por la Fecha 3 del Torneo Clausura.",
    imagen: "boca-le-gano-a-newells-casa-amarilla.jpg",
    categoria: "apertura",
    fecha: "8 ago 2026",
    pagina: "boca-le-gano-a-newells-casa-amarilla.html"
  },
  {
    id: 104,
    titulo: "Las Millonarias le ganaron 3-1 a Unión como visitante",
    resumen: "River se impuso con dos goles de Mercedes Diz y uno de Aldana Barrionuevo, por la Fecha 3 del Torneo Clausura.",
    imagen: "river-le-gano-a-union-visitante.jpg",
    categoria: "apertura",
    fecha: "9 ago 2026",
    pagina: "river-le-gano-a-union-visitante.html"
  },
  {
    id: 103,
    titulo: "Stábile y Yamila Rodríguez, los dos refuerzos de Talleres, metieron gol en su debut como local",
    resumen: "Las Matadoras le dieron vuelta el partido a San Lorenzo 2-1 en La Boutique.",
    imagen: "talleres-stabile-yamila-rodriguez-gol-debut-local.jpg",
    categoria: "apertura",
    fecha: "10 ago 2026",
    pagina: "talleres-stabile-yamila-rodriguez-gol-debut-local.html"
  },
  {
    id: 102,
    titulo: "Belgrano goleó 6-0 a Independiente y Bulacio es la nueva goleadora del torneo",
    resumen: "Las Piratas aplastaron a Independiente con un hat-trick de Micaela Bulacio, por la Fecha 3 del Clausura.",
    imagen: "belgrano-goleada-independiente-bulacio-goleadora.jpg",
    categoria: "apertura",
    fecha: "10 ago 2026",
    pagina: "belgrano-goleada-independiente-bulacio-goleadora.html"
  },
  {
    id: 101,
    titulo: "Volvió a jugar: Estefanía Banini debutó con Colo Colo en el Superclásico chileno",
    resumen: "La mendocina ingresó a los 73 minutos en el 1-0 de Colo Colo sobre Universidad de Chile, marcando su regreso al club tras 12 años afuera.",
    imagen: "banini-debut-colo-colo-superclasico.jpg",
    categoria: "internacional",
    fecha: "9 ago 2026",
    pagina: "banini-debut-colo-colo-superclasico.html"
  },
  {
    id: 100,
    titulo: "Ya salió la programación de la Fecha 3 del Torneo Clausura: día, horario y sede de cada partido",
    resumen: "La Liga Profesional confirmó los ocho partidos de la próxima fecha, que se jugarán entre el sábado 8 y el martes 11 de agosto.",
    imagen: "fixture-fecha-3-clausura-dia-horario-sede.jpg",
    categoria: "apertura",
    fecha: "7 ago 2026",
    pagina: "fixture-fecha-3-clausura-dia-horario-sede.html"
  },
  {
    id: 99,
    titulo: "Brasil paralizará el fútbol durante la Copa Mundial Femenina",
    resumen: "La CBF confirmó una pausa obligatoria para las competencias femeninas y masculinas del país entre el 24 de junio y el 25 de julio de 2027.",
    imagen: "brasil-pausa-futbol-mundial-femenino-2027.jpg",
    categoria: "mundial2027",
    fecha: "7 ago 2026",
    pagina: "brasil-pausa-futbol-mundial-femenino-2027.html"
  },
  {
    id: 98,
    titulo: "River Sub-16 eliminó por penales a Independiente del Valle y jugará la final de la Fiesta Conmebol Evolución",
    resumen: "Las Millonarias superaron al equipo ecuatoriano en la semifinal disputada en Paraguay y el sábado buscarán el título del torneo.",
    imagen: "river-sub16-final-conmebol-evolucion.jpg",
    categoria: "apertura",
    fecha: "7 ago 2026",
    pagina: "river-sub16-final-conmebol-evolucion.html"
  },
  {
    id: 97,
    titulo: "AFA creó la categoría Sub-12 del fútbol femenino, con 11 equipos",
    resumen: "La nueva división formativa arranca el 11 de agosto, para futbolistas de 10 a 12 años, con canchas reducidas y partidos de 50 minutos.",
    imagen: "sub12-femenino-afa-nueva-categoria.jpg",
    categoria: "apertura",
    fecha: "7 ago 2026",
    pagina: "sub12-femenino-afa-nueva-categoria.html"
  },
  {
    id: 96,
    titulo: "¿Juega Banini el finde? La gran duda antes del Superclásico femenino chileno",
    resumen: "Universidad de Chile recibe a Colo Colo este sábado, con la incógnita de si Estefanía Banini hará su debut tras su regreso al club.",
    imagen: "banini-superclasico-chileno-agosto.jpg",
    categoria: "internacional",
    fecha: "6 ago 2026",
    pagina: "banini-superclasico-chileno-agosto.html"
  },
  {
    id: 95,
    titulo: "\"Tengo la necesidad imperiosa de frenar una Ley que está fundada en una mentira\": Luana Muñoz habló en el Senado",
    resumen: "Luana Muñoz, una de las futbolistas que denunció al exentrenador Diego Guacci, apuntó contra el proyecto de Ley de Falsas Denuncias en una exposición ante el Senado.",
    imagen: "luana-munoz-senado-ley-falsas-denuncias.jpg",
    categoria: "apertura",
    fecha: "5 ago 2026",
    pagina: "luana-munoz-senado-ley-falsas-denuncias.html"
  },
  {
    id: 94,
    titulo: "Las jugadoras de Boca presentaron la nueva camiseta",
    resumen: "El plantel femenino de Boca Juniors presentó la nueva camiseta con la que buscará seguir sumando en el Torneo Clausura.",
    imagen: "boca-nueva-camiseta-jugadoras.jpg",
    categoria: "apertura",
    fecha: "5 ago 2026",
    pagina: "boca-nueva-camiseta-jugadoras.html"
  },
  {
    id: 93,
    titulo: "OFICIAL: Kerolin Nicoli es nueva jugadora del Barça Femení",
    resumen: "La atacante brasileña llega traspasada desde el Manchester City a cambio de 1.500.000 de euros, según información de Sport.",
    imagen: "kerolin-nicoli-barcelona-femeni.jpg",
    categoria: "internacional",
    fecha: "5 ago 2026",
    pagina: "kerolin-nicoli-barcelona-femeni.html"
  },
  {
    id: 92,
    titulo: "Florencia Bonsegundo brilló en la goleada del Sporting CP en la Champions",
    resumen: "La delantera argentina hizo 2 goles y dio una asistencia en la victoria 5-0 ante el FC Seasters Odessa, por la Champions League femenina.",
    imagen: "bonsegundo-sporting-cp-champions.jpg",
    categoria: "internacional",
    fecha: "5 ago 2026",
    pagina: "bonsegundo-sporting-cp-champions.html"
  },
  {
    id: 91,
    titulo: "Así quedó la tabla del Clausura tras la Fecha 2",
    resumen: "San Luis FC y Unión de Santa Fe son los únicos punteros con puntaje ideal tras dos fechas, mientras que Racing debutó en el torneo con derrota ante Boca.",
    imagen: "clausura-tabla-fecha2-final.jpg",
    categoria: "apertura",
    fecha: "4 ago 2026",
    pagina: "clausura-tabla-fecha2-final.html"
  },
  {
    id: 90,
    titulo: "Se abre el registro de voluntarios para la Copa Mundial Femenina de la FIFA",
    resumen: "A menos de un año del partido inaugural, la FIFA abrió el registro de voluntarios para el Mundial Femenino Brasil 2027. Se buscan 6.000 personas para las ocho ciudades sede del torneo.",
    imagen: "voluntarios-mundial-femenino-2027.jpg",
    categoria: "mundial2027",
    fecha: "4 ago 2026",
    pagina: "voluntarios-mundial-femenino-2027.html"
  },
  {
    id: 89,
    titulo: "Lo dieron vuelta: Boca venció a Racing como visitante",
    resumen: "Las Gladiadoras se pusieron en desventaja pero lo dieron vuelta ante Racing por la Fecha 2 del Torneo Clausura y sumaron su primera victoria en el certamen.",
    imagen: "boca-racing-clausura-f2.jpg",
    categoria: "apertura",
    fecha: "3 ago 2026",
    pagina: "boca-racing-clausura-f2.html"
  },
  {
    id: 88,
    titulo: "Ana Insfrán debutó en River ante Independiente",
    resumen: "La futbolista de la categoría 2010, formada en las inferiores del club, tuvo sus primeros minutos en Primera en el triunfo de River ante Independiente en el River Camp.",
    imagen: "ana-insfran-debut-river.jpg",
    categoria: "apertura",
    fecha: "3 ago 2026",
    pagina: "ana-insfran-debut-river.html"
  },
  {
    id: 87,
    titulo: "Unión ganó de visitante ante Banfield y sigue invicto en el Clausura",
    resumen: "Con goles de Camila Acevedo y Emilse Albornoz, Unión de Santa Fe venció 2-1 a Banfield y consiguió su primera victoria como visitante, tras no haber podido ganar ni un partido en todo el Apertura.",
    imagen: "union-banfield-invicto.jpg",
    categoria: "apertura",
    fecha: "2 ago 2026",
    pagina: "union-invicto-clausura-banfield.html"
  },
  {
    id: 86,
    titulo: "River venció 1-0 a Independiente en el River Camp",
    resumen: "Las Millonarias sumaron su primer triunfo del Torneo Clausura ante Independiente, por la Fecha 2, en un partido disputado en el River Camp.",
    imagen: "river-independiente-clausura-f2.jpg",
    categoria: "apertura",
    fecha: "3 ago 2026",
    pagina: "river-independiente-clausura-f2.html"
  },
  {
    id: 85,
    titulo: "Ya salió la Fecha 2 del Torneo Clausura",
    resumen: "Racing, el último campeón, vuelve a competir y se enfrenta a Boca el lunes en el predio Tita Mattiussi. Días, horarios y sedes de los ocho partidos, que se podrán ver en vivo por LPF Play.",
    imagen: "clausura-fixture-fecha2.jpg",
    categoria: "apertura",
    fecha: "29 jul 2026",
    pagina: "clausura-fixture-fecha2.html"
  },
  {
    id: 84,
    titulo: "Belgrano lanzó su propio documental sobre el fútbol femenino",
    resumen: "\"Cómo pasó ese momento\" reconstruye la historia de Las Piratas, desde sus primeros pasos hasta el bicampeonato 2025 y la clasificación a la Copa Libertadores 2026. La avant premiere fue en los Cines Dino de Alto Verde.",
    imagen: "belgrano-documental.jpg",
    categoria: "apertura",
    fecha: "29 jul 2026",
    pagina: "belgrano-documental-piratas.html"
  },
  {
    id: 83,
    titulo: "Paloma Fagiano y Carolina Ceniza presentaron la nueva camiseta de River",
    resumen: "Las jugadoras del plantel femenino fueron parte de la campaña oficial de la nueva camiseta de River, inspirada en uno de los primeros escudos del club por los 125 años de la institución.",
    imagen: "fagiano-ceniza-camiseta-river.jpg",
    categoria: "apertura",
    fecha: "29 jul 2026",
    pagina: "fagiano-ceniza-camiseta-river.html"
  },
  {
    id: 82,
    titulo: "River Sub-14 y Sub-16 femenino viajan a Paraguay por la Fiesta Conmebol Evolución",
    resumen: "Las formativas femeninas del Millonario competirán en el torneo internacional que se disputa en Paraguay entre el 30 de julio y el 8 de agosto, con más de 700 juveniles de toda Sudamérica.",
    imagen: "river-sub14-sub16-conmebol.jpg",
    categoria: "apertura",
    fecha: "29 jul 2026",
    pagina: "river-sub14-sub16-conmebol.html"
  },
  {
    id: 81,
    titulo: "Eliana Stabile deja Gimnasia de La Plata y se va a Talleres de Córdoba",
    resumen: "La lateral zurda, convocada a la Selección argentina, se incorpora a Las Matadoras de cara al Torneo Clausura tras un buen primer semestre en Gimnasia.",
    imagen: "stabile-talleres-2026.jpg",
    categoria: "apertura",
    fecha: "29 jul 2026",
    pagina: "stabile-talleres-cordoba.html"
  },
  {
    id: 80,
    titulo: "Miércoles de entrenamiento para las juveniles: Sub-17 y Sub-20 se preparan para sus Mundiales",
    resumen: "La Sub 20 jugará su Copa del Mundo en Polonia del 5 al 27 de septiembre, y la Sub 17, en su primera clasificación histórica, competirá en Marruecos del 17 de octubre al 7 de noviembre.",
    imagen: "seleccion-sub17-sub20-entrenamiento.jpg",
    categoria: "seleccion",
    fecha: "29 jul 2026",
    pagina: "seleccion-sub17-sub20-mundiales.html"
  },
  {
    id: 79,
    titulo: "Yamila Rodríguez se iría a Talleres de Córdoba",
    resumen: "Trascendió que la delantera de la Selección argentina, que milita en Grêmio de Brasil, podría sumarse a Talleres de cara al Torneo Clausura. femeninoinfo no pudo confirmar esta información de forma independiente.",
    imagen: "rodriguez-talleres.jpg",
    categoria: "apertura",
    fecha: "28 jul 2026",
    pagina: "rodriguez-talleres-cordoba.html"
  },
  {
    id: 78,
    titulo: "Julieta Lema es el nuevo refuerzo de Boca Juniors",
    resumen: "La delantera fue presentada en el fútbol femenino de Boca. Llega procedente del Club León de México, tras un semestre en el que salió campeona dos veces con Newell's Old Boys.",
    imagen: "lema-boca.jpg",
    categoria: "apertura",
    fecha: "28 jul 2026",
    pagina: "lema-refuerzo-boca.html"
  },
  {
    id: 77,
    titulo: "América Femenil cerró una temporada histórica: Clausura, Concachampions y Campeón de Campeonas",
    resumen: "Las Águilas se reafirmaron como uno de los mejores clubes femeninos del mundo tras un 2025/2026 de triplete: campeonas de Liga MX Femenil, de la Concacaf W Champions Cup y del Campeón de Campeonas.",
    imagen: "america-femenil-triplete.jpg",
    categoria: "internacional",
    fecha: "26 jul 2026",
    pagina: "america-femenil-triplete-2026.html"
  },
  {
    id: 76,
    titulo: "Agostina Holzheier dejaría Racing rumbo al Bay FC de la NWSL",
    resumen: "Según trascendió en redes, la volante que acaba de salir campeona con Racing sería nuevo refuerzo del Bay FC, donde compartiría plantel con Aldana Cometti, capitana de la Selección argentina.",
    imagen: "holzheier-bayfc.jpg",
    categoria: "internacional",
    fecha: "26 jul 2026",
    pagina: "holzheier-bay-fc-nwsl.html"
  },
  {
    id: 75,
    titulo: "Beti Soriano volvió a jugar en Belgrano tras superar una rotura de ligamento cruzado",
    resumen: "Una de las figuras claves de Las Piratas se reincorporó a las canchas después de casi diez meses, tras recuperarse de una lesión de ligamento cruzado que la había marginado desde septiembre de 2025.",
    imagen: "soriano-belgrano.jpg",
    categoria: "apertura",
    fecha: "26 jul 2026",
    pagina: "soriano-vuelve-belgrano.html"
  },
  {
    id: 74,
    titulo: "Francisca Altgelt deja River Plate y se va al Logroño United de España",
    resumen: "La delantera, formada en las inferiores de River, comunicó en sus redes que continuará su carrera en España. El club de Núñez se despidió con un mensaje afectuoso en sus cuentas oficiales.",
    imagen: "altgelt-logrono.jpg",
    categoria: "apertura",
    fecha: "25 jul 2026",
    pagina: "altgelt-logrono-united.html"
  },
  {
    id: 73,
    titulo: "Racing es el nuevo campeón del fútbol femenino argentino",
    resumen: "La Academia venció 2-0 a San Luis FC como visitante en la última fecha del Apertura y, con la caída de San Lorenzo ante Lanús, se consagró campeón por primera vez en la historia del club.",
    imagen: "racing-campeon.jpg",
    categoria: "apertura",
    fecha: "22 jul 2026",
    pagina: "racing-campeon-apertura-2026.html"
  },
  {
    id: 72,
    titulo: "La Sub-17 empató con Chile en el primer amistoso rumbo al Mundial de Marruecos",
    resumen: "La Selección femenina Sub-17, dirigida por Christian Meloni, igualó 1-1 ante Chile en Santiago con gol de Agustina Maldonado, en el primero de dos amistosos de preparación para el Mundial.",
    imagen: "seleccion-sub17-chile.jpg",
    categoria: "seleccion",
    fecha: "22 jul 2026",
    pagina: "seleccion-sub17-amistoso-chile.html"
  },
  {
    id: 71,
    titulo: "Alexia Putellas y Mapi León vuelven a compartir club en el London City Lionesses",
    resumen: "Las dos ex Barcelona se reencuentran en Inglaterra: Putellas se sumó al proyecto del London City Lionesses a comienzos de julio y días después llegó Mapi León, tras casi una década juntas en el club catalán.",
    imagen: "putellas-mapileon-londoncity.jpg",
    categoria: "internacional",
    fecha: "22 jul 2026",
    pagina: "putellas-mapileon-londoncity.html"
  },
  {
    id: 70,
    titulo: "Brasil ya promociona el Mundial Femenino 2027 en pleno Mundial masculino",
    resumen: "Con el emblema y el lema \"Vai Ser Épico\" ya presentados en Copacabana, Brasil combina campaña turística, figuras históricas como Formiga y Cristiane, y la infraestructura del Mundial masculino 2026 para instalar su próximo gran evento.",
    imagen: "brasil-mundial2027-promocion.jpg",
    categoria: "mundial2027",
    fecha: "20 jul 2026",
    pagina: "brasil-promociona-mundial-2027.html"
  },
  {
    id: 69,
    titulo: "Estefanía Banini se va a Colo-Colo",
    resumen: "Colo-Colo Femenino oficializó el regreso de la mediocampista argentina, campeona de la Copa Libertadores 2012 con el club, doce años después de su primer paso por Macul.",
    imagen: "baninicolocolo.png",
    categoria: "internacional",
    fecha: "15 jul 2026",
    pagina: "banini-colo-colo.html"
  },
  {
    id: 68,
    titulo: "San Lorenzo y Racing se juegan el título del Apertura en la última fecha",
    resumen: "Las Santitas y la Academia llegaron empatadas en 35 puntos tras la fecha 14. Si ambas ganan y terminan igualadas en 38, el título se definirá en un partido de desempate en cancha neutral.",
    imagen: "san-lorenzo-racing-definicion.jpg",
    categoria: "apertura",
    fecha: "13 jul 2026",
    pagina: "san-lorenzo-racing-definicion-titulo-f15.html"
  },
  {
    id: 67,
    titulo: "Claypole se dio de baja del fútbol femenino de ascenso por falta de recursos",
    resumen: "El club de Almirante Brown no continuará compitiendo en la Primera C Femenina de AFA. La decisión reabre el debate sobre la desigualdad estructural en las categorías inferiores.",
    imagen: "claypole-baja-ascenso.jpg",
    categoria: "apertura",
    fecha: "13 jul 2026",
    pagina: "claypole-baja-ascenso-femenino.html"
  },
  {
    id: 66,
    titulo: "Racing se quedó con el clásico de Avellaneda tras golear 3-1 a Independiente",
    resumen: "Goles de Cossio, Holzheier y Nardone liquidaron el partido en el primer tiempo. Con el triunfo, la Academia se mantuvo primera junto a San Lorenzo, con mejor diferencia de gol.",
    imagen: "racing-clasico-avellaneda.jpg",
    categoria: "apertura",
    fecha: "9 jul 2026",
    pagina: "racing-clasico-avellaneda-3-1.html"
  },
  {
    id: 65,
    titulo: "Clásico de Avellaneda femenino el jueves: Independiente recibe a Racing en el Predio Villa Domínico",
    resumen: "Las Diablas reciben a la líder del Apertura el jueves 9 de julio a las 15:00 hs. Racing llega co-líder con 29 puntos y necesita ganar para mantener la ventaja en diferencia de gol sobre San Lorenzo.",
    imagen: "independienteracing.png.png",
    categoria: "apertura",
    fecha: "7 jul 2026",
    pagina: "independiente-racing-clasico-f13.html"
  },
  {
    id: 64,
    titulo: "All Boys goleó 21-0 a Claypole y la goleada abre el debate sobre la desigualdad en el fútbol femenino",
    resumen: "El resultado se dio en la fecha 9 de la Primera B Femenina. Valeria Leguizamón marcó cinco goles. El marcador expone la brecha estructural entre clubes de la misma categoría.",
    imagen: "allboys.png.png",
    categoria: "apertura",
    fecha: "5 jul 2026",
    pagina: "allboys-claypole-21-0.html"
  },
  {
    id: 63,
    titulo: "Racing y San Lorenzo comparten la punta del Apertura con 29 puntos tras la fecha 12",
    resumen: "La Academia goleó 2-0 a Huracán y las Santitas vencieron 2-0 a Independiente. Con el mismo puntaje, la pelea por el título sigue abierta a tres fechas del cierre.",
    imagen: "racingsanlorenzo.png.png",
    categoria: "apertura",
    fecha: "5 jul 2026",
    pagina: "racing-sanlorenzo-punta-f12.html"
  },
  {
    id: 62,
    titulo: "Belgrano cortó racha de empates y venció 1-0 a Newell's con gol de Luciana Gómez",
    resumen: "Las Piratas ganaron de visitante en Rosario con un tiro libre en el segundo tiempo. Su próximo partido es ante Gimnasia La Plata el miércoles 8 de julio.",
    imagen: "belgranonewell.png.png",
    categoria: "apertura",
    fecha: "4 jul 2026",
    pagina: "belgrano-newells-f12.html"
  },
  {
    id: 61,
    titulo: "El CPKC Stadium del KC Current ampliará su capacidad de 11.500 a 18.000 espectadores",
    resumen: "El primer estadio del mundo construido exclusivamente para un equipo femenino sumará 6.500 butacas en un proyecto de 1.400 millones de dólares con apoyo municipal.",
    imagen: "nwsl.png.png",
    categoria: "internacional",
    fecha: "1 jul 2026",
    pagina: "cpkc-stadium-expansion.html"
  },
  {
    id: 60,
    titulo: "El Real Madrid no participará en el acuerdo de inversión de Pau Gasol en la Liga F",
    resumen: "El club presidido por Florentino Pérez comunicó que no se suma al acuerdo de 55 millones de euros de Gasol16 Ventures. Una cuarta parte de los clubes también rechazó la operación.",
    imagen: "realmadrid.png.png",
    categoria: "internacional",
    fecha: "1 jul 2026",
    pagina: "real-madrid-liga-f-gasol.html"
  },
  {
    id: 59,
    titulo: "El Real Madrid cerró el fichaje más caro de la historia del fútbol femenino",
    resumen: "Felicia Schröder, delantera sueca de 19 años, llega procedente del Häcken por unos 1,5 millones de euros, superando al Chelsea en la puja.",
    imagen: "fichajerealmadrid.png.png",
    categoria: "internacional",
    fecha: "28 jun 2026",
    pagina: "real-madrid-fichaje-schroder.html"
  },
  {
    id: 58,
    titulo: "Leicy Santos y Linda Caicedo llevaron el balón oficial del Mundial en homenaje al fútbol femenino",
    resumen: "La FIFA invitó a las campeonas de la Liga de Naciones a portar el Trionda antes del Colombia vs Portugal por la Copa del Mundo masculina.",
    imagen: "linda.png.png",
    categoria: "internacional",
    fecha: "28 jun 2026",
    pagina: "leicy-linda-balon-mundial.html"
  },
  {
    id: 57,
    titulo: "San Lorenzo se quedó con el clásico ante Huracán y llegó a la cima del Apertura",
    resumen: "Las Santitas ganaron 1-0 en La Quemita y alcanzaron a Racing en lo alto de la tabla con 26 puntos. La Fecha 11 cierra con la punta compartida.",
    imagen: "SANLOHURACAN.PNG.png",
    categoria: "apertura",
    fecha: "29 jun 2026",
    pagina: "huracan-sanlorenzo-resultado-f11.html"
  },
  {
    id: 56,
    titulo: "San Luis FC y Boca empataron 0-0 en la Villa Deportiva",
    resumen: "Las Gladiadoras no pudieron imponerse de local y Boca se fue con un punto que no le alcanzó para acortar distancias con Racing, líder del torneo.",
    imagen: "bocasanluis.png.png",
    categoria: "apertura",
    fecha: "28 jun 2026",
    pagina: "sanluis-boca-f11.html"
  },
  {
    id: 55,
    titulo: "Banfield y Gimnasia empataron 2-2 en el Florencio Sola",
    resumen: "Las Triperas rescataron un punto de visitante con goles de Lali Esquivel y Eliana Stabile en un encuentro intenso por la Fecha 11 del Apertura Femenino.",
    imagen: "banfieldgimnasia.png.png",
    categoria: "apertura",
    fecha: "27 jun 2026",
    pagina: "banfield-gimnasia-f11.html"
  },
  {
    id: 54,
    titulo: "Lanús venció 2-0 a SAT en el Estadio 12 de Agosto",
    resumen: "Las Granates controlaron el partido de visitante con gol de Brenda Varela y la valla en cero sostenida por Macarena Ruiz Díaz.",
    imagen: "lanussat.png.png",
    categoria: "apertura",
    fecha: "27 jun 2026",
    pagina: "sat-lanus-f11.html"
  },
  {
    id: 53,
    titulo: "River venció 1-0 a Newell's con un penal de Kimberly Campos",
    resumen: "Las Millonarias abrieron la Fecha 11 con un triunfo en el River Camp. Campos convirtió desde los 12 pasos a los 35 minutos del segundo tiempo.",
    imagen: "rivernewells.png.png",
    categoria: "apertura",
    fecha: "26 jun 2026",
    pagina: "river-newells-f11.html"
  },
  {
    id: 52,
    titulo: "Belgrano y Racing empataron 0-0 en Córdoba",
    resumen: "Las Piratas consiguieron su tercer empate consecutivo sin goles. Racing mantiene el liderazgo del Apertura con 26 puntos.",
    imagen: "belgranoracing.png.png",
    categoria: "apertura",
    fecha: "26 jun 2026",
    pagina: "belgrano-racing-f11.html"
  },
  {
    id: 51,
    titulo: "Talleres venció 3-1 a Independiente y sigue firme en la Fecha 11",
    resumen: "Las Matadoras ganaron en el Predio Villa Domínico con goles de Briceño, Félix y Ellena. Vargas descontó en contra para las locales.",
    imagen: "talleresindependiente.png.png",
    categoria: "apertura",
    fecha: "26 jun 2026",
    pagina: "independiente-talleres-f11.html"
  },
  {
    id: 50,
    titulo: "Alexia Putellas deja el Barcelona y ficha por el London City Lionesses",
    resumen: "La dos veces Balón de Oro pone fin a 14 años en el Barça y elige un proyecto emergente en Inglaterra. Firmará por dos temporadas.",
    imagen: "alexia.png.png",
    categoria: "internacional",
    fecha: "26 jun 2026",
    pagina: "alexia-london-city.html"
  },
  {
    id: 49,
    titulo: "Netflix transmitirá en exclusiva el Mundial Femenino Brasil 2027 en Estados Unidos y Canadá",
    resumen: "La FIFA firmó un acuerdo histórico con Netflix para los derechos exclusivos del torneo en 2027 y 2031. Los 64 partidos en vivo en español, inglés y francés.",
    imagen: "netflixmundial.png.png",
    categoria: "mundial2027",
    fecha: "24 jun 2026",
    pagina: "netflix-mundial-2027.html"
  },
  {
    id: 48,
    titulo: "Solana Pereyra fue operada con éxito de la rodilla derecha",
    resumen: "La arquera titular de San Lorenzo y de la Selección Argentina fue intervenida quirúrgicamente por un síndrome meniscal. La operación resultó exitosa.",
    imagen: "solana.png.png",
    categoria: "seleccion",
    fecha: "24 jun 2026",
    pagina: "solana-pereyra-cirugia.html"
  },
  {
    id: 47,
    titulo: "Faltan exactamente 365 días para el Mundial Femenino Brasil 2027",
    resumen: "Hoy se cumple un año exacto para el partido inaugural en el Maracaná. El 24 de junio de 2027 arranca la décima edición, la primera en suelo sudamericano.",
    imagen: "faltan265.png.png",
    categoria: "mundial2027",
    fecha: "24 jun 2026",
    pagina: "mundial-365-dias.html"
  },
  {
    id: 46,
    titulo: "Las Selecciones Sub 17 y Sub 20 volvieron a entrenar en el Predio Messi",
    resumen: "Las juveniles dirigidas por Christian Meloni se juntaron en Ezeiza para una nueva semana de trabajos rumbo a los Mundiales de Polonia y Marruecos.",
    imagen: "juvenilesafa.png.png",
    categoria: "seleccion",
    fecha: "24 jun 2026",
    pagina: "juveniles-afa-f11.html"
  },
  {
    id: 45,
    titulo: "Clásico confirmado en la Fecha 11: Huracán vs San Lorenzo el lunes a las 17:00",
    resumen: "Salió la programación completa de la Fecha 11 del Apertura Femenino. Las Santitas visitan La Quemita el lunes 29 de junio desde las 17:00 hs.",
    imagen: "huracansanlo.png.png",
    categoria: "apertura",
    fecha: "23 jun 2026",
    pagina: "huracan-sanlorenzo-f11.html"
  },
  {
    id: 44,
    titulo: "Talleres goleó 4-0 a Huracán en el cierre de la Fecha 10",
    resumen: "Brisa Jara, Azul Ludueña, Agustina Vargas y Josefina Félix marcaron todos en el segundo tiempo. Las Matadoras sumaron tres puntos en La Boutique.",
    imagen: "tallereshuracan.png.png",
    categoria: "apertura",
    fecha: "22 jun 2026",
    pagina: "talleres-huracan-resultado-f10.html"
  },
  {
    id: 43,
    titulo: "Colo Colo goleó 4-0 a Universidad de Chile y se quedó con el Superclásico femenino",
    resumen: "El equipo dirigido por Tatiele Silveira dominó en el Estadio Monumental con doblete de Mary Valencia ante una gran cantidad de público en las tribunas.",
    imagen: "colocolo-uchile.png.png",
    categoria: "internacional",
    fecha: "21 jun 2026",
    pagina: "colocolo-uchile.html"
  },
  {
    id: 42,
    titulo: "Banfield le ganó 2-0 a Newell's en Rosario",
    resumen: "Newell's cayó como local ante Banfield en el Centro de Entrenamientos Griffa por la Fecha 10 del Apertura Femenino.",
    imagen: "banfield-newells.png.png",
    categoria: "apertura",
    fecha: "21 jun 2026",
    pagina: "banfield-newells-f10.html"
  },
  {
    id: 41,
    titulo: "Racing le ganó 3-1 a River y se puso solo en la punta del Apertura",
    resumen: "La Academia remontó tras ir abajo en el arranque del segundo tiempo y se quedó con el triunfo en el Tita Matiussi, alcanzando el primer lugar en soledad.",
    imagen: "racing-river.png.png",
    categoria: "apertura",
    fecha: "21 jun 2026",
    pagina: "racing-river-f10.html"
  },
  {
    id: 40,
    titulo: "San Lorenzo y Belgrano empataron 0-0 y dejaron abierta la pelea por la punta",
    resumen: "Las Santitas no pudieron sacar ventaja en su casa pese a llegar como únicas líderes. Azul Muzio fue la figura del partido con varias atajadas clave.",
    imagen: "belgranosanlo.png.png",
    categoria: "apertura",
    fecha: "19 jun 2026",
    pagina: "sanlorenzo-belgrano-f10.html"
  },
  {
    id: 39,
    titulo: "Ferro goleó 6-1 a Independiente en el Sintético de Caballito",
    resumen: "Con doblete de Rocío Correa y goles de Lezcano, Mirr, Abreu y Cisneros, el equipo de Juan Palermo venció con autoridad por la Fecha 10 del Apertura Femenino.",
    imagen: "ferrogoleada.png.png",
    categoria: "apertura",
    fecha: "20 jun 2026",
    pagina: "ferro-independiente-f10.html"
  },
  {
    id: 38,
    titulo: "Boca goleó 3-0 a Unión en la Fecha 10 del Apertura Femenino",
    resumen: "Las xeneizes se impusieron con autoridad en Casa Amarilla y siguen escalando posiciones en la tabla del Apertura Femenino.",
    imagen: "bocaunion.png.png",
    categoria: "apertura",
    fecha: "20 jun 2026",
    pagina: "boca-union-f10.html"
  },
  {
    id: 37,
    titulo: "Pau Gasol propone invertir 55 millones de euros en la Liga F",
    resumen: "Gasol16 Ventures lidera la propuesta junto a otros inversores. De concretarse, sería la mayor inversión privada en la historia del fútbol femenino. Los clubes votan el 29 de junio.",
    imagen: "pau-gasol-ligaf.png.png",
    categoria: "internacional",
    fecha: "17 jun 2026",
    pagina: "pau-gasol-ligaf.html"
  },
  {
    id: 36,
    titulo: "Marta sigue siendo la máxima goleadora histórica en Mundiales, por encima de Messi y Klose",
    resumen: "El hat trick de Messi en el Mundial 2026 lo igualó a Klose como máximo goleador masculino con 16 goles. El récord histórico, sin distinción de género, sigue en manos de Marta, con 17.",
    imagen: "marta.png.png",
    categoria: "internacional",
    fecha: "17 jun 2026",
    pagina: "marta-record-mundiales.html"
  },
  {
    id: 35,
    titulo: "Talleres vs Huracán, el único partido a estadio abierto de la Fecha 10",
    resumen: "De los ocho partidos que tiene la Fecha 10 del Apertura, solo uno se jugará en un estadio abierto. Las Matadoras reciben a Huracán este lunes desde las 19:00 en La Boutique.",
    imagen: "talleres.png.png",
    categoria: "apertura",
    fecha: "17 jun 2026",
    pagina: "talleres-huracan-f10.html"
  },
  {
    id: 34,
    titulo: "Las jugadoras de Unión publicaron un comunicado por falta de pago tras el ascenso a Primera División",
    resumen: "El plantel femenino visibilizó en sus redes una situación que atraviesan desde el ascenso. Aseguran que solo cobraron un mes completo y piden certezas a través del diálogo.",
    imagen: "unionreclamo.png.png",
    categoria: "apertura",
    fecha: "15 jun 2026",
    pagina: "union-reclamo.html"
  },
  {
    id: 33,
    titulo: "Racing goleó 4-0 a Banfield y lidera el Apertura Femenino con 22 puntos",
    resumen: "La Academia venció con goles de Bueno, doblete de Cossio y Maregatti. Comparte la cima con San Lorenzo pero la supera en diferencia de gol.",
    imagen: "racing-tabla.png.png",
    categoria: "apertura",
    fecha: "15 jun 2026",
    pagina: "racing-tabla-f9.html"
  },
  {
    id: 32,
    titulo: "Boca le ganó 1-0 a Independiente y suma tres puntos clave en el Apertura",
    resumen: "Las xeneizes se impusieron en el Predio Santo Domingo por la Fecha 9 y llegaron a 11 puntos, metiéndose de lleno en la pelea por los puestos de arriba.",
    imagen: "boca-independiente.png.png",
    categoria: "apertura",
    fecha: "15 jun 2026",
    pagina: "boca-independiente-f9.html"
  },
  {
    id: 31,
    titulo: "San Lorenzo le rompió el invicto a River y comparte la cima del Apertura",
    resumen: "Las Santitas ganaron 1-0 en el River Camp por la Fecha 9 y llegaron a 22 puntos. River perdió su imbatibilidad y quedó tercero en la tabla.",
    imagen: "sanlorenzo-river.png.png",
    categoria: "apertura",
    fecha: "14 jun 2026",
    pagina: "sanlorenzo-river-f9.html"
  },
  {
    id: 30,
    titulo: "Belgrano y Talleres empataron 0-0 en el clásico cordobés femenino",
    resumen: "Las Piratas jugaron con diez desde el primer tiempo tras la expulsión de Bulacio y sumaron un punto en el Gigante de Alberdi por la Fecha 9 del Apertura Femenino.",
    imagen: "belgranotalleres.png.png",
    categoria: "apertura",
    fecha: "14 jun 2026",
    pagina: "belgrano-talleres-f9.html"
  },
  {
    id: 29,
    titulo: "Lanús venció 1-0 a Unión y sale momentáneamente de la zona de descenso",
    resumen: "Las granates se impusieron en el Estadio 15 de Abril por la Fecha 9. Gol de Verón a los 20 minutos. Lanús llega a 7 puntos y supera a Newell's en la tabla.",
    imagen: "lanus.png.png",
    categoria: "apertura",
    fecha: "13 jun 2026",
    pagina: "lanus-union.html"
  },
  {
    id: 28,
    titulo: "Las 6 árbitras que van a hacer historia en el Mundial masculino 2026",
    resumen: "La FIFA designó seis mujeres en el equipo arbitral del Mundial de Estados Unidos, México y Canadá. Tori Penso y Katia Itzel García arbitran en cancha. Acá están sus nombres y sus historias.",
    imagen: "arbitras-mundial-2026.png.png",
    categoria: "internacional",
    fecha: "13 jun 2026",
    pagina: "arbitras-mundial-2026.html"
  },
  {
    id: 27,
    titulo: "Aitana Bonmatí será comentarista del Mundial masculino 2026 en TUDN",
    resumen: "La triple Balón de Oro y figura del FC Barcelona confirmó que debutará como comentarista en la Copa del Mundo 2026 junto a la cadena mexicana TUDN. Un hito para el fútbol femenino.",
    imagen: "aitana-bonmati.png.png",
    categoria: "internacional",
    fecha: "12 jun 2026",
    pagina: "aitana-bonmati.html"
  },
  {
    id: 26,
    titulo: "El fixture confirmado y el impacto histórico de jugar en casa para Sudamérica",
    resumen: "La FIFA ratificó las fechas: el Mundial de Brasil 2027 se jugará entre el 24 de junio y el 25 de julio. 32 selecciones, 64 partidos y el último torneo con este formato antes de la expansión a 48 equipos.",
    imagen: "mundial-fixture.png.png",
    categoria: "mundial2027",
    fecha: "12 jun 2026",
    pagina: "mundial-fixture.html"
  },
  {
    id: 25,
    titulo: "Las 8 sedes donde se va a escribir la historia del Mundial Femenino Brasil 2027",
    resumen: "El Maracaná albergará la final. Porto Alegre será la sede más cercana al público rioplatense. Las ocho canchas confirmadas por la FIFA para el torneo.",
    imagen: "mundial-sedes.png.png",
    categoria: "mundial2027",
    fecha: "12 jun 2026",
    pagina: "mundial-sedes.html"
  },
  {
    id: 24,
    titulo: "El mapa de la clasificación al Mundial 2027: quiénes ya tienen su lugar asegurado",
    resumen: "Argentina, Colombia, España, Alemania, Japón, Australia y más selecciones cerraron su clasificación. Repaso confederación por confederación de los 32 cupos.",
    imagen: "mundial-clasificacion.png.png",
    categoria: "mundial2027",
    fecha: "10 jun 2026",
    pagina: "mundial-clasificacion.html"
  },
  {
    id: 23,
    titulo: "Centros de entrenamiento y campamentos base: el Mundial se expande por todo Brasil",
    resumen: "Las selecciones no vivirán pegadas a los estadios. Los Team Base Camps llevan la fiebre mundialista al interior y dejan un legado directo para el fútbol femenino formativo local.",
    imagen: "mundial-campamentos.png.png",
    categoria: "mundial2027",
    fecha: "10 jun 2026",
    pagina: "mundial-campamentos.html"
  },
  {
    id: 22,
    titulo: "Colombia ganó la Liga de Naciones y conquistó su primer título en la historia",
    resumen: "Las cafeteras se consagraron campeonas de la primera edición de la CONMEBOL Liga de Naciones Femenina.",
    imagen: "colombia-liga-naciones.png.png",
    categoria: "internacional",
    fecha: "9 jun 2026",
    pagina: "colombia-liga-naciones.html"
  },
  {
    id: 21,
    titulo: "Claudia Martínez, 18 años, fue la máxima goleadora de la Liga de Naciones",
    resumen: "Llegó tarde al torneo, se perdió las primeras tres fechas y terminó liderando la tabla de goleadoras con 6 goles en 6 partidos.",
    imagen: "claudia-martinez.png.png",
    categoria: "internacional",
    fecha: "13 jun 2026",
    pagina: "claudia-martinez.html"
  },
  {
    id: 20,
    titulo: "Falfán, Morcillo, Ongaro y Giménez renuevan con DUX Logroño",
    resumen: "Cuatro jugadoras de la Selección Argentina seguirán en la Liga F española la próxima temporada.",
    imagen: "argentinas-dux.png.png",
    categoria: "seleccion",
    fecha: "13 jun 2026",
    pagina: "argentinas-dux.html"
  },
  {
    id: 19,
    titulo: "Stephanie Melgarejo dio a luz a Amadeo",
    resumen: "El 8 de junio nació Amadeo, el hijo de la futbolista de Primera División.",
    imagen: "melgarejo-amadeo.png.png",
    categoria: "apertura",
    fecha: "13 jun 2026",
    pagina: "melgarejo-amadeo.html"
  },
  {
    id: 18,
    titulo: "Cardozo y Aguirre de Vélez sufrieron rotura de ligamentos cruzados",
    resumen: "Las dos jugadoras clave del fútbol femenino de Vélez se lesionaron en el entrenamiento del martes.",
    imagen: "velez-lesiones.png.png",
    categoria: "apertura",
    fecha: "13 jun 2026",
    pagina: "velez-lesiones.html"
  },
  {
    id: 17,
    titulo: "Este sábado arranca la fecha 9 del Apertura Femenino",
    resumen: "Siete partidos entre el sábado 13 y el lunes 15 de junio. River vs San Lorenzo es el duelo de la fecha.",
    imagen: "apertura-fecha9.png.png",
    categoria: "apertura",
    fecha: "13 jun 2026",
    pagina: "apertura-fecha9.html"
  },
  {
    id: 16,
    titulo: "8 rojas en el amistoso entre Brasil y EEUU: polémica arbitral y Marta furiosa",
    resumen: "El partido amistoso entre Brasil y Estados Unidos terminó con escándalo. Ocho expulsiones y Marta encaró al árbitro al finalizar el partido.",
    imagen: "brasil-eeuu-rojas.png",
    categoria: "internacional",
    fecha: "9 jun 2026",
    pagina: "brasil-eeuu-rojas.html"
  },
  {
    id: 15,
    titulo: "España, Alemania, Francia y Dinamarca se clasificaron al Mundial Femenino Brasil 2027",
    resumen: "Las cuatro selecciones europeas sellaron su boleto directo en la última jornada de los clasificatorios de la UEFA.",
    imagen: "mundial-clasificadas.png",
    categoria: "internacional",
    fecha: "9 jun 2026",
    pagina: "mundial-clasificadas.html"
  },
  {
    id: 14,
    titulo: "Argentina es subcampeona de la Liga de Naciones: venció 1-0 a Ecuador pero Colombia fue campeona",
    resumen: "Bonsegundo convirtió en el 90+5 en Quito pero Colombia goleó 4-3 a Paraguay y se quedó con el título.",
    imagen: "argentina-subcampeon.png",
    categoria: "seleccion",
    fecha: "9 jun 2026",
    pagina: "argentina-subcampeon.html"
  },
  {
    id: 13,
    titulo: "Portanova convocó a 24 jugadoras para la doble fecha de Liga de Naciones",
    resumen: "La Selección Argentina retomó los entrenamientos en Ezeiza de cara a los partidos ante Perú y Ecuador.",
    imagen: "mercedes-diz.png",
    categoria: "seleccion",
    fecha: "22 may 2026",
    pagina: "mercedes-diz.html"
  },
  {
    id: 12,
    titulo: "Argentina vs Ecuador: hoy a las 20 por el título de la Liga de Naciones",
    resumen: "La Selección ya está clasificada al Mundial 2027 pero puede salir campeona.",
    imagen: "argentina-ecuador.png",
    categoria: "seleccion",
    fecha: "9 jun 2026",
    pagina: "argentina-ecuador.html"
  },
  {
    id: 9,
    titulo: "Belgrano recibe a Talleres en el clásico cordobés",
    resumen: "Las Piratas reciben a la T este domingo a las 15.30 en el Gigante de Alberdi por la Fecha 9 del Apertura 2026.",
    imagen: "belgano-talleres.png",
    categoria: "apertura",
    fecha: "9 jun 2026",
    pagina: "belgarano-talleres.html"
  },
  {
    id: 8,
    titulo: "Barcelona tetracampeón de la Champions League femenina: goleó 4-0 al Lyon",
    resumen: "La final fue en Oslo. Pajor y Paralluelo con doblete cada una. Seis finales consecutivas para el Barça.",
    imagen: "barcelona-champions.png",
    categoria: "internacional",
    fecha: "25 may 2026",
    pagina: "belgrano-talleres.html"
  },
  {
    id: 7,
    titulo: "River venció 1-0 a Boca en el Superclásico femenino",
    resumen: "Las Millonarias ganaron en Casa Amarilla en el partido reprogramado de la Fecha 6.",
    imagen: "river-boca-superclasico.png",
    categoria: "apertura",
    fecha: "May 2026",
    pagina: "river-boca-superclasico.html"
  },
  {
    id: 6,
    titulo: "River lidera el Apertura 2026 con 20 puntos tras empatar ante Talleres",
    resumen: "Las Millonarias igualaron 1-1 con Talleres en La Boutique con gol de Mercedes Diz.",
    imagen: "river-tabla.png",
    categoria: "apertura",
    fecha: "26 may 2026",
    pagina: "river-tabla.html"
  },
  {
    id: 5,
    titulo: "La Liga MX Femenil es la más vista del mundo con 22 millones",
    resumen: "67.8 millones de espectadores en 2025, superando a la NWSL, la WSL y la Frauen Bundesliga.",
    imagen: "liga-mx.png",
    categoria: "internacional",
    fecha: "26 may 2026",
    pagina: "liga-mx.html"
  },
  {
    id: 4,
    titulo: "Alexia Putellas deja el Barcelona tras 14 temporadas",
    resumen: "Se va al London City Lionesses de Inglaterra. 10 ligas, 4 Champions League y 189 goles en el club.",
    imagen: "alexia-putellas.png",
    categoria: "internacional",
    fecha: "26 may 2026",
    pagina: "alexia-putellas.html"
  },
  {
    id: 3,
    titulo: "Eva Espejo es la nueva DT de la selección femenina de Ecuador",
    resumen: "La mexicana exRayadas fue anunciada por la FEF el 31 de mayo.",
    imagen: "eva-espejo.png",
    categoria: "internacional",
    fecha: "2 jun 2026",
    pagina: "eva-espejo.html"
  },
  {
    id: 2,
    titulo: "Argentina vs Perú: el partido tuvo tres estadios en menos de un mes",
    resumen: "El partido por la Fecha 8 de la Liga de Naciones llegó con tres sedes confirmadas.",
    imagen: "argentina-peru.png",
    categoria: "seleccion",
    fecha: "2 jun 2026",
    pagina: "argentina-peru.html"
  },
  {
    id: 1,
    titulo: "Argentina clasificó al Mundial Femenino Brasil 2027",
    resumen: "La Selección empató 1-1 ante Perú en Lanús. El gol que dio la clasificación fue de Mercedes Diz, de 17 años.",
    imagen: "argentina-mundial.png",
    categoria: "seleccion",
    fecha: "6 jun 2026",
    pagina: "argentina-mundial.html"
  }
];
if(typeof cargarUltimaNoticia === "function") cargarUltimaNoticia();
