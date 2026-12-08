export const NAV = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'miembros', label: 'Miembros' },
  { id: 'discografia', label: 'Discografía' },
  { id: 'novedades', label: 'Novedades' },
  { id: 'comunidad', label: 'Comunidad' },
  { id: 'registro', label: 'Únete' },
  { id: 'documentacion', label: 'Proyecto' },
]

export const MEMBERS = [
  { name: 'RM', role: 'Líder · Rapero', hue: 265 },
  { name: 'Jin', role: 'Vocalista', hue: 330 },
  { name: 'SUGA', role: 'Rapero · Productor', hue: 220 },
  { name: 'j-hope', role: 'Rapero · Bailarín principal', hue: 25 },
  { name: 'Jimin', role: 'Vocalista · Bailarín principal', hue: 290 },
  { name: 'V', role: 'Vocalista', hue: 180 },
  { name: 'Jung Kook', role: 'Vocalista principal', hue: 350 },
]

export const ALBUMS = [
  { title: '2 Cool 4 Skool', year: 2013, type: 'Single álbum' },
  { title: 'O!RUL8,2?', year: 2013, type: 'Mini álbum' },
  { title: 'Skool Luv Affair', year: 2014, type: 'Mini álbum' },
  { title: 'Dark & Wild', year: 2014, type: 'Álbum' },
  { title: 'The Most Beautiful Moment in Life Pt.1', year: 2015, type: 'Mini álbum' },
  { title: 'The Most Beautiful Moment in Life Pt.2', year: 2015, type: 'Mini álbum' },
  { title: 'Young Forever', year: 2016, type: 'Recopilatorio' },
  { title: 'Wings', year: 2016, type: 'Álbum' },
  { title: 'You Never Walk Alone', year: 2017, type: 'Álbum' },
  { title: 'Love Yourself: Her', year: 2017, type: 'Mini álbum' },
  { title: 'Love Yourself: Tear', year: 2018, type: 'Álbum' },
  { title: 'Love Yourself: Answer', year: 2018, type: 'Recopilatorio' },
  { title: 'Map of the Soul: Persona', year: 2019, type: 'Mini álbum' },
  { title: 'Map of the Soul: 7', year: 2020, type: 'Álbum' },
  { title: 'BE', year: 2020, type: 'Álbum' },
  { title: 'Proof', year: 2022, type: 'Antología' },
  { title: 'ARIRANG', year: 2026, type: 'Álbum' },
]

export const QUIZ = [
  { q: '¿En qué año debutó BTS?', o: ['2011', '2013', '2015', '2017'], a: 1 },
  { q: '¿Cuántos integrantes tiene BTS?', o: ['5', '6', '7', '8'], a: 2 },
  { q: '¿Cómo se llama el fandom oficial?', o: ['ARMY', 'ONCE', 'BLINK', 'CARAT'], a: 0 },
  { q: '¿Quién es el líder del grupo?', o: ['Jin', 'RM', 'V', 'Jimin'], a: 1 },
  { q: '¿Cómo se titula el quinto álbum de BTS, lanzado en 2026?', o: ['Proof', 'ARIRANG', 'Wings', 'BE'], a: 1 },
  { q: '¿Qué álbum salió en 2020 junto a "Map of the Soul: 7"?', o: ['Wings', 'Tear', 'BE', 'Proof'], a: 2 },
]

export const RF = [
  ['RF-01', 'Navegación por secciones con menú fijo y resaltado de sección activa', 'Alta'],
  ['RF-02', 'Perfiles de los 7 integrantes con ventana modal de detalle', 'Alta'],
  ['RF-03', 'Discografía con búsqueda, filtro por tipo y orden', 'Alta'],
  ['RF-04', 'Cuenta regresiva al aniversario de debut (13 de junio)', 'Media'],
  ['RF-05', 'Quiz interactivo para fans con puntaje', 'Media'],
  ['RF-06', 'Muro de mensajes de la comunidad con persistencia local', 'Media'],
  ['RF-07', 'Modo oscuro / claro configurable y recordado', 'Media'],
  ['RF-08', 'Registro de fans con validación y control de correos duplicados', 'Alta'],
  ['RF-09', 'Panel de administración con login: resumen, gráficos, fans, CRUD de contenido y moderación', 'Alta'],
  ['RF-11', 'Novedades y eventos gestionables desde el panel admin', 'Media'],
  ['RF-12', 'Efectos avanzados: partículas interactivas, contadores animados, máquina de escribir y foco de luz', 'Baja'],
  ['RF-13', 'Gestión de imágenes de integrantes y banner grupal desde el admin, con respaldo visual si falta la foto', 'Media'],
  ['RF-10', 'Exportación de fans a CSV', 'Media'],
]
export const RNF = [
  ['RNF-01', 'Diseño responsive (móvil, tablet y escritorio)', 'Alta'],
  ['RNF-02', 'Rendimiento: carga inicial menor a 2 s (Vite, sin imágenes pesadas)', 'Alta'],
  ['RNF-03', 'Accesibilidad: contraste AA, foco visible, etiquetas ARIA, reduce-motion', 'Alta'],
  ['RNF-04', 'Mantenibilidad: componentes reutilizables y datos separados de la UI', 'Media'],
  ['RNF-05', 'Usabilidad: máximo 2 clics a cualquier sección', 'Media'],
  ['RNF-06', 'Seguridad: acceso admin protegido por sesión y confirmación en borrados (demo sin backend)', 'Media'],
]

export const SITEMAP = [
  ['Inicio', ['Hero + cuenta regresiva', 'Estadísticas', 'CTA comunidad']],
  ['Miembros', ['Tarjetas de 7 integrantes', 'Modal de perfil']],
  ['Discografía', ['Búsqueda', 'Filtro por tipo', 'Orden por año']],
  ['Novedades', ['Agenda de eventos', 'Avisos']],
  ['Comunidad', ['Quiz ARMY', 'Muro de mensajes']],
  ['Únete', ['Formulario de registro', 'Validaciones']],
  ['Proyecto', ['Definición y objetivos', 'Requisitos', 'Sitemap', 'Guía de estilos', 'Estructura del Home']],
  ['Admin', ['Login', 'Resumen', 'Fans', 'Contenido', 'Muro', 'Ajustes']],
]

export const PALETTE = [
  ['Army Violet', '#7C4DFF'], ['Deep Violet', '#5A28CC'], ['Lavanda', '#B69CFF'],
  ['Rosa ARMY', '#FF5FA2'], ['Midnight', '#0B0618'], ['Niebla', '#F5F0FF'],
]

export const NEWS = [
  { id: 10, title: 'ARIRANG: el quinto álbum de BTS', tag: 'Evento', date: '2026-03-20', text: 'Regreso del grupo completo con 14 canciones, su primer álbum de material nuevo desde 2020.' },
  { id: 11, title: 'Gira mundial 2026–2027', tag: 'Evento', date: '2026–2027', text: 'Gira anunciada de 79 fechas en 34 regiones. Consulta las fechas en los canales oficiales.' },
  { id: 1, title: 'Maratón de escucha ARMY', tag: 'Evento', date: '2026-12-05', text: 'Sesión virtual para escuchar toda la discografía en comunidad.' },
  { id: 2, title: 'Torneo de quiz mensual', tag: 'Comunidad', date: '2026-12-12', text: 'Compite con otros fans y demuestra cuánto sabes.' },
  { id: 3, title: 'Mantenimiento del sitio', tag: 'Aviso', date: '2026-12-20', text: 'Actualizaremos el muro y el registro de fans.' },
]
