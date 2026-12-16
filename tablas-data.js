/* Datos de las tablas de posiciones (home y tabla-posiciones.html).
   Formato: [equipo, PJ, Dif, Pts]. Actualizar aca y se refleja en ambas paginas. */
var ESCUDOS = {
  'Boca':'https://elfemenino.com.ar/wp-content/uploads/2016/05/Boc.png',
  'Talleres':'https://elfemenino.com.ar/wp-content/uploads/2022/04/talleres-128x128.png',
  'Banfield':'https://elfemenino.com.ar/wp-content/uploads/2018/08/Banfield_2022-128x128.png',
  'San Lorenzo':'https://elfemenino.com.ar/wp-content/uploads/2017/08/Escudo-San-Lorenzo-113x128.png',
  'Racing':'https://elfemenino.com.ar/wp-content/uploads/2017/08/racing-club.png',
  'San Luis FC':'https://elfemenino.com.ar/wp-content/uploads/2022/04/SLFC-104x128.png',
  'Belgrano':'https://elfemenino.com.ar/wp-content/uploads/2021/08/Belgrano-128x128.png',
  'Ferro':'https://elfemenino.com.ar/wp-content/uploads/2018/09/ferro-105x128.png',
  'River':'https://elfemenino.com.ar/wp-content/uploads/2017/08/Escudo_del_C_A_River_Plate.svg_-103x128.png',
  'SAT':'https://elfemenino.com.ar/wp-content/uploads/2017/08/CLUB-SAT-PNG-128x128.png',
  'Lanús':'https://elfemenino.com.ar/wp-content/uploads/2017/08/lanus-128x128.png',
  'Unión':'https://elfemenino.com.ar/wp-content/uploads/2023/02/Union_de_Santa_Fe-111x128.png',
  'Gimnasia':'https://elfemenino.com.ar/wp-content/uploads/2018/09/CGELP-83x128.png',
  'Huracán':'https://elfemenino.com.ar/wp-content/uploads/2017/08/Club_huracan_logo-79x128.png',
  'Independiente':'https://elfemenino.com.ar/wp-content/uploads/2017/08/Independiente-123x128.png',
  "Newell's":'https://elfemenino.com.ar/wp-content/uploads/2021/08/Newells-104x128.png'
};

var TABLAS = {
  clausura: {
    titulo: 'Clausura 2026',
    campeon: 'Boca',
    nota: 'Boca campeón con 33 puntos. Datos al 13 de diciembre; los partidos de la fecha 15 que no figuran se actualizan al confirmarse.',
    filas: [
      ['Boca',15,17,33],['San Lorenzo',15,23,31],['Talleres',15,14,31],['Banfield',14,11,28],
      ['San Luis FC',15,3,27],['Racing',15,14,24],['Belgrano',14,7,21],['Ferro',14,3,20],
      ['River',14,-3,20],['SAT',14,-2,20],['Lanús',15,-11,19],['Unión',14,-10,13],
      ['Gimnasia',14,-13,11],['Huracán',14,-10,10],['Independiente',14,-23,9],["Newell's",14,-20,5]
    ]
  },
  apertura: {
    titulo: 'Apertura 2026',
    campeon: 'Racing',
    nota: 'Torneo finalizado. Racing campeón, fecha 15 (22 de julio de 2026).',
    filas: [
      ['Racing',15,26,38],['San Lorenzo',15,21,35],['River',15,15,29],['Talleres',15,11,26],
      ['Gimnasia',15,2,25],['Belgrano',15,2,25],['Boca',15,4,23],['Banfield',15,-4,22],
      ['SAT',15,1,20],['Ferro',15,0,19],['San Luis FC',15,0,16],['Lanús',15,-13,15],
      ['Huracán',15,-8,14],['Independiente',15,-15,13],["Newell's",15,-17,8],['Unión',15,-25,3]
    ]
  },
  anual: {
    titulo: 'Tabla Anual 2026',
    campeon: 'San Lorenzo',
    descienden: ['Unión',"Newell's"],
    nota: 'San Lorenzo, líder de la tabla anual con 66 puntos. Unión y Newell\'s descienden con 16. Posiciones 5 a 14 con datos provisorios hasta confirmar la fecha 15.',
    filas: [
      ['San Lorenzo',30,44,66],['Racing',30,40,62],['Talleres',30,25,57],['Boca',30,21,56],
      ['Banfield',29,7,50],['River',29,12,49],['Belgrano',29,9,46],['San Luis FC',30,3,43],
      ['SAT',29,-1,40],['Ferro',29,3,39],['Gimnasia',29,-11,36],['Lanús',30,-24,34],
      ['Huracán',29,-18,24],['Independiente',29,-38,22],['Unión',30,-35,16],["Newell's",30,-37,16]
    ]
  }
};
