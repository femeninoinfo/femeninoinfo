// FEMENINOINFO — MAIN JS

const CATEGORIAS = {
  seleccion:     { label: 'Selección Argentina',  clase: 'cat-sel' },
  apertura:      { label: 'Apertura Femenino',    clase: 'cat-arg' },
  internacional: { label: 'Fútbol Internacional', clase: 'cat-int' },
  libertadores:  { label: 'Libertadores Femenina', clase: 'cat-int' }
};

// ── Pestaña "Libertadores" al inicio del menú (todas las páginas) ───────────────
(function() {
  var HREF = 'libertadores-femenina.html';
  function agregar(selector, esMobile) {
    var nav = document.querySelector(selector);
    if (!nav || nav.querySelector('a[href="' + HREF + '"]')) return;
    var a = document.createElement('a');
    a.href = HREF;
    a.textContent = 'Libertadores';
    if (esMobile) a.setAttribute('onclick', 'toggleMenu()');
    nav.insertBefore(a, nav.firstChild);
  }
  agregar('nav.nav', false);
  agregar('#navMobile', true);
})();

function formatFecha(f) { return f || ''; }

// ── Carrusel ─────────────────────────────────────────────────────────────────
function scrollCarrusel(id, dir) {
  const track = document.getElementById(id);
  if (!track) return;
  track.scrollBy({ left: dir * track.offsetWidth * 0.75, behavior: 'smooth' });
}

// ── Tabs ─────────────────────────────────────────────────────────────────────
function showTab(tab, el) {
  document.getElementById('tab-tabla').style.display   = tab === 'tabla'   ? 'block' : 'none';
  document.getElementById('tab-fixture').style.display = tab === 'fixture' ? 'block' : 'none';
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
}

// ── Abrir noticia ─────────────────────────────────────────────────────────────
function abrirNoticia(id) {
  const n = noticias.find(x => x.id === id);
  if (!n || !n.pagina) return;
  window.open(n.pagina, '_blank');
}

// ── Barra fija: botón "Trabajá con nosotros" + bloques finales (CV y proyectos) ──
(function () {
  var MAIL = 'femeninoinfo.marketing@gmail.com';
  function init() {
    if (document.getElementById('trabaja')) return;
    var bn = document.querySelector('.brand-name');
    if (bn && bn.textContent.trim().toLowerCase() === 'femeninoinfo') bn.innerHTML = 'femenino<b>info</b>';
    var nav = document.querySelector('.header .nav');
    if (nav && !nav.querySelector('.nav-trabaja')) {
      var b = document.createElement('a');
      b.className = 'nav-trabaja';
      b.href = '#trabaja';
      b.textContent = 'Trabajá con nosotros';
      nav.appendChild(b);
    }
    var mob = document.getElementById('navMobile');
    if (mob && !mob.querySelector('.nav-trabaja')) {
      var m = document.createElement('a');
      m.className = 'nav-trabaja';
      m.href = '#trabaja';
      m.textContent = 'Trabajá con nosotros';
      m.onclick = function () { mob.classList.remove('open'); };
      mob.appendChild(m);
    }
    var bloque = document.createElement('section');
    bloque.className = 'fin-bloques';
    bloque.id = 'trabaja';
    bloque.className = 'fin-bloques fin-links';
    bloque.innerHTML =
      '<div class="fin-inner">' +
        '<a class="fin-link" target="_blank" rel="noopener" href="https://mail.google.com/mail/?view=cm&fs=1&to=' + MAIL + '&su=CV%20-%20Quiero%20trabajar%20en%20femeninoinfo"><span>Sumate al equipo</span><i>Mandanos tu CV →</i></a>' +
        '<a class="fin-link" target="_blank" rel="noopener" href="https://mail.google.com/mail/?view=cm&fs=1&to=' + MAIL + '&su=Proyecto%20en%20conjunto"><span>¿Tenés un proyecto?</span><i>Escribinos →</i></a>' +
      '</div>';
    var redes = document.querySelector('.redes-section-nueva') || document.querySelector('.redes-section');
    if (redes && redes.parentNode) redes.parentNode.insertBefore(bloque, redes.nextSibling);
    else document.body.appendChild(bloque);

    // ── Carrusel de videos de femeninoinfo al final de cada nota ──
    if (!document.getElementById('vlogs') && redes && redes.parentNode && !document.getElementById('videosNota')) {
      var VIDEOS = VIDEOS_FI;
      var GRUPOS = GRUPOS_FI;
      var cat = (typeof CATEGORIA_ACTUAL !== 'undefined' && CATEGORIA_ACTUAL) || '';
      var prioridad = { seleccion: ['seleccion'], apertura: ['vlogs', 'apertura'], mundial2027: ['mundial'], internacional: ['internacional', 'mundial'], libertadores: ['internacional'] }[cat] || [];
      function rank(v) { var i = prioridad.indexOf(v.g); return i === -1 ? 99 : i; }
      var orden = VIDEOS.map(function (v, i) { return { v: v, i: i }; })
        .sort(function (a, b) { return rank(a.v) - rank(b.v) || a.i - b.i; })
        .map(function (x) { return x.v; });
      var cards = orden.map(function (v) {
        return '<a class="vn-card" data-g="' + v.g + '" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=' + v.id + '">' +
          '<span class="vn-thumb"><img loading="lazy" src="https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg" alt="' + v.t + '"/><b class="vn-play" aria-hidden="true"></b></span>' +
          '<span class="vn-tit">' + v.t + '</span></a>';
      }).join('');
      var chips = GRUPOS.filter(function (g) { return orden.some(function (v) { return v.g === g[0]; }); })
        .map(function (g) { return '<button type="button" class="vn-chip" data-g="' + g[0] + '">' + g[1] + '</button>'; }).join('');
      var sec = document.createElement('section');
      sec.className = 'videos-nota';
      sec.id = 'videosNota';
      sec.innerHTML =
        '<div class="vn-inner">' +
          '<p class="vn-titulo">Mirá también en nuestro YouTube</p>' +
          '<div class="vn-chips">' + chips + '</div>' +
          '<div class="vn-track">' + cards + '</div>' +
        '</div>';
      redes.parentNode.insertBefore(sec, redes);
      var track = sec.querySelector('.vn-track');
      sec.querySelectorAll('.vn-chip').forEach(function (c) {
        c.addEventListener('click', function () {
          var first = track.querySelector('.vn-card[data-g="' + c.getAttribute('data-g') + '"]');
          if (first) track.scrollTo({ left: first.offsetLeft - track.offsetLeft, behavior: 'smooth' });
        });
      });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

// ── Videos de femeninoinfo (fuente única: carrusel de notas y página Videos) ──
var VIDEOS_FI = [
  { id: 'p6ztGksKbqQ', t: 'Mundial Brasil 2027: fecha de sorteo y entradas a la venta', g: 'mundial' },
  { id: 'PFMYRX2F51g', t: 'Argentina vs. Alemania: dónde y a qué hora se juega el amistoso', g: 'seleccion' },
  { id: 'uXsFiXg02Xc', t: 'Triunfo histórico de Argentina ante Alemania', g: 'vlogs' },
  { id: 'f7Z2M5nrLEA', t: 'All Boys cerró el año en la cancha de Vélez', g: 'vlogs' },
  { id: 'u-5W6k77MiA', t: 'All Boys hace historia y asciende a Primera División', g: 'vlogs' },
  { id: '5tDWkSjMCdA', t: 'La historia de Mercedes Diz', g: 'apertura' },
  { id: 'HRQW-Iu6M5o', t: 'Cómo hizo Alexia Putellas para ganar el tercer Balón de Oro', g: 'internacional' },
  { id: '_njJ9LOxoGE', t: '¡Últimas noticias! Argentina-Alemania ya tiene fecha y Mechi Diz mete un hat-trick en la Sub-17', g: 'apertura' },
  { id: 'cGZUrJQDADo', t: 'Chiqui Tapia privatizó el femenino', g: 'apertura' },
  { id: 'XwSv0hmHQr0', t: 'Las noticias del fútbol femenino: todo lo que pasó en la semana', g: 'apertura' },
  { id: 'FdUp9gp1vqk', t: '¡Últimas noticias! Selección, Libertadores, Sao Paulo, CASLA y Central', g: 'apertura' },
  { id: 'CEw_iqkNspk', t: 'Mundial 2027: cómo avanzan las eliminatorias europeas', g: 'mundial' },
  { id: 'FT0dqP8567s', t: 'Mundial femenino: ¿qué selecciones viajan a Brasil?', g: 'mundial' },
  { id: 'ql28zcmmKUQ', t: 'Copa Libertadores: dónde se juega y dónde ver', g: 'internacional' },
  { id: 'C9_0xawp7EQ', t: 'Vlog en el clásico cordobés femenino: Belgrano-Talleres en el Gigante de Alberdi', g: 'vlogs' }
];
var GRUPOS_FI = [
  ['seleccion', 'Selección'], ['vlogs', 'Vlogs'], ['mundial', 'Mundial'],
  ['internacional', 'Internacional'], ['apertura', 'Fútbol Argentino']
];

// ── Link "Videos" en el menú de todas las páginas ──
(function () {
  function addVideosLink() {
    var nav = document.querySelector('.header .nav');
    if (nav && !nav.querySelector('.nav-videos')) {
      var a = document.createElement('a'); a.className = 'nav-videos'; a.href = 'videos.html'; a.textContent = 'Videos';
      var t = nav.querySelector('.nav-trabaja'); nav.insertBefore(a, t || null);
    }
    var mob = document.getElementById('navMobile');
    if (mob && !mob.querySelector('.nav-videos')) {
      var m = document.createElement('a'); m.className = 'nav-videos'; m.href = 'videos.html'; m.textContent = 'Videos';
      var t2 = mob.querySelector('.nav-trabaja'); mob.insertBefore(m, t2 || null);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addVideosLink); else addVideosLink();
})();

// ── Menú mobile ───────────────────────────────────────────────────────────────
function toggleMenu() {
  const nav = document.getElementById('navMobile');
  if (nav) nav.classList.toggle('open');
}

document.addEventListener('click', function(e) {
  const nav    = document.getElementById('navMobile');
  const toggle = document.querySelector('.menu-toggle');
  if (nav && toggle && !nav.contains(e.target) && !toggle.contains(e.target)) {
    nav.classList.remove('open');
  }
});

// ── Resultados de la fecha (única fuente: ticker de todas las páginas + sección "Fecha 14") ──
// Para actualizar: cambiar FECHA_ACTUAL (acá) y se actualiza en todo el sitio.
var FECHA_ACTUAL = {
  titulo: 'CLAUSURA · CIERRE DEL TORNEO',
  corto: 'F15',
  partidos: [
    ["Newell's", 2, 1, 'Unión'],
    ['Gimnasia', 1, 0, 'Independiente'],
    ['Banfield', 1, 1, 'Huracán'],
    ['Ferro', 1, 1, 'SAT'],
    ['Racing', 1, 2, 'San Luis FC'],
    ['Talleres', 1, 1, 'Boca'],
    ['River', 4, 1, 'Belgrano'],
    ['San Lorenzo', 6, 0, 'Lanús']
  ],
  // Partidos pendientes jugados después (solo en la barra en movimiento)
  extras: [
    ['River', 0, 2, 'Talleres'],
    ['San Lorenzo', 6, 0, 'River']
  ]
};
var ESCUDOS = (function(){
  var W = 'https://elfemenino.com.ar/wp-content/uploads/';
  return {
    'SAT': W+'2017/08/CLUB-SAT-PNG-128x128.png', 'Banfield': W+'2018/08/Banfield_2022-128x128.png',
    'Unión': W+'2023/02/Union_de_Santa_Fe-111x128.png', 'Talleres': W+'2022/04/talleres-128x128.png',
    'Huracán': W+'2017/08/Club_huracan_logo-79x128.png', 'Racing': W+'2017/08/racing-club.png',
    'Independiente': W+'2017/08/Independiente-123x128.png', 'San Lorenzo': W+'2017/08/Escudo-San-Lorenzo-113x128.png',
    'San Luis FC': W+'2022/04/SLFC-104x128.png', 'Ferro': W+'2018/09/ferro-105x128.png',
    'River': W+'2017/08/Escudo_del_C_A_River_Plate.svg_-103x128.png', 'Gimnasia': W+'2018/09/CGELP-83x128.png',
    'Belgrano': W+'2021/08/Belgrano-128x128.png', "Newell's": W+'2021/08/Newells-104x128.png',
    'Lanús': W+'2017/08/lanus-128x128.png', 'Boca': W+'2016/05/Boc.png'
  };
})();
(function(){
  var st = document.createElement('style');
  st.textContent =
    '.tick-card{text-decoration:none;color:inherit}' +
    '.ticker-track:hover{animation-play-state:paused}' +
    '.tk-eq{display:flex;flex-direction:column;align-items:center;gap:2px;width:70px}' +
    '.tk-eq .tick-escudo{width:34px;height:34px}' +
    '.tk-eq b{font:700 10px "DM Sans",sans-serif;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:70px}' +
    '.tk-mid{display:flex;flex-direction:column;align-items:center;gap:1px}' +
    '.tk-mid em{font:700 9px "DM Sans",sans-serif;font-style:normal;letter-spacing:.8px;text-transform:uppercase;color:rgba(255,255,255,.55);white-space:nowrap}' +
    '.tick-card{gap:10px!important;padding:6px 18px!important}' +
    '@media(max-width:700px){.tk-eq{width:56px}.tk-eq .tick-escudo{width:26px;height:26px}.tk-eq b{font-size:9px;max-width:56px}.tick-card{padding:4px 10px!important}}';
  document.head.appendChild(st);
  var tr = document.getElementById('tickerTrack') || document.querySelector('.ticker-track');
  var lbl = document.querySelector('.ticker-label-full') || document.querySelector('.ticker-label span');
  if (lbl) lbl.textContent = FECHA_ACTUAL.titulo;
  var sh = document.querySelector('.ticker-label-short');
  if (sh) sh.textContent = FECHA_ACTUAL.corto;
  if (!tr) return;
  function eq(n){ return '<span class="tk-eq"><img class="tick-escudo" src="'+ESCUDOS[n]+'" alt="'+n+'" onerror="this.style.visibility=\'hidden\'"><b>'+n+'</b></span>'; }
  var html = '';
  FECHA_ACTUAL.partidos.forEach(function(p){
    var pend = p[1] === null;
    var score = pend ? '<span class="tick-score">vs</span>' : '<span class="tick-score">'+p[1]+'<span class="tick-sep">-</span>'+p[2]+'</span>';
    html += '<a class="tick-card" href="futbol-argentino.html#fecha-14">'+eq(p[0])+'<span class="tk-mid">'+score+'<em>'+(pend ? 'Por jugar · '+p[4] : 'Final')+'</em></span>'+eq(p[3])+'</a>';
  });
  (FECHA_ACTUAL.extras || []).forEach(function(p){
    html += '<a class="tick-card" href="futbol-argentino.html">'+eq(p[0])+'<span class="tk-mid"><span class="tick-score">'+p[1]+'<span class="tick-sep">-</span>'+p[2]+'</span><em>Final</em></span>'+eq(p[3])+'</a>';
  });
  var campeon = '<span class="tick-card tick-campeon"><img src="'+ESCUDOS['Boca']+'" class="tick-escudo" alt="Boca"><span class="tick-camp-txt">🏆 BOCA CAMPEÓN CLAUSURA 2026</span></span>';
  var club = '<a class="tick-card tick-club" href="club.html"><span class="tick-club-txt">💛 FEMENINOINFO CLUB · Sumate por $5.000 al mes</span></a>';
  var mitad = html.split('</a>');
  var cortar = Math.ceil((mitad.length - 1) / 2);
  html = campeon + mitad.slice(0, cortar).join('</a>') + '</a>' + club + mitad.slice(cortar).join('</a>');
  st.textContent += '.tick-campeon{background:#f9f64c!important;border-right:0!important}.tick-camp-txt{color:#1b0852;font:800 14px "DM Sans",sans-serif;letter-spacing:.5px;white-space:nowrap}' +
    '.tick-club{background:#4b22a8!important;border-radius:999px;margin:0 18px!important;padding:8px 22px!important;border:1.5px solid #f9f64c}.tick-club-txt{color:#fffb94;font:800 13px "DM Sans",sans-serif;white-space:nowrap;letter-spacing:.4px}';
  tr.innerHTML = html + html;
  // Sección completa en Fútbol Argentino (botón "Ver todo")
  var f = document.getElementById('fechaGrid');
  if (f) {
    var t = document.getElementById('fechaTitulo');
    if (t) t.textContent = FECHA_ACTUAL.titulo.replace('CLAUSURA · ', 'Clausura · ');
    var g = '';
    FECHA_ACTUAL.partidos.forEach(function(p){
      var pend = p[1] === null;
      g += '<div class="fx-card"><div class="fx-eq"><img src="'+ESCUDOS[p[0]]+'" alt="'+p[0]+'"><span>'+p[0]+'</span></div>' +
           '<div class="fx-mid">'+(pend ? 'vs' : p[1]+' - '+p[2])+'<em>'+(pend ? p[4]+' · LPF Play' : 'Final')+'</em></div>' +
           '<div class="fx-eq"><img src="'+ESCUDOS[p[3]]+'" alt="'+p[3]+'"><span>'+p[3]+'</span></div></div>';
    });
    f.innerHTML = g;
  }
})();

// ── Femeninoinfo Club: botón en el menú + cartel al final de cada nota ─────────
(function(){
  function init(){
    var esClub = /club\.html/.test(location.pathname);
    var st = document.createElement('style');
    st.textContent =
      '.nav a.nav-club{background:#f9f64c;color:#1b0852!important;font-weight:800;padding:7px 14px;border-radius:999px;text-decoration:none!important;white-space:nowrap}' +
      '.nav a.nav-club{order:100}.nav a.nav-club:hover{background:#fffb94}' +
      '.nav-mobile a.nav-club{background:#f9f64c;color:#1b0852!important;font-weight:800;text-align:center;border-radius:10px;margin:6px 12px}' +
      '.club-nota{max-width:760px;margin:28px auto;padding:0 16px}' +
      '.club-nota-in{background:linear-gradient(120deg,#2f1280,#4b22a8);border:2px solid #f9f64c;border-radius:16px;padding:22px 24px;display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap}' +
      '.club-nota-tag{display:inline-block;background:#f9f64c;color:#1b0852;font:800 11px "DM Sans",sans-serif;letter-spacing:1.5px;text-transform:uppercase;padding:4px 12px;border-radius:999px;margin-bottom:8px}' +
      '.club-nota-in p{color:#fff;font:700 17px/1.4 "DM Sans",sans-serif;margin:0;max-width:440px}' +
      '.club-nota-in a.club-nota-btn{background:#f9f64c;color:#1b0852;font:800 15px "DM Sans",sans-serif;padding:12px 26px;border-radius:999px;text-decoration:none;white-space:nowrap}' +
      '@media(max-width:600px){.club-nota-in{flex-direction:column;align-items:flex-start}}';
    document.head.appendChild(st);

    // 1) Menú: se achica para que entre todo (el Club va en el cartel flotante; en celular, en el menú)
    st.textContent += '.header .nav a{padding:8px 8px!important;font-size:12px!important;letter-spacing:.4px!important}' +
      '.header .nav a::after{left:8px!important;right:8px!important}' +
      '.header .nav a[href="mundial-2027.html"]{margin-left:8px!important;padding:9px 14px!important}' +
      '.header .nav a.nav-club{padding:9px 16px!important;margin-left:6px!important;font-weight:800!important;letter-spacing:.6px!important;background:#4b22a8!important;color:#fffb94!important;border:2px solid #f9f64c!important;border-radius:999px!important}' +
      '.header .nav a.nav-club{font-size:14px!important;font-weight:900!important;letter-spacing:1.5px!important;padding:10px 22px!important;animation:sumatePulse 1.8s ease-in-out infinite}' +
      '@keyframes sumatePulse{0%,100%{box-shadow:0 0 0 0 rgba(249,246,76,.7);transform:scale(1)}50%{box-shadow:0 0 0 10px rgba(249,246,76,0);transform:scale(1.07)}}' +
      '.header .nav a.nav-club:hover{background:#f9f64c!important;color:#1b0852!important;animation:none}' +
      '.header .nav a.nav-club::after{display:none!important}' +
      '.header-inner{max-width:1360px!important;gap:14px!important;padding:0 16px!important}' +
      '.brand-name{white-space:nowrap}';
    // Menú igual en TODAS las páginas
    var ITEMS = [
      ['libertadores-femenina.html', 'Libertadores'],
      ['futbol-argentino.html', 'Fútbol Argentino'],
      ['seleccion-argentina.html', 'Selección Argentina'],
      ['internacional.html', 'Internacional'],
      ['streaming.html', 'Streaming'],
      ['videos.html', 'Videos'],
      ['mundial-2027.html', 'Mundial 2027']
    ];
    var navEl = document.querySelector('.header .nav');
    var mobEl = document.getElementById('navMobile');
    var activo = '';
    if (navEl) {
      var act = navEl.querySelector('a[style*="e8c552"]');
      if (act) activo = act.getAttribute('href');
      // El buscador pasa afuera del menú, siempre en el mismo lugar
      var lupa = navEl.querySelector('.search-toggle');
      if (lupa) { var hi = navEl.parentNode; hi.insertBefore(lupa, hi.querySelector('.menu-toggle')); }
      var h = '';
      ITEMS.forEach(function(it){
        h += '<a href="' + it[0] + '"' + (it[0] === activo ? ' style="color:#e8c552"' : '') + '>' + it[1] + '</a>';
      });
      h += '<a class="nav-club" href="club.html">SUMATE</a>';
      navEl.innerHTML = h;
    }
    if (mobEl) {
      var hm = '<a class="nav-club" href="club.html" onclick="toggleMenu()">SUMATE</a>';
      ITEMS.forEach(function(it){ hm += '<a href="' + it[0] + '" onclick="toggleMenu()">' + it[1] + '</a>'; });
      hm += '<a class="nav-trabaja" href="#trabaja" onclick="toggleMenu()">Trabajá con nosotros</a>';
      mobEl.innerHTML = hm;
    }

    // Pestañas "Sumate" a los costados de la pantalla (solo pantallas anchas)
    if (!esClub && !document.getElementById('clubLadoIzq')) {
      var ls = document.createElement('style');
      ls.textContent =
        '.club-lado{position:fixed;top:50%;z-index:900;background:#f9f64c;color:#1b0852!important;font:800 13px "DM Sans",sans-serif;letter-spacing:1.5px;text-transform:uppercase;text-decoration:none;padding:14px 10px;writing-mode:vertical-rl;box-shadow:0 6px 20px rgba(0,0,0,.35);transition:padding .2s,background .2s}' +
        '.club-lado:hover{background:#fffb94;padding:14px 14px}' +
        '#clubLadoIzq{left:0;transform:translateY(-50%) rotate(180deg);border-radius:0 10px 10px 0}' +
        '#clubLadoDer{right:0;transform:translateY(-50%);border-radius:10px 0 0 10px}' +
        '@media(max-width:1100px){.club-lado{display:none}}';
      document.head.appendChild(ls);
      ['Izq', 'Der'].forEach(function(l){
        var t = document.createElement('a');
        t.id = 'clubLado' + l; t.className = 'club-lado'; t.href = 'club.html'; t.textContent = '💛 Sumate al Club';
        document.body.appendChild(t);
      });
    }

    // 3) Cartel flotante: aparece al entrar, se cierra con la X y se arrastra
    var cerrado = false;
    try { cerrado = sessionStorage.getItem('clubCerrado') === '1'; } catch (e) {}
    if (!esClub && !cerrado && !document.getElementById('clubFlotante')) {
      var fs = document.createElement('style');
      fs.textContent =
        '#clubFlotante{position:fixed;right:20px;bottom:20px;z-index:9999;width:300px;max-width:calc(100vw - 24px);background:linear-gradient(135deg,#2f1280,#4b22a8);border:2px solid #f9f64c;border-radius:16px;padding:16px 18px 16px;box-shadow:0 14px 40px rgba(0,0,0,.45);font-family:"DM Sans",sans-serif;touch-action:none;cursor:grab;user-select:none;animation:clubEntra .5s ease-out}' +
        '#clubFlotante.arrastrando{cursor:grabbing;opacity:.95}' +
        '@keyframes clubEntra{from{transform:translateY(30px);opacity:0}to{transform:none;opacity:1}}' +
        '#clubFlotante .cf-x{position:absolute;top:6px;right:8px;width:28px;height:28px;border:0;border-radius:50%;background:rgba(255,255,255,.15);color:#fff;font-size:16px;line-height:1;cursor:pointer}' +
        '#clubFlotante .cf-x:hover{background:#f9f64c;color:#1b0852}' +
        '#clubFlotante .cf-tag{display:inline-block;background:#f9f64c;color:#1b0852;font-weight:800;font-size:10px;letter-spacing:1.4px;text-transform:uppercase;padding:3px 10px;border-radius:999px;margin-bottom:8px}' +
        '#clubFlotante p{color:#fff;font-weight:700;font-size:15px;line-height:1.35;margin:0 0 12px;padding-right:18px}' +
        '#clubFlotante a.cf-btn{display:block;text-align:center;background:#f9f64c;color:#1b0852;font-weight:800;font-size:15px;padding:11px 16px;border-radius:999px;text-decoration:none}' +
        '#clubFlotante a.cf-btn:hover{background:#fffb94}';
      document.head.appendChild(fs);
      var f = document.createElement('div');
      f.id = 'clubFlotante';
      f.innerHTML = '<button class="cf-x" aria-label="Cerrar">✕</button><span class="cf-tag">Femeninoinfo Club</span><p>5 luquitas para bancar el fútbol femenino, la cobertura y los vlogs. ¡Copate, sumate!</p><a class="cf-btn" href="club.html">Sumate al Club</a>';
      setTimeout(function(){ document.body.appendChild(f); }, 900);
      f.querySelector('.cf-x').addEventListener('click', function(e){
        e.stopPropagation(); f.remove();
        try { sessionStorage.setItem('clubCerrado', '1'); } catch (er) {}
      });
      // Arrastrar (mouse y dedo)
      var dx = 0, dy = 0, mov = false;
      f.addEventListener('pointerdown', function(e){
        if (e.target.closest('.cf-x') || e.target.closest('.cf-btn')) return;
        var r = f.getBoundingClientRect();
        dx = e.clientX - r.left; dy = e.clientY - r.top; mov = true;
        f.style.right = 'auto'; f.style.bottom = 'auto'; f.style.left = r.left + 'px'; f.style.top = r.top + 'px';
        f.classList.add('arrastrando'); f.setPointerCapture(e.pointerId);
      });
      f.addEventListener('pointermove', function(e){
        if (!mov) return;
        var x = Math.max(0, Math.min(window.innerWidth - f.offsetWidth, e.clientX - dx));
        var y = Math.max(0, Math.min(window.innerHeight - f.offsetHeight, e.clientY - dy));
        f.style.left = x + 'px'; f.style.top = y + 'px';
      });
      function soltar(){ mov = false; f.classList.remove('arrastrando'); }
      f.addEventListener('pointerup', soltar);
      f.addEventListener('pointercancel', soltar);
    }

    // 2) Cartel al final de cada nota (páginas con .art-wrap)
    var art = document.querySelector('.art-wrap');
    if (art && !esClub && !document.querySelector('.club-nota')) {
      var textos = [
        '¿Te gustó esta nota? Ayudanos a seguir yendo a las canchas.',
        'Contamos el fútbol femenino con los pies en la cancha. Sumate al Club.',
        '5 luquitas para bancar el fútbol femenino, la cobertura y los vlogs. ¡Copate!'
      ];
      var n = 0, s = (location.pathname || '');
      for (var i = 0; i < s.length; i++) n += s.charCodeAt(i);
      var box = document.createElement('section');
      box.className = 'club-nota';
      box.innerHTML = '<div class="club-nota-in"><div><span class="club-nota-tag">Femeninoinfo Club</span><p>' + textos[n % textos.length] + '</p></div><a class="club-nota-btn" href="club.html">Sumate al Club</a></div>';
      var ref = document.querySelector('.seguir-leyendo');
      if (ref && ref.parentNode) ref.parentNode.insertBefore(box, ref);
      else art.parentNode.insertBefore(box, art.nextSibling);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

// ── Animación scroll ──────────────────────────────────────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity   = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });
