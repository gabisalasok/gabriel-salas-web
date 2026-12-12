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
      'meta.title': 'Gabriel Salas | Diseño web, sistemas e IA aplicada',
      'meta.desc': 'Diseño sistemas, armo webs a medida y doy charlas personalizadas para que uses la inteligencia artificial con criterio real, no por moda.',
      'nav.system': 'El sistema',
      'nav.help': 'En qué te ayudo',
      'nav.projects': 'Proyectos',
      'nav.story': 'Mi historia',
      'nav.write': 'Escribime',
      'nav.theme': 'Día / Noche',
      'nav.menu': 'Menú',
      'nav.close': 'Cerrar',
      'cta.whatsapp': 'Hablemos por WhatsApp',
      'hero.eyebrow': 'Diseño, sistemas e IA aplicada',
      'hero.badge': 'Portfolio',
      'hero.line1': 'HOLA,',
      'hero.line2': 'SOY GABI',
      'hero.lead': 'Diseño sistemas, armo páginas web a medida y brindo charlas personalizadas para que puedas usar la inteligencia artificial con criterio real, no por moda.',
      'hero.secondary': 'Mi sistema',
      'sys.eyebrow': 'El sistema',
      'sys.title': 'Cómo pienso, cómo trabajo y desde dónde construyo.',
      'sys.reset': 'Vista general',
      'tab.cabeza': '01 · Cabeza',
      'tab.vision': '02 · Visión',
      'tab.voz': '03 · Voz',
      'tab.pecho': '04 · Pecho',
      'tab.manos': '05 · Manos',
      'tab.piernas': '06 · Piernas',
      'n1.eyebrow': '01 · Cabeza · Criterio',
      'n1.title': 'Pensar la estructura antes de mover una sola pieza',
      'n1.text': 'La tecnología amplifica cómo pensás. Por eso, antes de abrir un editor o diseñar algo, tenés que ordenar las ideas. Uso pensamiento crítico, diseño y código para bajar lo que vos tenés en la cabeza a una web clara, rápida y que tenga sentido con lo que querés comunicar.',
      'n1.extra1': 'Proyecto en línea: ',
      'n1.cta': 'Hablemos de tu web',
      'n2.eyebrow': '02 · Visión · Acompañamiento',
      'n2.title': 'Mirar dónde estás parado para que la IA trabaje con vos',
      'n2.text': 'No hace falta que tengas todo resuelto para arrancar. Miramos el punto de partida real, donde estás perdiendo tiempo, foco o claridad, y te acompaño paso a paso para que entiendas y uses la IA a tu favor, sin depender de prompts mágicos ni fórmulas raras.',
      'n2.cta': 'Charlemos de tu caso',
      'n3.eyebrow': '03 · Música y ritmo',
      'n3.title': 'El pulso detrás de lo que creo',
      'n3.text': 'Además de diseñar sistemas, hago música. Produzco música trap y electrónica. Ahí entreno el oído. Aprendí que todo tiene un ritmo: a veces hay que acelerar, a veces hay que sostener y a veces hay que aprender a usar los silencios para que lo que digas tenga peso.',
      'n3.sc': 'Escuchar en SoundCloud (jibril-arg)',
      'n3.cta': 'Escribime por WhatsApp',
      'n4.eyebrow': '04 · Pecho · Historia y filosofía',
      'n4.title': 'De abajo, con curiosidad y apertura',
      'n4.text': 'Estudié y trabajé desde chico. Aprendí que desde abajo, con lo que tenía a mano, se podían construir cosas impecables con voluntad y curiosidad real. Pasé 8 años entre radio y agencias de diseño hasta ser freelancer, y hoy sigo ayudando a personas a mejorar su presencia digital.',
      'n4.li1': 'Hoy bajo todo ese recorrido a tierra para que cualquiera pueda trabajar mejor y tener tiempo para ser uno mismo.',
      'n4.cta': 'Hablemos directo',
      'n5.eyebrow': '05 · Manos · Oficios y ejecución',
      'n5.title': 'Paciencia de jardinero',
      'n5.text': 'Cuidar plantas y mejorar espacios olvidados te enseña a respetar los tiempos y mirar el sistema completo. Todos los días trabajo en procesos reales de diseño, comunicación y resolución de problemas.',
      'n5.cta': 'Consultame sobre flujo IA',
      'n6.eyebrow': '06 · Piernas',
      'n6.title': 'Pies en la cancha y lectura de juego',
      'n6.text': 'Un buen sistema es como un equipo en la cancha: cada pieza sabe qué hace para que el resto juegue cómodo. Recién cuando entendés bien las bases podés romper las reglas con criterio.',
      'n6.cta': 'Armemos tu base',
      'help.eyebrow': 'Qué hago hoy',
      'help.title': '¿En qué te puedo dar una mano?',
      'help.lead': 'Charlo de frente, comparto herramientas que uso de verdad y enseño a usar la IA de una manera que sientas propia, no solo tirándole pedidos a una pantalla para ver qué sale.',
      'h1.title': 'Charlas de marketing digital e IA agéntica',
      'h1.desc': 'Encuentros uno a uno para entender cómo usar agentes e IA con criterio real y aplicable a tu trabajo y cotidianeidad.',
      'h1.cta': 'Consultar por charlas',
      'h2.title': 'Flujo real con Gemini, ChatGPT, Claude y otros',
      'h2.desc': 'Acompañamiento práctico para ordenar tu día a día con las herramientas y sistemas que uso yo mismo, adaptados a tu ritmo.',
      'h2.cta': 'Ver acompañamiento',
      'h3.title': 'Diseño web y otros servicios a medida',
      'h3.desc': 'Sitios y landings armados desde cero con tu identidad, pensados primero para el celular y listos para que te escriban directo.',
      'h3.cta': 'Charlar sobre una web',
      'proj.eyebrow': 'Proyectos y música',
      'proj.title': 'Trabajo real y laboratorio sonoro.',
      'proj.lead': 'Un proyecto web trabajado codo a codo con su dueño y mi espacio de pruebas en música electrónica.',
      'proj.behance': 'Ver mis trabajos en Behance',
      'p1.tag': 'Proyecto web en producción',
      'p1.title': 'Garumar · Tienda online y sistema visual',
      'p1.desc': 'Trabajé junto al dueño en la identidad de la marca, contenido y ajustes visuales para que la tienda sea clara, rápida y fácil de recorrer.',
      'p1.visit': 'Visitar garumar.com',
      'p1.cta': 'Charlar de tu web',
      'p2.tag': 'Experimentación sonora · Nodo Voz',
      'p2.title': 'Jibril · Laboratorio de música electrónica',
      'p2.desc': 'Mis pruebas y producciones de electrónica y trap. El lugar donde entreno el ritmo, la tensión y los silencios que después aplico a cada proyecto.',
      'p2.visit': 'Escuchar en SoundCloud',
      'p2.cta': 'Escribir por música',
      'story.eyebrow': 'Detrás de escena',
      'story.title': 'DE ABAJO',
      'story.p1': 'Soy Gabriel. Estudié y trabajé desde muy chico, y en ese camino aprendí que con constancia se pueden construir cosas impecables cuando hay voluntad y cabeza.',
      'story.p2': 'Ese contexto me hizo autodidacta. Hoy sigo aprendiendo con la misma curiosidad, asumiendo rápido mis errores y divirtiéndome mientras doy una mano y aprendo de la gente con la que me cruzo en el camino. Es lo que me enseñaron de pibe: ser agradecido, aportar valor, compartir lo que sé y no dejar de aprender.',
      'story.p3': 'Pasé 8 años entre radio, agencias de diseño y proyectos de todo tipo. Entendí que comunicar bien no es cuestión de estar inspirado, sino de arquitectura. Y el diseño me enseñó el resto: que todo comunica, incluso el silencio.',
      'proof.eyebrow': 'El Recorrido',
      'proof.title': 'Hechos concretos, sin vueltas.',
      'pr1.title': '8 años en radio, streaming y diseño',
      'pr1.desc': 'Experiencia real al aire y en producción entendiendo cómo comunicar con estructura, ritmo y claridad.',
      'pr2.title': 'Agencias internacionales',
      'pr2.desc': 'Trabajé con equipos de alto nivel aplicando criterio real y cuidando lo que importa: comunicar bien y entregar un trabajo impecable.',
      'pr3.title': 'Uso diario de IA aplicada y desarrollo web',
      'pr3.desc': 'Formas de uso reales con Gemini, ChatGPT y Claude metidos en diseño, código y armado de webs.',
      'pr4.title': 'Testimonio',
      'pr4.marker': '[TESTIMONIO REAL DE CLIENTE]',
      'close.eyebrow': 'Contacto directo',
      'close.title': 'Si querés charlar, escribime directo.',
      'close.lead': 'Me contás qué proyecto tenés en mente o qué charla te interesa y lo vemos sin vueltas por WhatsApp.',
      'foot.home': 'Inicio',
      'foot.contact': 'Contacto',
      'foot.copy': 'Gabriel Salas · Portfolio interactivo',
      'foot.top': 'Volver arriba',
      'voz.mutedBtn': 'Silencio activado',
      'voz.unmutedBtn': 'Audio habilitado (sin pista cargada)',
      'voz.mutedStatus': 'Audio en silencio por defecto.',
      'voz.unmutedStatus': 'Listo para reproducir cuando subas tu pista.',
      'wa.hero': 'Hola Gabi, vi tu portfolio y quería charlar con vos.',
      'wa.cabeza': 'Hola Gabi, estuve viendo el nodo Cabeza y quería charlar sobre una web.',
      'wa.vision': 'Hola Gabi, estuve viendo el nodo Visión y quería consultarte por acompañamiento.',
      'wa.voz': 'Hola Gabi, vi tu nodo Voz y escuché tu música, quería escribirte.',
      'wa.pecho': 'Hola Gabi, leí tu historia en la web y quería charlar con vos.',
      'wa.manos': 'Hola Gabi, estuve viendo el nodo Manos y quería consultarte por tu flujo con IA.',
      'wa.piernas': 'Hola Gabi, vi el nodo Piernas y quería charlar sobre un proyecto que tengo en mente.',
      'wa.h1': 'Hola Gabi, quería consultarte por una charla sobre marketing digital e IA.',
      'wa.h2': 'Hola Gabi, me interesa aprender cómo trabajás con Gemini, ChatGPT y Claude.',
      'wa.h3': 'Hola Gabi, estoy buscando armar una web o landing y quería charlarlo con vos.',
      'wa.garumar': 'Hola Gabi, vi lo que hiciste en garumar.com y quería charlar sobre una web.',
      'wa.soundcloud': 'Hola Gabi, escuché lo que subiste a SoundCloud y quería escribirte.',
      'wa.close': 'Hola Gabi, recorrí tu web y me gustaría charlar sobre un proyecto o una charla.',
    }),
    en: Object.freeze({
      'meta.title': 'Gabriel Salas | Web design, systems & applied AI',
      'meta.desc': 'I design systems, build custom websites, and host personalized talks so you use AI with real judgment, not hype.',
      'nav.system': 'The system',
      'nav.help': 'How I help',
      'nav.projects': 'Projects',
      'nav.story': 'My story',
      'nav.write': 'Text me',
      'nav.theme': 'Day / Night',
      'nav.menu': 'Menu',
      'nav.close': 'Close',
      'cta.whatsapp': 'Let’s talk on WhatsApp',
      'hero.eyebrow': 'Design, systems & applied AI',
      'hero.badge': 'Portfolio',
      'hero.line1': 'HI, I’M',
      'hero.line2': 'GABI',
      'hero.lead': 'I design systems, build custom web pages, and give personalized talks so you can use artificial intelligence with real judgment, not hype.',
      'hero.secondary': 'My system',
      'sys.eyebrow': 'The system',
      'sys.title': 'How I think, how I work, and where I build from.',
      'sys.reset': 'Full view',
      'tab.cabeza': '01 · Head',
      'tab.vision': '02 · Vision',
      'tab.voz': '03 · Voice',
      'tab.pecho': '04 · Chest',
      'tab.manos': '05 · Hands',
      'tab.piernas': '06 · Legs',
      'n1.eyebrow': '01 · Head · Judgment',
      'n1.title': 'Think through the structure before moving a single piece',
      'n1.text': 'Technology amplifies how you think. That is why before opening an editor or designing anything, you need to organize your ideas. I use critical thinking, design, and code to turn what is in your head into a clear, fast website aligned with what you want to communicate.',
      'n1.extra1': 'Live project: ',
      'n1.cta': 'Let’s talk about your site',
      'n2.eyebrow': '02 · Vision · Guidance',
      'n2.title': 'Look at where you stand so AI actually works with you',
      'n2.text': 'You don’t need everything figured out to start. We look at your real starting point (where you are losing time, focus, or clarity) and I guide you step by step so you understand and use AI on your terms, without chasing magic prompts.',
      'n2.cta': 'Let’s talk about your case',
      'n3.eyebrow': '03 · Music & rhythm',
      'n3.title': 'The pulse behind what I create',
      'n3.text': 'Beyond designing systems, I make music. I produce trap and electronic music. That is where I train my ear. I learned everything has a rhythm: sometimes you accelerate, sometimes you hold steady, and sometimes you learn to use silence so what you say carries weight.',
      'n3.sc': 'Listen on SoundCloud (jibril-arg)',
      'n3.cta': 'Message me on WhatsApp',
      'n4.eyebrow': '04 · Chest · Story & mindset',
      'n4.title': 'From the ground up, with curiosity and openness',
      'n4.text': 'I studied and worked from a young age. I learned you can build impeccable things from scratch with what you have on hand, real willpower, and curiosity. I spent 8 years between radio and design agencies before going freelance, and today I keep helping people sharpen their digital presence.',
      'n4.li1': 'Today I bring all of that down to earth so anyone can work better and make time to be themselves.',
      'n4.cta': 'Let’s talk directly',
      'n5.eyebrow': '05 · Hands · Craft & execution',
      'n5.title': 'A gardener’s patience',
      'n5.text': 'Caring for plants and restoring forgotten spaces teaches you to respect timing and see the whole system. Every day I work in real design, communication, and problem-solving processes.',
      'n5.cta': 'Ask about AI workflows',
      'n6.eyebrow': '06 · Legs',
      'n6.title': 'Feet on the pitch and reading the game',
      'n6.text': 'A strong system works like a team on the pitch: every piece knows its role so the rest play comfortably. Only when you master the fundamentals can you break the rules with purpose.',
      'n6.cta': 'Let’s build your base',
      'help.eyebrow': 'What I do today',
      'help.title': 'How can I help you today?',
      'help.lead': 'I talk straight, share tools I actually use, and teach you how to use AI in a way that feels truly yours—not just tossing prompts at a screen to see what sticks.',
      'h1.title': 'Digital marketing & agentic AI talks',
      'h1.desc': 'One-on-one sessions to understand how to use agents and AI with real judgment applied to your work and daily life.',
      'h1.cta': 'Ask about talks',
      'h2.title': 'Real workflow with Gemini, ChatGPT, Claude & more',
      'h2.desc': 'Practical guidance to organize your day-to-day using the exact tools and systems I rely on, tailored to your pace.',
      'h2.cta': 'Explore guidance',
      'h3.title': 'Web design & custom services',
      'h3.desc': 'Sites and landing pages built from scratch around your identity, mobile-first and ready to turn visits into real conversations.',
      'h3.cta': 'Talk about a site',
      'proj.eyebrow': 'Projects & music',
      'proj.title': 'Real work and sound lab.',
      'proj.lead': 'A web project built side by side with its owner and my electronic music playground.',
      'proj.behance': 'See my work on Behance',
      'p1.tag': 'Live web project',
      'p1.title': 'Garumar · Online store & visual system',
      'p1.desc': 'Worked alongside the owner on brand identity, content, and visual adjustments so the shop feels clear, fast, and easy to browse.',
      'p1.visit': 'Visit garumar.com',
      'p1.cta': 'Talk about your site',
      'p2.tag': 'Sound experimentation · Voice node',
      'p2.title': 'Jibril · Electronic music lab',
      'p2.desc': 'My electronic and trap experiments and tracks. The space where I train rhythm, tension, and the silences I carry over into every project.',
      'p2.visit': 'Listen on SoundCloud',
      'p2.cta': 'Message about music',
      'story.eyebrow': 'Behind the scenes',
      'story.title': 'FROM THE GROUND UP',
      'story.p1': 'I’m Gabriel. I studied and worked from a very young age, and learned along the way that with consistency you can build impeccable things when you have willpower and clarity.',
      'story.p2': 'That context made me self-taught. Today I still learn with that same curiosity, own my mistakes fast, and enjoy helping and learning from the people I meet along the way. It is what I was taught growing up: stay grateful, add value, share what you know, and never stop learning.',
      'story.p3': 'I spent 8 years across radio, design agencies, and all kinds of projects. I realized good communication is not about waiting for inspiration, it is architecture. And design taught me the rest: everything communicates, even silence.',
      'proof.eyebrow': 'The Journey',
      'proof.title': 'Concrete facts, straight up.',
      'pr1.title': '8 years in radio, streaming & design',
      'pr1.desc': 'Real on-air and production experience understanding how to communicate with structure, rhythm, and clarity.',
      'pr2.title': 'International agencies',
      'pr2.desc': 'Worked alongside high-level teams applying sharp judgment and focusing on what matters: clear communication and impeccable execution.',
      'pr3.title': 'Daily applied AI & web development',
      'pr3.desc': 'Real-world uses combining Gemini, ChatGPT, and Claude across design, code, and web builds.',
      'pr4.title': 'Testimonial',
      'pr4.marker': '[REAL CLIENT TESTIMONIAL]',
      'close.eyebrow': 'Direct contact',
      'close.title': 'Want to talk? Text me straight.',
      'close.lead': 'Tell me what project you have in mind or what talk you’re looking for, and we’ll sort it out directly on WhatsApp.',
      'foot.home': 'Home',
      'foot.contact': 'Contact',
      'foot.copy': 'Gabriel Salas · Interactive portfolio',
      'foot.top': 'Back to top',
      'voz.mutedBtn': 'Muted by default',
      'voz.unmutedBtn': 'Audio enabled (no track loaded)',
      'voz.mutedStatus': 'Audio stays muted by default.',
      'voz.unmutedStatus': 'Ready to play once your track is uploaded.',
      'wa.hero': 'Hi Gabi, I saw your portfolio and wanted to chat with you.',
      'wa.cabeza': 'Hi Gabi, I was checking out your Head node and wanted to talk about a website.',
      'wa.vision': 'Hi Gabi, I was checking out your Vision node and wanted to ask about guidance.',
      'wa.voz': 'Hi Gabi, I checked out your Voice node and listened to your music, wanted to reach out.',
      'wa.pecho': 'Hi Gabi, I read your story on the site and wanted to chat with you.',
      'wa.manos': 'Hi Gabi, I was looking at your Hands node and wanted to ask about your AI workflow.',
      'wa.piernas': 'Hi Gabi, I saw your Legs node and wanted to talk about a project I have in mind.',
      'wa.h1': 'Hi Gabi, I wanted to ask about a digital marketing and AI talk.',
      'wa.h2': 'Hi Gabi, I’d like to learn how you work with Gemini, ChatGPT, and Claude.',
      'wa.h3': 'Hi Gabi, I’m looking to build a website or landing page and wanted to chat.',
      'wa.garumar': 'Hi Gabi, I saw your work on garumar.com and wanted to talk about a site.',
      'wa.soundcloud': 'Hi Gabi, I listened to your tracks on SoundCloud and wanted to reach out.',
      'wa.close': 'Hi Gabi, I went through your site and would love to chat about a project or a talk.',
    }),
  });

  let currentLang = 'es';
  const splitInstances = new Map();

  // Declarative 6-node metadata (with ES/EN preview hooks)
  const NODES = Object.freeze({
    cabeza: {
      pose: 'cabeza',
      zone: { es: '01 · Cabeza', en: '01 · Head' },
      hook: { es: 'Criterio y arquitectura antes de mover un píxel', en: 'Structure and judgment before moving a pixel' },
      origin: '50% 15%',
      mobileTransform: 'scale(1.06)',
      desktopTransform: 'scale(1.16)',
    },
    vision: {
      pose: 'cabeza',
      zone: { es: '02 · Visión', en: '02 · Vision' },
      hook: { es: 'Acompañamiento para que la IA trabaje con vos', en: 'Real clarity so AI works with you' },
      origin: '50% 18%',
      mobileTransform: 'scale(1.06)',
      desktopTransform: 'scale(1.16)',
    },
    voz: {
      pose: 'voz',
      zone: { es: '03 · Música y ritmo', en: '03 · Music & rhythm' },
      hook: { es: 'Trap, electrónica y el pulso detrás de lo que creo', en: 'Trap, electronic music, and what I create' },
      origin: '50% 22%',
      mobileTransform: 'scale(1.06)',
      desktopTransform: 'scale(1.14)',
    },
    pecho: {
      pose: 'pecho',
      zone: { es: '04 · Pecho', en: '04 · Chest' },
      hook: { es: 'De abajo, con curiosidad y apertura', en: 'From the ground up, with curiosity and openness' },
      origin: '50% 42%',
      mobileTransform: 'scale(1.05)',
      desktopTransform: 'scale(1.1)',
    },
    manos: {
      pose: 'pecho',
      zone: { es: '05 · Manos', en: '05 · Hands' },
      hook: { es: 'Paciencia de jardinero y flujo real con IA', en: 'A gardener’s patience and real AI workflows' },
      origin: '50% 48%',
      mobileTransform: 'scale(1.05)',
      desktopTransform: 'scale(1.08)',
    },
    piernas: {
      pose: 'piernas',
      zone: { es: '06 · Piernas', en: '06 · Legs' },
      hook: { es: 'Pies en la tierra, bases firmes y lectura de juego', en: 'Feet on the ground, solid bases, field sense' },
      origin: '50% 78%',
      mobileTransform: 'scale(1.06)',
      desktopTransform: 'scale(1.04)',
    },
  });

  let vozMuted = true;
  try {
    if (localStorage.getItem('gs-voz-muted') === 'false') vozMuted = false;
  } catch (e) { /* sin almacenamiento */ }

  const renderVozState = () => {
    const muteBtn = $('#vozMuteBtn');
    const status = $('#vozStatus');
    const dict = I18N[currentLang];
    if (muteBtn) {
      muteBtn.setAttribute('aria-pressed', String(vozMuted));
      muteBtn.textContent = vozMuted ? dict['voz.mutedBtn'] : dict['voz.unmutedBtn'];
    }
    if (status) {
      status.textContent = vozMuted ? dict['voz.mutedStatus'] : dict['voz.unmutedStatus'];
    }
  };

  const applyLanguage = (lang, save) => {
    const targetLang = lang === 'en' ? 'en' : 'es';
    currentLang = targetLang;
    const dict = I18N[targetLang];
    html.lang = targetLang === 'en' ? 'en' : 'es-AR';
    d.title = dict['meta.title'];
    const metaDesc = $('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', dict['meta.desc']);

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

    renderVozState();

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
    const r = 14;
    if (window.innerWidth < 860) {
      const x1 = Math.round(a.right - a.width * 0.16 - h.left);
      const y1 = Math.round(a.top + a.height * 0.66 - h.top);
      const lane = Math.round(Math.min(h.width - 14, b.right - h.left - 16));
      const x2 = Math.round(b.right - h.left - 34);
      const y2 = Math.round(b.top - h.top);
      const dx = Math.max(0, lane - x1);
      if (dx < r * 2) path.setAttribute('d', `M${x1},${y1} V${y2}`);
      else path.setAttribute('d', `M${x1},${y1} H${lane - r} Q${lane},${y1} ${lane},${y1 + r} V${y2 - r} Q${lane},${y2} ${lane - r},${y2} H${x2}`);
    } else {
      const x1 = Math.round(a.right - a.width * 0.14 - h.left);
      const y1 = Math.round(a.top + a.height * 0.68 - h.top);
      const x2 = Math.round(b.left + b.width * 0.5 - h.left);
      const y2 = Math.round(b.top - h.top);
      path.setAttribute('d', `M${x1},${y1} H${x2 - r} Q${x2},${y1} ${x2},${y1 + r} V${y2}`);
    }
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

  // 3f. Sistema interactivo de 6 nodos del cuerpo
  safe(() => {
    const stage = $('#avatarStage');
    const camera = $('#avatarCamera');
    const resetBtn = $('#nodeReset');
    const preview = $('#nodePreview');
    const previewZone = $('#nodePreviewZone');
    const previewText = $('#nodePreviewText');
    const poses = $$('.avatar-pose', stage);
    const bodyBtns = $$('[data-node-btn]', stage);
    const tabs = $$('[data-node-tab]');
    const panels = $$('[data-node-panel]');
    if (!stage || !camera || !panels.length) return;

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

  // 3g. Nodo Voz: estado de silencio persistente, nunca automático
  safe(() => {
    const muteBtn = $('#vozMuteBtn');
    if (!muteBtn) return;
    renderVozState();
    muteBtn.addEventListener('click', () => {
      vozMuted = !vozMuted;
      try { localStorage.setItem('gs-voz-muted', String(vozMuted)); } catch (e) { /* modo privado */ }
      renderVozState();
    });
  });

  // 3h. Barra fija en celular (aparece tras la portada y se esconde en #contacto)
  safe(() => {
    const bar = $('.mobile-cta');
    const startEl = $('[data-cta-start]') || $('.hero');
    const endEl = $('#contacto');
    if (!bar || !startEl || !('IntersectionObserver' in window)) return;
    let past = false;
    let atEnd = false;
    const update = () => {
      const on = past && !atEnd;
      bar.classList.toggle('is-visible', on);
      bar.setAttribute('aria-hidden', String(!on));
      $$('a, button', bar).forEach((el) => { el.tabIndex = on ? 0 : -1; });
    };
    new IntersectionObserver(([e]) => {
      past = !e.isIntersecting && e.boundingClientRect.top < 0;
      update();
    }).observe(startEl);
    if (endEl) {
      new IntersectionObserver(([e]) => {
        atEnd = e.isIntersecting;
        update();
      }, { threshold: 0.15 }).observe(endEl);
    }
    update();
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
