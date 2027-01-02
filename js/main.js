(() => {
  'use strict';

  // 1. Ayudantes, banderas y tokens de movimiento
  const d = document;
  const html = d.documentElement;
  const $ = (s, c = d) => c.querySelector(s);
  const $$ = (s, c = d) => [...c.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const safe = (fn) => { try { fn(); } catch (e) { console.warn('[gabi]', e); } };

  if (!hasGSAP) {
    html.classList.remove('js');
  } else {
    gsap.registerPlugin(ScrollTrigger);
    if (window.SplitText) gsap.registerPlugin(SplitText);
    ScrollTrigger.config({ ignoreMobileResize: true });
  }

  // Personalidad: Directa, fluida y humana
  const M = {
    ease: 'power3.out',
    easeIO: 'power2.inOut',
    pop: 'back.out(1.15)',
    dur: 0.78,
    stagger: 0.065,
    dist: 24,
    lerp: 0.085,
  };

  // 2. Lenis conectado a ScrollTrigger
  let lenis = null;
  if (hasGSAP && !RM && window.Lenis && M.lerp) {
    lenis = new Lenis({ lerp: M.lerp, smoothWheel: true, wheelMultiplier: 1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // 3. Diccionario bilingüe ES / EN + detección por IP
  const WA = '5491123869607';
  const ES_COUNTRIES = new Set([
    'AR', 'BO', 'CL', 'CO', 'CR', 'CU', 'DO', 'EC', 'SV', 'ES', 'GQ',
    'GT', 'HN', 'MX', 'NI', 'PA', 'PY', 'PE', 'PR', 'UY', 'VE',
  ]);

  const I18N = Object.freeze({
    es: Object.freeze({
      'meta.title': 'Gabriel Salas | IA, orden y sistemas para negocios de servicios',
      'meta.desc': 'Diagnóstico operativo 1 a 1 Lucidez (USD 100) para dueños de negocios de servicios: detectá qué te come el día y qué ordenar primero con criterio, sistemas e IA.',
      'meta.title.lucidez': 'Lucidez | Diagnóstico operativo 1 a 1 (USD 100) — Gabriel Salas',
      'meta.desc.lucidez': 'Diagnóstico operativo 1 a 1 para dueños de negocios de servicios (USD 100): videollamada de diagnóstico, plan escrito accionable y revisión a los 15 días.',
      'meta.title.sistemico': 'Sistémico | Paso 02 · Implementación — Gabriel Salas',
      'meta.desc.sistemico': 'Paso 02 · Implementación ($400 USD base fija). Procesos, datos e IA aplicada para que tu negocio no dependa de tu memoria.',
      'meta.title.creativo': 'Creativo | Archivo creativo y criterio de ejecución — Gabriel Salas',
      'meta.desc.creativo': 'Archivo creativo de Gabriel Salas: proyectos visuales, experimentos personales en navegador, mi sistema, música (Jibril) y recorrido.',
      'nav.skip': 'Ir al contenido principal',
      'nav.home': 'Inicio',
      'nav.lucidez': 'Lucidez',
      'nav.creativo': 'Creativo',
      'nav.theme': 'Día / Noche',
      'nav.menu': 'Menú',
      'nav.close': 'Cerrar',
      'cta.diagnostico': 'Quiero mi diagnóstico',
      'cta.whatsapp': 'Hablemos por WhatsApp',
      'home.eyebrow': 'Diagnóstico 1 a 1 · Para dueños de negocios de servicios',
      'home.h1a': 'Tu negocio no debería frenarse',
      'home.h1b': 'cuando no estás.',
      'home.lead': 'Ayudo a dueños de negocios de servicios a detectar qué les está comiendo el día y qué ordenar primero, combinando criterio operativo, sistemas e inteligencia artificial.',
      'home.photoLabel': 'Gabriel Salas',
      'home.photoHint': 'Espacio reservado para foto real (4:5)',
      'home.lucTitle': 'Qué hacés en el diagnóstico Lucidez',
      'home.l1.title': 'Sesión 1 a 1 por videollamada',
      'home.l1.desc': 'Vamos directo a tu operación real, sin tecnicismos ni teoría genérica, para ubicar los 2 o 3 cuellos de botella que hoy te roban tiempo y foco.',
      'home.l2.title': 'Plan escrito accionable',
      'home.l2.desc': 'Te llevás una hoja de ruta concreta con qué cambiar primero y en qué orden, pensada para ejecutarse en tu semana real —no un documento largo que queda guardado.',
      'home.l3.title': 'Revisión a los 15 días',
      'home.l3.desc': 'Nos volvemos a ver a las dos semanas para revisar qué aplicaste, destrabar lo que frenó la ejecución y ajustar el sistema a tu ritmo.',
      'home.priceLine': 'Inversión: USD 100 · Pago único',
      'home.priceNote': 'Se abona al reservar fecha (transferencia o medios digitales en ARS, USD o cripto).',
      'about.eyebrow': 'Sobre mí',
      'about.title': 'Quién soy',
      'about.p1': 'Soy Gabriel Salas. Durante mucho tiempo trabajé sobrecargado, estresado y al borde del burnout porque no lograba bajar a tierra ni ordenar todo lo que implicaban mis proyectos: con 4 proyectos activos ya sentía que la agenda me reventaba la cabeza.',
      'about.p2': 'Cuando dejé de intentar resolver todo a fuerza de horas y empecé a diseñar sistemas simples apoyados en inteligencia artificial, la ecuación cambió por completo. Hoy manejo entre 4 y 10 proyectos con calma, con mejor criterio para conversar sobre lo importante con cada cliente y con tiempo real para mi vida fuera de la pantalla.',
      'about.p3': 'Ese mismo orden práctico es el que llevo a dueños de negocios de servicios en Lucidez: menos fricción operativa, decisiones más claras y una estructura que no dependa de estar apagando incendios todo el día.',
      'bridge.pre': 'Si querés ver cómo pienso, estructuro y ejecuto proyectos más allá de la consultoría, podés recorrer mi archivo en la pestaña ',
      'bridge.post': '.',
      'cre.eyebrow': 'Archivo creativo',
      'cre.title': 'Archivo creativo y criterio de ejecución',
      'cre.lead': 'Esta sección reúne parte de mi recorrido creativo y proyectos desarrollados. Más allá de lo visual, refleja cómo pienso, resuelvo problemas y bajo ideas complejas a piezas concretas. Es la base de criterio que hoy aplico al orden operativo y a los sistemas para negocios.',
      'cre.testTitle': 'Trabajos realizados en marca y diseño.',
      'cre.closeEyebrow': 'Diagnóstico 1 a 1',
      'cre.closeTitle': '¿Te gustó cómo trabajo y hoy necesitás llevar ese mismo orden a la operación de tu negocio?',
      'sys.eyebrow': 'Mi sistema',
      'sys.title': 'Primero el orden. Después la IA.',
      'sys.reset': 'Vista general',
      'tab.cabeza': '01 · Cabeza',
      'tab.vision': '02 · Visión',
      'tab.pecho': '03 · Pecho',
      'tab.manos': '04 · Manos',
      'tab.piernas': '05 · Piernas',
      'n1.eyebrow': '01 · Cabeza · Criterio',
      'n1.title': 'Pensar antes de modificar',
      'n1.text': 'Si tu negocio es un desorden, la IA solo acelera ese desorden. Primero ordenamos qué vendés, a quién y cómo.',
      'n1.extra1': 'Referencia: ',
      'n2.eyebrow': '02 · Visión · Acompañamiento',
      'n2.title': '¿Realmente entendés lo que usás?',
      'n2.text': 'Miramos dónde perdés horas hoy y qué cosas no entendés, para explicártelo y aplicar lo que sirve, sin vueltas.',
      'n4.eyebrow': '03 · Pecho · Criterio',
      'n4.title': 'Sin careta corporativa',
      'n4.text': 'Lo que aplico salió de mi experiencia en agencias, radio, emprendimientos propios y resolver problemas para dueños de negocios.',
      'n5.eyebrow': '04 · Manos · Ejecución',
      'n5.title': 'Lo cotidiano',
      'n5.text': 'No necesitás 30 herramientas nuevas. Usar Gemini, ChatGPT y Claude todos los días en tareas reales hace una gran diferencia y te abre puertas a seguir aprendiendo y mejorando.',
      'n6.eyebrow': '05 · Piernas · Bases',
      'n6.title': 'Bases antes de automatizar',
      'n6.text': 'Si el equipo está mal parado, correr más no sirve. Ordenamos cómo atendés y vendés; después automatizamos.',
      'proj.eyebrow': 'Proyectos y archivo',
      'proj.title': 'Exploraciones personales y trabajos publicados.',
      'proj.behance': 'Portfolio completo',
      'port.eyebrow': 'Archivo visual · Behance',
      'port.desc': 'Identidades de marca, dirección de arte, diseño editorial y piezas seleccionadas.',
      'port.cta': 'Explorar en Behance ↗',
      'exp.kicker': 'Laboratorio personal · 3 piezas interactivas',
      'exp.summary': 'Mis Experimentos',
      'exp.sub': 'Experimentos personales hechos para explorar datos públicos, síntesis visual y edición en el navegador.',
      'exp.pill': 'Ver archivo',
      'exp.tag1': 'Monitor en vivo',
      'exp.t1': 'Monitor Río Paraguay',
      'exp.d1': 'Monitor del nivel del río Paraguay en Formosa y alertas de crecida con datos oficiales.',
      'exp.b1': 'Ver experimento ↗',
      'exp.tag2': 'Sintetizador visual',
      'exp.t2': 'Omniesfera',
      'exp.d2': 'Sintetizador visual en el navegador con capas en tiempo real, tramas y exportación en HD.',
      'exp.b2': 'Ver experimento ↗',
      'exp.tag3': 'Editor visual',
      'exp.t3': 'Cianotipia',
      'exp.d3': 'Aplicá tramados a tus imágenes directo en el navegador, sin subir archivos.',
      'exp.b3': 'Ver experimento ↗',
      'p2.tag': 'Música electrónica',
      'p2.title': 'Jibril',
      'p2.desc': 'Trap y electrónica. Mi laboratorio de sonido y ritmo.',
      'p2.visit': 'Escuchar en SoundCloud',
      'music.eyebrow': 'Música',
      'music.title': 'Jibril · Laboratorio de sonido.',
      'story.eyebrow': 'Historia',
      'story.title': 'DESDE PEQUEÑO',
      'story.p1': 'Soy Gabriel. De chico me compraron muchos libros y enciclopedias, por ende leía mucho y más adelante me hice autodidacta. Arranqué trabajando en pequeñas cosas, trabajos con los que no conectaba (pero aprendía mucho) y fui escalando.',
      'story.p2': 'Trabajé 8 años en radio / streaming, luego en agencias de branding internacionales, así que vi cuáles son las estrategias que funcionan para grandes públicos. Todo eso me llevó a aprender que casi ningún equipo falla por falta de ganas: fallan por desorden.',
      'test.eyebrow': 'Recomendaciones · Archivo creativo',
      'test.viewShot': 'Ver captura real',
      'test2.quote': '“Siempre fue diligente, atento, profesional y dispuesto a dar la milla extra. Se reunió desde el día uno, nos explicó el cuaderno de marca, acogió a Garumar con mucho cariño y entendió a la perfección todo lo que queríamos comunicar. Tiene un talento extraordinario en diseño gráfico, UX/UI y herramientas de IA y web.”',
      'test2.author': 'Gabriel Jiménez',
      'test2.meta': 'Garumar · Identidad, UX/UI y tienda online',
      'test.quote': '“Trabajar con Gabriel fue una experiencia muy linda. Aparte de tener toda su predisposición para cualquier duda, estuvo en todos los detalles de la marca que quería crear. Excelente persona y profesional.”',
      'test.author': 'Micaela Aponte',
      'test.date': 'Cómica y Saludable · Branding e Identidad + Estrategia RSS',
      'luc.eyebrow': 'Lucidez · Diagnóstico operativo 1 a 1',
      'luc.h1': 'Claridad operativa para dejar de ser el cuello de botella de tu negocio.',
      'luc.lead': 'Un diagnóstico directo para dueños de negocios de servicios que facturan y tienen movimiento, pero sienten que el día se les va en resolver urgencias y sostener todo a mano.',
      'luc.how.eyebrow': 'Cómo funciona',
      'luc.how.title': 'Tres instancias concretas, sin relleno.',
      'luc.s1.title': 'Sesión 1 a 1 por videollamada',
      'luc.s1.desc': 'Mapeamos cómo entra el trabajo, dónde se traba tu semana y qué tareas hoy dependen innecesariamente de vos. Sin relleno ni jerga técnica.',
      'luc.s2.title': 'Plan escrito con prioridades reales',
      'luc.s2.desc': 'Recibís un documento claro y breve con el diagnóstico de tus fugas de tiempo y los primeros cambios concretos ordenados por impacto, para que puedas empezar a aplicar esa misma semana.',
      'luc.s3.title': 'Revisión a los 15 días',
      'luc.s3.desc': 'Una segunda instancia de control para medir qué funcionó, destrabar cualquier obstáculo en la implementación y asegurarnos de que el orden no quede solo en papel.',
      'luc.fit.eyebrow': 'Criterio antes de empezar',
      'luc.fit.title': 'Para quién es / Para quién no es',
      'luc.fit.yesLabel': 'Es para vos si',
      'luc.fit.y1': 'Dirigís un negocio de servicios (solo o con un equipo chico) y sentís que si frenás un día, la operación se traba.',
      'luc.fit.y2': 'Tenés trabajo y clientes, pero te falta orden, criterio de priorización y sistemas simples para recuperar tiempo y cabeza.',
      'luc.fit.y3': 'Querés usar IA y orden operativo de forma práctica, adaptada a tu realidad.',
      'luc.fit.noLabel': 'No es para vos si',
      'luc.fit.n1': 'Buscás una herramienta mágica o automatizaciones complejas sin revisar primero cómo funciona tu negocio.',
      'luc.fit.n2': 'Querés un informe teórico largo que nadie va a leer ni aplicar.',
      'luc.terms.eyebrow': 'Inversión y reserva',
      'luc.terms.title': 'Diagnóstico Lucidez (1 a 1)',
      'luc.t0.dt': 'Qué incluye',
      'luc.t0.dd': 'Videollamada de diagnóstico + Plan escrito accionable + Revisión a los 15 días.',
      'luc.t1.dt': 'Inversión',
      'luc.t1.note': '(pago único · se abona al reservar fecha).',
      'luc.t4.dt': 'Formato y pago',
      'luc.t4.dd': 'Coordinamos día, horario y medio de pago (transferencia o medios digitales en ARS, USD o cripto) directo por WhatsApp.',
      'faq.eyebrow': 'Preguntas frecuentes',
      'faq.title': 'Dudas comunes antes de reservar.',
      'faq.q1': '¿Cómo se aplica inteligencia artificial en un negocio sin volverse loco con herramientas?',
      'faq.a1': 'Primero ordenamos las tareas que te frenan hoy y recién ahí elegimos herramientas reales —como Gemini, ChatGPT o Claude— para que uses o sumes a tu sistema, sin sumar suscripciones innecesarias que no te van a hacer falta en el punto donde te encontrás hoy.',
      'faq.q2': '¿Necesito saber de programación o tecnología para hacer Lucidez?',
      'faq.a2': 'No. Está pensado para dueños de negocios de servicios que quieren orden práctico y criterio en criollo, no jerga técnica.',
      'faq.q3': '¿Cómo funciona la sesión y qué me llevo exactamente?',
      'faq.a3': 'Nos reunimos 1 a 1 por videollamada para revisar tu operación real. Te llevás un plan escrito claro con qué cambios priorizar esa misma semana y una revisión a los 15 días para destrabar cualquier freno.',
      'faq.q4': '¿Cómo se reserva fecha y cómo se paga?',
      'faq.a4': 'Me escribís por WhatsApp, coordinamos día y horario, y el pago único de USD 100 se realiza al reservar (transferencia o medios digitales en ARS, USD o cripto).',
      'faq.q5': '¿Después del diagnóstico estoy obligado a contratar algo más?',
      'faq.a5': 'Para nada. El plan es 100% tuyo sin ataduras: lo podés aplicar por tu cuenta con tu equipo o, si querés seguir trabajando juntos más adelante, lo charlamos después.',
      'sis.eyebrow': 'Paso 02 · Implementación',
      'sis.lead': 'Si tu negocio funciona solo cuando vos estás encima recordando todo, es momento de armar un sistema.',
      'sis.heroCta': 'Hablemos por WhatsApp',
      'sis.obj.eyebrow': 'El objetivo',
      'sis.obj.title': 'Que el negocio corra sin depender de tu memoria.',
      'sis.obj.desc': 'Llegaste a vender bien a fuerza de voluntad, pero hoy tu techo no son las ventas: es el cansancio. Armo e instalo los procesos, los datos ordenados y la IA que tu negocio necesita para atender, vender y operar sin que todo pase por vos.',
      'sis.how.eyebrow': 'Cómo lo armamos',
      'sis.how.title': 'Cómo lo armamos',
      'sis.s1.title': 'Base obligatoria (Lucidez)',
      'sis.s1.desc': 'No automatizo el caos. Partimos siempre del diagnóstico claro.',
      'sis.s2.title': 'Procesos a medida',
      'sis.s2.desc': 'Armamos tus flujos diarios de trabajo, reglas claras y toda la información centralizada en un solo lugar.',
      'sis.s3.title': 'IA donde sirve',
      'sis.s3.desc': 'Conectamos Gemini, ChatGPT, Claude y automatizaciones solo en las tareas repetitivas donde de verdad te ahorran horas.',
      'sis.res.eyebrow': 'Qué te queda funcionando',
      'sis.res.title': 'Operación ordenada y andando.',
      'sis.r1.title': 'Semana 1 — Primer problema resuelto',
      'sis.r1.desc': 'Agarramos la tarea más pesada que hoy depende 100% de vos y la dejamos ordenada y andando.',
      'sis.r2.title': 'Sistema llave en mano',
      'sis.r2.desc': 'Todo armado, conectado y funcionando para liberarte horas todas las semanas.',
      'sis.r3.title': 'Guías simples',
      'sis.r3.desc': 'Todo explicado en criollo para que vos o tu equipo lo operen sin depender de mí.',
      'sis.terms.eyebrow': 'Condiciones e inversión',
      'sis.terms.title': 'Condiciones e inversión.',
      'sis.t1.dt': 'Requisito',
      'sis.t1.dd': 'Haber pasado por Lucidez o tener un negocio activo con operación validada.',
      'sis.t2.dt': 'Honorarios de implementación',
      'sis.t2.note': '(base fija).',
      'sis.t3.dt': 'Crédito a favor',
      'sis.t3.dd': 'Si venís de Lucidez dentro de los 15 días, se descuentan los USD 100 completos.',
      'sis.t4.dt': 'Herramientas externas',
      'sis.t4.dd': 'El valor cubre mi trabajo de armado e integración. Las suscripciones pagas que elija usar tu negocio (ChatGPT, Claude, Notion, Make, Google Workspace, etc.) van por cuenta del cliente.',
      'sis.t5.dt': 'Rango total estimado',
      'sis.t5.dd': 'Según las herramientas pagas que sumes, el total (implementación + licencias) suele quedar entre $400 y $700 USD.',
      'sis.cta': 'Hablemos por WhatsApp',
      'sis.next': 'Ver Paso 01: Lucidez',
      'foot.tagline': 'Gabriel Salas · IA, orden y sistemas',
      'foot.location': '© 2026 · Formosa, Argentina',
      'foot.top': 'Volver arriba',
      'wa.reserva': 'Hola Gabi, vi tu web y quiero reservar mi diagnóstico Lucidez (USD 100) para ordenar mi negocio de servicios.',
      'wa.consulta': 'Hola Gabi, vi tu web y quiero hacerte una consulta sobre el diagnóstico Lucidez para mi negocio de servicios.',
      'wa.sistemico': 'Hola Gabriel, quiero conocer Sistémico y evaluar cómo mejorar la operación de mi negocio.',
      'wa.sistemicoOferta': 'Hola Gabi, revisé Sistémico en tu web. Mi negocio ya vende y quiero conversar para implementarlo.',
    }),
    en: Object.freeze({
      'meta.title': 'Gabriel Salas | AI, Order & Systems for Service Businesses',
      'meta.desc': '1-on-1 Lucidez operational diagnosis (USD 100) for service business owners: spot what eats up your day and what to organize first with systems and practical AI.',
      'meta.title.lucidez': 'Lucidez | 1-on-1 Operational Diagnosis (USD 100) — Gabriel Salas',
      'meta.desc.lucidez': '1-on-1 operational diagnosis for service business owners (USD 100): diagnosis video call, actionable written plan, and 15-day check-in.',
      'meta.title.sistemico': 'Sistémico | Step 02 · Implementation — Gabriel Salas',
      'meta.desc.sistemico': 'Step 02 · Implementation ($400 USD flat fee). Workflows, structured data, and practical AI so your business runs cleanly.',
      'meta.title.creativo': 'Creative | Creative Archive & Execution Craft — Gabriel Salas',
      'meta.desc.creativo': 'Gabriel Salas creative archive: visual projects, personal browser experiments, my 5-node system, music (Jibril), and background.',
      'nav.skip': 'Skip to main content',
      'nav.home': 'Home',
      'nav.lucidez': 'Lucidez',
      'nav.creativo': 'Creative',
      'nav.theme': 'Day / Night',
      'nav.menu': 'Menu',
      'nav.close': 'Close',
      'cta.diagnostico': 'Get my diagnosis',
      'cta.whatsapp': 'Chat on WhatsApp',
      'home.eyebrow': '1-on-1 Diagnosis · For service business owners',
      'home.h1a': 'Your business shouldn’t stall',
      'home.h1b': 'when you’re not there.',
      'home.lead': 'I help service business owners spot what is eating up their day and what to organize first, combining operational judgment, simple systems, and AI.',
      'home.photoLabel': 'Gabriel Salas',
      'home.photoHint': 'Reserved frame for real portrait (4:5)',
      'home.lucTitle': 'What you do in the Lucidez diagnosis',
      'home.l1.title': '1-on-1 video call',
      'home.l1.desc': 'We look straight at your real operation—no jargon or generic theory—to isolate the 2 or 3 bottlenecks stealing your time and focus.',
      'home.l2.title': 'Actionable written plan',
      'home.l2.desc': 'You walk away with a clear roadmap of what to change first and in what order, built for your real week—not a bloated report that collects dust.',
      'home.l3.title': '15-day check-in',
      'home.l3.desc': 'We meet again two weeks later to review what you applied, unblock anything that slowed execution, and tune the system to your pace.',
      'home.priceLine': 'Investment: USD 100 · One-time fee',
      'home.priceNote': 'Paid upon booking (bank transfer or digital payment in ARS, USD, or crypto).',
      'about.eyebrow': 'About me',
      'about.title': 'Who I am',
      'about.p1': 'I’m Gabriel Salas. For a long time I worked overloaded, stressed, and close to burnout because I couldn’t ground or organize everything my projects demanded: with just 4 active projects, my calendar already felt overwhelming.',
      'about.p2': 'When I stopped trying to brute-force everything with more hours and started designing simple systems backed by AI, the equation flipped. Today I handle 4 to 10 projects calmly, with sharper judgment for what actually matters with each client, and real time for life off-screen.',
      'about.p3': 'That same practical order is what I bring to service business owners in Lucidez: less operational friction, clearer decisions, and a structure that doesn’t rely on putting out fires all day.',
      'bridge.pre': 'If you want to see how I think, structure, and execute beyond consulting, you can browse my archive in the ',
      'bridge.post': ' tab.',
      'cre.eyebrow': 'Creative archive',
      'cre.title': 'Creative archive & execution craft',
      'cre.lead': 'This section gathers part of my creative background and shipped projects. Beyond the visuals, it shows how I think, solve problems, and turn complex ideas into concrete work. That same judgment now powers my operational order and business systems work.',
      'cre.testTitle': 'Past brand & design collaborations.',
      'cre.closeEyebrow': '1-on-1 Diagnosis',
      'cre.closeTitle': 'Liked how I work and need that same order in your business operations today?',
      'sys.eyebrow': 'My system',
      'sys.title': 'Order first. AI second.',
      'sys.reset': 'Full view',
      'tab.cabeza': '01 · Head',
      'tab.vision': '02 · Vision',
      'tab.pecho': '03 · Chest',
      'tab.manos': '04 · Hands',
      'tab.piernas': '05 · Legs',
      'n1.eyebrow': '01 · Head · Judgment',
      'n1.title': 'Think before changing things',
      'n1.text': 'If your business is in disorder, AI only speeds up that disorder. First we define what you sell, to whom, and how.',
      'n1.extra1': 'Reference: ',
      'n2.eyebrow': '02 · Vision · Guidance',
      'n2.title': 'Do you really understand what you use?',
      'n2.text': 'We look at where you lose hours today and what feels unclear, so I can walk you through it and apply what works—no fluff.',
      'n4.eyebrow': '03 · Chest · Mindset',
      'n4.title': 'Zero corporate fluff',
      'n4.text': 'What I apply comes from my experience in agencies, radio, my own ventures, and solving problems for business owners.',
      'n5.eyebrow': '04 · Hands · Execution',
      'n5.title': 'Everyday practice',
      'n5.text': 'You don’t need 30 new tools. Using Gemini, ChatGPT, and Claude daily on real work makes a real difference and opens the door to keep learning and improving.',
      'n6.eyebrow': '05 · Legs · Foundation',
      'n6.title': 'Foundation before automating',
      'n6.text': 'If the team is out of place, running harder fails. We fix service and sales first; then automate.',
      'proj.eyebrow': 'Projects & archive',
      'proj.title': 'Personal explorations and published work.',
      'proj.behance': 'Full portfolio',
      'port.eyebrow': 'Visual archive · Behance',
      'port.desc': 'Brand identities, art direction, editorial layouts, and selected visual work.',
      'port.cta': 'Explore on Behance ↗',
      'exp.kicker': 'Personal lab · 3 interactive pieces',
      'exp.summary': 'My Experiments',
      'exp.sub': 'Personal browser experiments built to explore public data, visual synthesis, and local image editing.',
      'exp.pill': 'View archive',
      'exp.tag1': 'Live monitor',
      'exp.t1': 'Paraguay River Monitor',
      'exp.d1': 'Monitor of the Paraguay River level in Formosa and flood alerts with official data.',
      'exp.b1': 'View experiment ↗',
      'exp.tag2': 'Visual synth',
      'exp.t2': 'Omniesfera',
      'exp.d2': 'Browser-based visual synthesizer with real-time layers, pattern modes, and HD export.',
      'exp.b2': 'View experiment ↗',
      'exp.tag3': 'Visual editor',
      'exp.t3': 'Cianotipia',
      'exp.d3': 'Apply dithering effects to your images directly in the browser with zero uploads.',
      'exp.b3': 'View experiment ↗',
      'p2.tag': 'Electronic music',
      'p2.title': 'Jibril',
      'p2.desc': 'Trap & electronic music. My sound and rhythm lab.',
      'p2.visit': 'Listen on SoundCloud',
      'music.eyebrow': 'Music',
      'music.title': 'Jibril · Sound lab.',
      'story.eyebrow': 'Story',
      'story.title': 'SINCE EARLY ON',
      'story.p1': 'I’m Gabriel. Growing up I had plenty of books and encyclopedias, so I read constantly and later became self-taught. I started with small jobs I didn’t really connect with (yet learned a lot from) and kept leveling up.',
      'story.p2': 'I spent 8 years in radio / streaming and then worked in international branding agencies, so I saw which strategies work for large audiences. All of that taught me almost no team fails from lack of drive—they fail from disorder.',
      'test.eyebrow': 'Recommendations · Creative archive',
      'test.viewShot': 'View original screenshot',
      'test2.quote': '“He was always diligent, attentive, professional, and willing to go the extra mile. He met from day one, walked us through the brand book, embraced Garumar with real care, and understood everything we wanted to communicate. Extraordinary talent in graphic design, UX/UI, AI tools, and web.”',
      'test2.author': 'Gabriel Jiménez',
      'test2.meta': 'Garumar · Brand identity, UX/UI & online store',
      'test.quote': '“Working with Gabriel was a great experience. Beyond always being ready to answer any question, he cared about every detail of the brand I wanted to build. Great person and true professional.”',
      'test.author': 'Micaela Aponte',
      'test.date': 'Cómica y Saludable · Branding & Identity + RSS Strategy',
      'luc.eyebrow': 'Lucidez · 1-on-1 Operational Diagnosis',
      'luc.h1': 'Operational clarity so you stop being the bottleneck of your business.',
      'luc.lead': 'A direct diagnosis for service business owners who already have clients and revenue, yet feel every day vanishes into urgencies and manual work.',
      'luc.how.eyebrow': 'How it works',
      'luc.how.title': 'Three concrete stages, zero fluff.',
      'luc.s1.title': '1-on-1 video call',
      'luc.s1.desc': 'We map how work enters, where your week stalls, and which tasks unnecessarily depend on you. Zero filler or tech jargon.',
      'luc.s2.title': 'Written plan with real priorities',
      'luc.s2.desc': 'You get a concise, clear document outlining your time leaks and first high-impact fixes in order, ready to apply that same week.',
      'luc.s3.title': '15-day check-in',
      'luc.s3.desc': 'A follow-up checkpoint to measure what worked, unblock execution hurdles, and ensure order sticks beyond paper.',
      'luc.fit.eyebrow': 'Fit before starting',
      'luc.fit.title': 'Who it’s for / Who it’s not for',
      'luc.fit.yesLabel': 'For you if',
      'luc.fit.y1': 'You run a service business (solo or with a small team) and feel operations stall if you step away for a day.',
      'luc.fit.y2': 'You have active clients and demand, yet lack order, prioritization judgment, and simple systems to reclaim your time and headspace.',
      'luc.fit.y3': 'You want practical AI and operational order adapted to your actual workflow.',
      'luc.fit.noLabel': 'Not for you if',
      'luc.fit.n1': 'You are looking for a magic tool or complex automations before auditing how your business actually runs.',
      'luc.fit.n2': 'You want a long theoretical report nobody will read or execute.',
      'luc.terms.eyebrow': 'Investment & booking',
      'luc.terms.title': 'Lucidez Diagnosis (1-on-1)',
      'luc.t0.dt': 'Includes',
      'luc.t0.dd': 'Diagnosis video call + Actionable written plan + 15-day check-in.',
      'luc.t1.dt': 'Investment',
      'luc.t1.note': '(one-time fee · paid upon booking).',
      'luc.t4.dt': 'Format & payment',
      'luc.t4.dd': 'We coordinate day, time, and payment method (bank transfer or digital payment in ARS, USD, or crypto) directly on WhatsApp.',
      'faq.eyebrow': 'FAQ',
      'faq.title': 'Common questions before booking.',
      'faq.q1': 'How do you apply AI to a business without getting overwhelmed by tools?',
      'faq.a1': 'First we sort out the tasks slowing you down today, and only then we pick real tools—like Gemini, ChatGPT, or Claude—to add to your system, without piling up unnecessary subscriptions you don’t need at the stage you’re at right now.',
      'faq.q2': 'Do I need technical or coding skills to do Lucidez?',
      'faq.a2': 'No. It is built for service business owners who want practical order and plain-language judgment, not tech jargon.',
      'faq.q3': 'How does the session work and what exactly do I walk away with?',
      'faq.a3': 'We meet 1-on-1 over video call to audit your real operation. You leave with a clear written plan of what changes to prioritize that same week and a 15-day check-in to remove bottlenecks.',
      'faq.q4': 'How do I book a slot and pay?',
      'faq.a4': 'Message me on WhatsApp, we pick a day and time, and the one-time USD 100 fee is paid upon booking (bank transfer or digital payment in ARS, USD, or crypto).',
      'faq.q5': 'Am I locked into buying anything else after the diagnosis?',
      'faq.a5': 'Not at all. The roadmap is 100% yours with zero strings attached: run it with your own team or, if you want to keep working together later, we talk then.',
      'sis.eyebrow': 'Step 02 · Implementation',
      'sis.lead': 'If your business only works when you are watching every detail and remembering everything, it is time to build a system.',
      'sis.heroCta': 'Chat on WhatsApp',
      'sis.obj.eyebrow': 'The goal',
      'sis.obj.title': 'A business that runs without depending on your memory.',
      'sis.obj.desc': 'You built sales through sheer willpower, yet your ceiling now is exhaustion. I design and install the processes, organized data, and practical AI your business needs to serve clients, sell, and run without everything going through you.',
      'sis.how.eyebrow': 'How we build it',
      'sis.how.title': 'Built on solid ground.',
      'sis.s1.title': 'Mandatory foundation (Lucidez)',
      'sis.s1.desc': 'I never automate chaos. We always start from a clear diagnosis.',
      'sis.s2.title': 'Tailored workflows',
      'sis.s2.desc': 'We set up daily operations, clear rules, and centralized information in one place.',
      'sis.s3.title': 'AI where it counts',
      'sis.s3.desc': 'We connect Gemini, ChatGPT, Claude, and automations strictly on repetitive tasks that actually save hours.',
      'sis.res.eyebrow': 'What stays running',
      'sis.res.title': 'Organized operation, live.',
      'sis.r1.title': 'Week 1 — First bottleneck solved',
      'sis.r1.desc': 'We take the heaviest daily task currently 100% on your shoulders and leave it structured and running.',
      'sis.r2.title': 'Turnkey system',
      'sis.r2.desc': 'Built, connected, and running to free up hours every week.',
      'sis.r3.title': 'Plain-language guides',
      'sis.r3.desc': 'Documented clearly so you or your team operate without depending on me.',
      'sis.terms.eyebrow': 'Scope & investment',
      'sis.terms.title': 'Terms & pricing.',
      'sis.t1.dt': 'Requirement',
      'sis.t1.dd': 'Completed Lucidez or an active business with validated daily operations.',
      'sis.t2.dt': 'Implementation fee',
      'sis.t2.note': '(flat base fee).',
      'sis.t3.dt': 'Financial credit',
      'sis.t3.dd': 'If you come from Lucidez within 15 days, the full USD 100 is credited.',
      'sis.t4.dt': 'External software',
      'sis.t4.dd': 'This covers my design and integration work. Paid subscriptions your business chooses (ChatGPT, Claude, Notion, Make, Google Workspace, etc.) are covered by the client.',
      'sis.t5.dt': 'Estimated total range',
      'sis.t5.dd': 'Depending on which paid tools you add, total cost (implementation + licenses) usually lands between $400 and $700 USD.',
      'sis.cta': 'Chat on WhatsApp',
      'sis.next': 'See Step 01: Lucidez',
      'foot.tagline': 'Gabriel Salas · AI, order & systems',
      'foot.location': '© 2026 · Formosa, Argentina',
      'foot.top': 'Back to top',
      'wa.reserva': 'Hi Gabi, I saw your site and want to book my Lucidez diagnosis (USD 100) to organize my service business.',
      'wa.consulta': 'Hi Gabi, I saw your site and have a question about the Lucidez diagnosis for my service business.',
      'wa.sistemico': 'Hi Gabriel, I want to learn about Sistémico and how to improve my business operations.',
      'wa.sistemicoOferta': 'Hi Gabi, I reviewed Sistémico on your site. My business is active and I want to chat about implementing it.',
    }),
  });

  let currentLang = 'es';
  const splitInstances = new Map();

  // Declarative 5-node metadata (with ES/EN preview hooks)
  const NODES = Object.freeze({
    cabeza: {
      pose: 'cabeza',
      zone: { es: '01 · Cabeza', en: '01 · Head' },
      hook: { es: 'Pensar antes de modificar', en: 'Think before changing things' },
      origin: '50% 15%',
      mobileTransform: 'scale(1.06)',
      desktopTransform: 'scale(1.16)',
    },
    vision: {
      pose: 'cabeza',
      zone: { es: '02 · Visión', en: '02 · Vision' },
      hook: { es: '¿Realmente entendés lo que usás?', en: 'Do you really understand what you use?' },
      origin: '50% 18%',
      mobileTransform: 'scale(1.06)',
      desktopTransform: 'scale(1.16)',
    },
    pecho: {
      pose: 'pecho',
      zone: { es: '03 · Pecho', en: '03 · Chest' },
      hook: { es: 'Sin careta corporativa', en: 'Zero corporate fluff' },
      origin: '50% 42%',
      mobileTransform: 'scale(1.05)',
      desktopTransform: 'scale(1.1)',
    },
    manos: {
      pose: 'pecho',
      zone: { es: '04 · Manos', en: '04 · Hands' },
      hook: { es: 'Lo cotidiano', en: 'Everyday practice' },
      origin: '50% 48%',
      mobileTransform: 'scale(1.05)',
      desktopTransform: 'scale(1.08)',
    },
    piernas: {
      pose: 'piernas',
      zone: { es: '05 · Piernas', en: '05 · Legs' },
      hook: { es: 'Bases antes de automatizar', en: 'Foundation before automating' },
      origin: '50% 78%',
      mobileTransform: 'scale(1.06)',
      desktopTransform: 'scale(1.04)',
    },
  });

  const applyLanguage = (lang, save) => {
    const targetLang = lang === 'en' ? 'en' : 'es';
    currentLang = targetLang;
    const dict = I18N[targetLang];
    html.lang = targetLang === 'en' ? 'en' : 'es-AR';
    const pageKey = d.body && d.body.dataset ? d.body.dataset.page : '';
    d.title = (pageKey && dict['meta.title.' + pageKey]) || dict['meta.title'];
    const metaDesc = $('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', (pageKey && dict['meta.desc.' + pageKey]) || dict['meta.desc']);

    // Revertir SplitText antes de cambiar texto de títulos divididos
    splitInstances.forEach((inst) => {
      try { inst.revert(); } catch (e) { /* ignorar */ }
    });
    splitInstances.clear();

    $$('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    $$('[data-i18n-roll]').forEach((el) => {
      const k = el.dataset.i18nRoll;
      if (dict[k] !== undefined) {
        el.textContent = dict[k];
        el.setAttribute('data-text', dict[k]);
      }
    });
    $$('[data-i18n-wa]').forEach((a) => {
      const k = a.dataset.i18nWa;
      if (dict[k] !== undefined) {
        a.dataset.wa = dict[k];
        a.href = `https://wa.me/${WA}?text=${encodeURIComponent(dict[k])}`;
      }
    });
    $$('[data-i18n-aria]').forEach((el) => {
      const k = el.dataset.i18nAria;
      if (dict[k] !== undefined) el.setAttribute('aria-label', dict[k]);
    });

    const langBtn = $('#langToggle');
    const langLabel = $('[data-lang-label]');
    if (langBtn) {
      langBtn.setAttribute(
        'aria-label',
        targetLang === 'es'
          ? 'ES / EN — Switch language to English'
          : 'EN / ES — Cambiar idioma a español'
      );
    }
    if (langLabel) {
      langLabel.textContent = targetLang === 'es' ? 'ES / EN' : 'EN / ES';
    }

    // Sincronizar botón de menú si está abierto o cerrado
    const menuBtn = $('#menuToggle');
    const menu = $('#mobileMenu');
    if (menuBtn && menu) {
      menuBtn.textContent = menu.hidden ? dict['nav.menu'] : dict['nav.close'];
    }

    if (save) {
      try { localStorage.setItem('gs-lang', targetLang); } catch (e) { /* modo privado */ }
    }

    if (hasGSAP) {
      safe(() => {
        if (window.ScrollTrigger) ScrollTrigger.refresh();
      });
    }
  };

  // Inicialización de idioma: localStorage -> navigator.language -> IP (solo en http/https)
  safe(() => {
    let savedLang = null;
    try {
      const rawLang = localStorage.getItem('gs-lang');
      if (rawLang === 'es' || rawLang === 'en') savedLang = rawLang;
    } catch (e) { /* sin almacenamiento */ }

    const navLang = (navigator.language || 'es').toLowerCase().startsWith('es') ? 'es' : 'en';
    const initialLang = savedLang || navLang;
    applyLanguage(initialLang, false);

    const langBtn = $('#langToggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        applyLanguage(currentLang === 'es' ? 'en' : 'es', true);
      });
    }

    // Detección automática por IP solo cuando corre publicado en http/https y sin preferencia previa
    if (!savedLang && /^https?:$/i.test(window.location.protocol) && typeof window.fetch === 'function') {
      const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timer = ctrl ? setTimeout(() => ctrl.abort(), 2200) : null;
      fetch('https://api.country.is/', {
        signal: ctrl ? ctrl.signal : undefined,
        credentials: 'omit',
        mode: 'cors',
        referrerPolicy: 'no-referrer',
      })
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (!data || typeof data.country !== 'string') return;
          const code = data.country.trim().toUpperCase();
          if (!/^[A-Z]{2}$/.test(code)) return;
          const detected = ES_COUNTRIES.has(code) ? 'es' : 'en';
          if (detected !== currentLang) applyLanguage(detected, false);
        })
        .catch(() => { /* respaldo silencioso a navigator.language */ })
        .finally(() => { if (timer) clearTimeout(timer); });
    }
  });

  // 3a. Asegurar enlace de WhatsApp codificado si algún botón no tuviera data-i18n-wa
  safe(() => {
    const cleanPhone = /^\d{8,15}$/.test(WA) ? WA : '';
    if (!cleanPhone) return;
    $$('[data-wa]').forEach((a) => {
      const msg = String(a.dataset.wa || '').slice(0, 400);
      a.href = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`;
    });
  });

  // 3b. Selector Modo Noche (por defecto) / Modo Día
  safe(() => {
    const btn = $('#themeToggle');
    const metaTheme = $('meta[name="theme-color"]');
    if (!btn) return;
    const apply = (light, save) => {
      html.setAttribute('data-theme', light ? 'light' : 'dark');
      btn.setAttribute('aria-pressed', String(light));
      if (metaTheme) metaTheme.setAttribute('content', light ? '#F4F3EF' : '#0B0B0E');
      if (save) {
        try { localStorage.setItem('gs-theme', light ? 'light' : 'dark'); } catch (e) { /* modo privado */ }
      }
    };
    let saved = null;
    try { saved = localStorage.getItem('gs-theme'); } catch (e) { /* sin almacenamiento */ }
    if (saved === 'light') apply(true, false);
    btn.addEventListener('click', () => {
      const isLight = html.getAttribute('data-theme') === 'light';
      apply(!isLight, true);
    });
  });

  // 3c. Enlaces internos suaves
  const scrollToEl = (el, instant) => {
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -74, duration: instant ? 0 : 1.15, immediate: !!instant });
    else el.scrollIntoView({ behavior: RM || instant ? 'auto' : 'smooth' });
  };
  safe(() => {
    d.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const hash = a.getAttribute('href');
      const el = hash.length > 1 && d.getElementById(hash.slice(1));
      if (!el) return;
      e.preventDefault();
      scrollToEl(el);
      history.replaceState(null, '', hash);
    });
  });

  // 3d. Menú móvil accesible
  safe(() => {
    const btn = $('#menuToggle');
    const menu = $('#mobileMenu');
    if (!btn || !menu) return;
    const setOpen = (open) => {
      btn.setAttribute('aria-expanded', String(open));
      menu.hidden = !open;
      btn.textContent = open ? I18N[currentLang]['nav.close'] : I18N[currentLang]['nav.menu'];
      if (lenis) open ? lenis.stop() : lenis.start();
    };
    btn.addEventListener('click', () => setOpen(menu.hidden));
    $$('[data-menu-link]', menu).forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });
    d.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !menu.hidden) {
        setOpen(false);
        btn.focus();
      }
    });
  });

  // 3e. Trazo conector de la portada hasta el botón de WhatsApp
  const trazarCamino = () => {
    const svg = $('.hero .camino');
    const desde = $('[data-camino-desde]');
    const hasta = $('[data-camino-hasta]');
    if (!svg || !desde || !hasta) return null;
    const h = svg.getBoundingClientRect();
    const a = desde.getBoundingClientRect();
    const b = hasta.getBoundingClientRect();
    if (!h.width || !h.height) return null;
    svg.setAttribute('viewBox', `0 0 ${h.width} ${h.height}`);
    const path = $('path', svg);
    if (window.innerWidth < 860) {
      if (path) path.removeAttribute('d');
      return null;
    }
    const r = 14;
    const x1 = Math.round(a.right - a.width * 0.14 - h.left);
    const y1 = Math.round(a.top + a.height * 0.68 - h.top);
    const x2 = Math.round(b.left + b.width * 0.5 - h.left);
    const y2 = Math.round(b.top - h.top);
    path.setAttribute('d', `M${x1},${y1} H${x2 - r} Q${x2},${y1} ${x2},${y1 + r} V${y2}`);
    return path;
  };
  safe(trazarCamino);
  let anchoCamino = window.innerWidth;
  let rCamino;
  window.addEventListener('resize', () => {
    if (window.innerWidth === anchoCamino) return;
    anchoCamino = window.innerWidth;
    clearTimeout(rCamino);
    rCamino = setTimeout(() => safe(() => {
      const path = trazarCamino();
      if (path && hasGSAP) gsap.set(path, { strokeDasharray: 'none', strokeDashoffset: 0 });
    }), 200);
  });

  // 3f. Sistema interactivo de 5 nodos del cuerpo
  safe(() => {
    const stage = $('#avatarStage');
    const camera = $('#avatarCamera');
    const panels = $$('[data-node-panel]');
    if (!stage || !camera || !panels.length) return;
    const resetBtn = $('#nodeReset');
    const preview = $('#nodePreview');
    const previewZone = $('#nodePreviewZone');
    const previewText = $('#nodePreviewText');
    const poses = $$('.avatar-pose', stage);
    const bodyBtns = $$('[data-node-btn]', stage);
    const tabs = $$('[data-node-tab]');

    let state = 'IDLE';        // IDLE | APPROACHING | REVEALED | EXPANDED | DISMISSING
    let expandedId = null;
    let lastTriggerEl = null;
    let lockUntil = 0;

    const setPose = (poseName) => {
      poses.forEach((p) => {
        const active = p.dataset.pose === poseName;
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-hidden', String(!active));
      });
    };

    const showPanel = (id) => {
      tabs.forEach((t) => {
        const on = t.dataset.nodeTab === id;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
      });
      panels.forEach((panel) => {
        panel.hidden = panel.dataset.nodePanel !== id;
      });
    };

    const applyCamera = (id) => {
      if (RM || !id) {
        camera.style.transformOrigin = window.innerWidth >= 920 ? '50% 35%' : '50% 50%';
        camera.style.transform = 'none';
        return;
      }
      const n = NODES[id];
      const desktop = window.innerWidth >= 920;
      camera.style.transformOrigin = n.origin;
      camera.style.transform = desktop ? n.desktopTransform : n.mobileTransform;
    };

    const updateBodyClasses = (nearId, revId, expId) => {
      bodyBtns.forEach((b) => {
        const id = b.dataset.nodeBtn;
        b.classList.toggle('is-approaching', id === nearId);
        b.classList.toggle('is-revealed', id === revId);
        b.classList.toggle('is-expanded', id === expId);
        b.setAttribute('aria-expanded', String(id === expId));
      });
    };

    const showPreview = (id) => {
      if (!preview || !id) {
        preview && preview.classList.remove('is-visible');
        return;
      }
      const n = NODES[id];
      if (previewZone) previewZone.textContent = n.zone[currentLang];
      if (previewText) previewText.textContent = n.hook[currentLang];
      preview.classList.add('is-visible');
    };

    const expandNode = (id, triggerEl) => {
      const n = NODES[id];
      if (!n) return;
      state = 'EXPANDED';
      expandedId = id;
      lastTriggerEl = triggerEl || null;
      stage.classList.add('is-expanded');
      setPose(n.pose);
      showPanel(id);
      applyCamera(id);
      updateBodyClasses(null, null, id);
      showPreview(null);
    };

    const dismissExpand = () => {
      if (state !== 'EXPANDED') return;
      state = 'DISMISSING';
      expandedId = null;
      stage.classList.remove('is-expanded');
      applyCamera(null);
      setPose('idle');
      updateBodyClasses(null, null, null);
      if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') lastTriggerEl.focus();
      setTimeout(() => { if (state === 'DISMISSING') state = 'IDLE'; }, 220);
    };

    showPanel('cabeza');
    setPose('idle');

    bodyBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.nodeBtn;
        if (expandedId === id) dismissExpand();
        else expandNode(id, btn);
      });
    });

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        expandNode(tab.dataset.nodeTab, tab);
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', dismissExpand);
    }

    d.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && state === 'EXPANDED') dismissExpand();
    });

    window.addEventListener('resize', () => {
      if (state === 'EXPANDED' && expandedId) applyCamera(expandedId);
    });

    if (FINE && !RM) {
      const ENTER_R = 68;
      const EXIT_R = 92;
      const LOCK_MS = 180;
      let hoveredId = null;

      stage.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse' || state === 'EXPANDED') return;
        const now = performance.now();
        if (now < lockUntil) return;

        let closestId = null;
        let closestDist = Infinity;
        for (const btn of bodyBtns) {
          const r = btn.getBoundingClientRect();
          const cx = r.left + r.width / 2;
          const cy = r.top + r.height / 2;
          const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
          if (dist < closestDist) {
            closestDist = dist;
            closestId = btn.dataset.nodeBtn;
          }
        }

        if (hoveredId) {
          const currentBtn = bodyBtns.find((b) => b.dataset.nodeBtn === hoveredId);
          const r = currentBtn.getBoundingClientRect();
          const curDist = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
          if (curDist <= EXIT_R) return;
        }

        if (closestDist <= ENTER_R && closestId) {
          if (hoveredId !== closestId) {
            hoveredId = closestId;
            lockUntil = now + LOCK_MS;
            state = 'REVEALED';
            setPose(NODES[closestId].pose);
            updateBodyClasses(null, closestId, null);
            showPreview(closestId);
          }
        } else if (closestDist <= EXIT_R + 36 && closestId) {
          hoveredId = null;
          state = 'APPROACHING';
          updateBodyClasses(closestId, null, null);
          showPreview(null);
        } else {
          if (hoveredId !== null || state !== 'IDLE') {
            hoveredId = null;
            state = 'IDLE';
            setPose('idle');
            updateBodyClasses(null, null, null);
            showPreview(null);
          }
        }
      });

      stage.addEventListener('pointerleave', () => {
        if (state === 'EXPANDED') return;
        hoveredId = null;
        state = 'IDLE';
        setPose('idle');
        updateBodyClasses(null, null, null);
        showPreview(null);
      });
    }
  });

  // 3g. Recalcular ScrollTrigger al abrir o cerrar desplegables + tracking FAQ
  const trackEvent = (eventName, params = {}) => {
    try {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: eventName,
        page_type: (d.body && d.body.dataset && d.body.dataset.page) || 'unknown',
        page_lang: currentLang,
        ...params,
      });
    } catch (e) { /* silencioso */ }
  };

  safe(() => {
    $$('.experiments-box, .testimonial-shot, .faq-item').forEach((box) => {
      box.addEventListener('toggle', () => {
        if (hasGSAP && window.ScrollTrigger) ScrollTrigger.refresh();
        if (box.classList.contains('faq-item') && box.open) {
          const q = $('summary', box);
          trackEvent('faq_open', { faq_question: q ? q.textContent.trim().slice(0, 120) : '' });
        }
      });
    });
  });

  // 3h. Tracking de generación de leads (WhatsApp) y clics clave para GTM / GA4
  safe(() => {
    d.addEventListener('click', (e) => {
      const a = e.target.closest('a[href]');
      if (!a) return;
      const href = a.getAttribute('href') || '';
      const loc = a.dataset.trackLoc || (a.classList.contains('wa-fab') ? 'wa_fab' : 'inline_link');
      const label = (a.innerText || a.getAttribute('aria-label') || '').trim().slice(0, 90);

      if (/wa\.me\/|api\.whatsapp\.com/i.test(href)) {
        trackEvent('generate_lead', {
          method: 'whatsapp',
          cta_location: loc,
          cta_text: label,
          value: 100,
          currency: 'USD',
        });
      } else if (a.hasAttribute('data-cta-start') || href === 'lucidez' || href === './#lucidez') {
        trackEvent('select_cta', {
          cta_location: loc,
          cta_text: label,
          destination: href,
        });
      } else if (/^https?:\/\//i.test(href) && !href.includes('gabisalasok.github.io/gabriel-salas-web')) {
        trackEvent('outbound_project', {
          cta_location: loc,
          project_name: label,
          link_url: href,
        });
      }
    });
  });

  if (!hasGSAP) return;

  // 4. Efectos de mouse (solo puntero fino y sin RM)
  if (FINE && !RM) safe(() => {
    $$('[data-magnetic]').forEach((btn) => {
      const xTo = gsap.quickTo(btn, 'x', { duration: 0.55, ease: 'power3.out' });
      const yTo = gsap.quickTo(btn, 'y', { duration: 0.55, ease: 'power3.out' });
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * 0.14);
        yTo((e.clientY - r.top - r.height / 2) * 0.18);
      });
      btn.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
    });
  });

  if (RM) return;

  // 5. Firma en la portada real + revelados y trazos con scroll
  function firmaPortada() {
    if (!$('.hero')) {
      const subItems = $$('.page-hero__box > *');
      if (!subItems.length) return null;
      return gsap.from(subItems, {
        y: M.dist * 0.5,
        opacity: 0,
        duration: M.dur * 0.85,
        stagger: M.stagger,
        ease: M.ease,
        clearProps: 'transform,opacity',
      });
    }

    const camino = trazarCamino();
    const isoStroke = $('.firma-trazo');
    const isoFill = $('.firma-relleno');
    const tl = gsap.timeline({ defaults: { ease: M.ease } });

    if (isoStroke) {
      const L = isoStroke.getTotalLength();
      gsap.set(isoStroke, { strokeDasharray: `${L} ${L + 30}`, strokeDashoffset: L + 30 });
      tl.to(isoStroke, { strokeDashoffset: 0, duration: 0.72, ease: M.easeIO }, 0);
    }
    if (isoFill) {
      gsap.set(isoFill, { opacity: 0 });
      tl.to(isoFill, { opacity: 1, duration: 0.35 }, 0.5);
    }

    gsap.set('.hero__line-in', { yPercent: 118, y: 0 });
    tl.to('.hero__line-in', { yPercent: 0, duration: M.dur * 1.15, stagger: M.stagger * 1.4 }, 0.1)
      .from('[data-hero-img]', { y: M.dist * 0.9, duration: M.dur * 1.1, clearProps: 'transform' }, 0.16)
      .from('.hero__eyebrow', { y: M.dist * 0.5, opacity: 0, duration: M.dur * 0.85 }, 0.08)
      .from('.hero__lead', { y: M.dist * 0.6, opacity: 0, duration: M.dur * 0.9 }, 0.38)
      .from('.hero__actions > *', { y: M.dist * 0.6, opacity: 0, duration: M.dur * 0.9, stagger: M.stagger }, 0.46);

    if (camino) {
      const Lc = camino.getTotalLength();
      gsap.set(camino, { strokeDasharray: `${Lc} ${Lc + 12}`, strokeDashoffset: Lc + 12 });
      tl.to(camino, { strokeDashoffset: 0, duration: M.dur * 1.1, ease: M.easeIO }, 0.82);
    }
    return tl;
  }

  const splitReveals = () => safe(() => {
    if (!window.SplitText) return;
    $$('[data-split]').forEach((el) => {
      const sp = SplitText.create(el, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'linea',
        autoSplit: true,
        onSplit: (self) => gsap.from(self.lines, {
          yPercent: 125,
          duration: M.dur,
          stagger: M.stagger,
          ease: M.ease,
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        }),
      });
      splitInstances.set(el, sp);
    });
  });

  gsap.set('[data-reveal]', { y: M.dist, opacity: 0 });
  safe(() => {
    ScrollTrigger.batch('[data-reveal]', {
      start: 'top 90%',
      once: true,
      onEnter: (batch) => gsap.to(batch, {
        y: 0,
        opacity: 1,
        duration: M.dur,
        ease: M.ease,
        stagger: Math.min(M.stagger, 0.5 / Math.max(1, batch.length)),
        overwrite: true,
      }),
    });
  });

  safe(() => {
    $$('[data-draw]').forEach((svg) => {
      const lines = $$('path, line, polyline, circle, ellipse, rect', svg);
      lines.forEach((p) => {
        const L = p.getTotalLength();
        gsap.set(p, { strokeDasharray: `${L} ${L + 8}`, strokeDashoffset: L + 8 });
      });
      gsap.to(lines, {
        strokeDashoffset: 0,
        duration: M.dur * 1.2,
        ease: M.ease,
        scrollTrigger: { trigger: svg, start: 'top 90%', once: true },
      });
    });
  });

  safe(() => {
    const lit = $('[data-lit]');
    if (!lit) return;
    ScrollTrigger.create({
      trigger: lit,
      start: 'top 72%',
      once: true,
      onEnter: () => lit.classList.add('is-lit'),
    });
  });

  safe(() => {
    gsap.from('.footer__logo .fl', {
      y: 22,
      opacity: 0,
      duration: M.dur,
      stagger: 0.08,
      ease: M.ease,
      scrollTrigger: { trigger: '.site-footer', start: 'top 95%', once: true },
    });
  });

  Promise.race([d.fonts ? d.fonts.ready : Promise.resolve(), new Promise((r) => setTimeout(r, 1200))])
    .then(() => {
      safe(firmaPortada);
      splitReveals();
      ScrollTrigger.refresh();
    });
  window.addEventListener('load', () => ScrollTrigger.refresh());
})();
