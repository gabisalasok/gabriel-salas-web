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
      'meta.title': 'Gabriel Salas | IA, orden y sistemas para empresarios',
      'meta.desc': 'Ayudo a empresarios que buscan actualizarse y aprender sobre IA. Orden, sistema y acompañamiento real para tu negocio.',
      'nav.system': 'El sistema',
      'nav.help': 'Productos y servicios',
      'nav.projects': 'Trabajos',
      'nav.story': 'Mi historia',
      'nav.write': 'Escribime',
      'nav.theme': 'Día / Noche',
      'nav.menu': 'Menú',
      'nav.close': 'Cerrar',
      'cta.whatsapp': 'Hablemos por WhatsApp',
      'hero.eyebrow': 'IA, orden y sistemas para negocios',
      'hero.badge': 'Portfolio',
      'hero.line1': 'HOLA,',
      'hero.line2': 'SOY GABI',
      'hero.lead': 'Ayudo a empresarios que buscan actualizarse y aprender sobre IA. En criollo: ponemos orden, armamos tu sistema de trabajo y te acompaño para que uses la tecnología a favor de tu negocio, no para sumar quilombo.',
      'hero.secondary': 'Mi sistema',
      'sys.eyebrow': 'Cómo trabajo',
      'sys.title': 'La IA no arregla el desorden: primero ordenamos tu negocio.',
      'sys.reset': 'Vista general',
      'tab.cabeza': '01 · Cabeza',
      'tab.vision': '02 · Visión',
      'tab.voz': '03 · Voz',
      'tab.pecho': '04 · Pecho',
      'tab.manos': '05 · Manos',
      'tab.piernas': '06 · Piernas',
      'n1.eyebrow': '01 · Cabeza · Criterio',
      'n1.title': 'Ordenar la cabeza antes de gastar plata en tecnología',
      'n1.text': 'Facto: si adentro de tu negocio es un lío, la IA solo va a hacer ese lío más rápido. Por eso antes de tocar una sola pantalla o armar una web, nos sentamos a ordenar qué vendés, a quién y qué tiene que pasar cuando un cliente entra a verte.',
      'n1.extra1': 'Caso real: ',
      'n1.cta': 'Ordenemos tu web',
      'n2.eyebrow': '02 · Visión · Acompañamiento',
      'n2.title': 'Acompañarte de verdad para que entiendas lo que usás',
      'n2.text': 'Facto: pagar ChatGPT y pedirle textos sueltos no es usar IA en tu empresa. Miramos juntos dónde hoy estás perdiendo horas, plata o foco, y te muestro paso a paso qué herramientas usar y cómo adaptarlas a tu negocio, sin palabras raras.',
      'n2.cta': 'Charlemos de tu empresa',
      'n3.eyebrow': '03 · Música y ritmo',
      'n3.title': 'Hacer música me enseñó lo que no te enseñan en la facultad',
      'n3.text': 'Produzco trap y electrónica hace años. Parece nada que ver, pero ahí entrené el oído para los negocios: entender cuándo hay que acelerar, cuándo frenar la pelota y por qué a veces decir menos vende más que hablar de más.',
      'n3.sc': 'Escuchar en SoundCloud (jibril-arg)',
      'n3.cta': 'Escribime por WhatsApp',
      'n4.eyebrow': '04 · Pecho · Historia y filosofía',
      'n4.title': 'De abajo, sin humo y diciendo las cosas como son',
      'n4.text': 'Trabajo y estudio desde chico. Nadie me regaló nada: pasé 8 años entre radio y agencias viendo por dentro qué funciona de verdad y cuánto chamuyo se vende en internet. Hoy trabajo directo con dueños y empresarios para bajar todo eso a tierra.',
      'n4.li1': 'Mi objetivo es simple: que tu negocio dependa de un buen sistema y vos tengas tiempo para vivir tranquilo.',
      'n4.cta': 'Hablemos directo',
      'n5.eyebrow': '05 · Manos · Oficios y ejecución',
      'n5.title': 'Usar lo que sirve, no juntar aplicaciones de moda',
      'n5.text': 'Cuidar plantas te enseña que nada crece a los golpes; en digital pasa igual. Facto: no necesitás 30 herramientas nuevas cada semana. Todos los días uso Gemini, ChatGPT y Claude en cosas concretas que te ahorran horas reales de trabajo.',
      'n5.cta': 'Consultame cómo aplicarlo',
      'n6.eyebrow': '06 · Piernas',
      'n6.title': 'Sin base firme, cualquier sistema se cae al primer mes',
      'n6.text': 'Igual que en el fútbol: si el equipo está mal parado, por más rápido que corras terminás cansado igual. Primero dejamos firmes las bases de cómo atendés, vendés y comunicás; recién después automatizamos.',
      'n6.cta': 'Armemos tu base',
      'help.eyebrow': 'Productos estrella y servicios',
      'help.title': '¿En qué te puedo ayudar hoy?',
      'help.lead': 'Sin presentaciones de 50 diapositivas ni palabras en inglés para sonar importante. Dos programas concretos según en qué etapa estás y charlas mano a mano para que entiendas qué hacer mañana mismo.',
      'star1.tag': 'Fase 1 · Producto principal',
      'star1.pill': 'Empezá por acá',
      'star1.title': 'Lucidez · Diagnóstico y orden de criterio',
      'star1.desc': 'Si sentís que hacés mucho, apagás incendios todo el día y avanzás poco. Frenamos la pelota, auditamos dónde perdés tiempo hoy y definimos qué necesita tu negocio antes de gastar en herramientas.',
      'star1.cta': 'Conocer Lucidez',
      'star2.tag': 'Fase 2 · Implementación',
      'star2.title': 'Sistémico · Arquitectura, sistemas e IA',
      'star2.desc': 'Si tu negocio funciona solo cuando vos estás encima. Diseñamos e integramos sistemas reales con herramientas e IA para sacarte el trabajo repetitivo y construir una operación sostenible.',
      'star2.cta': 'Conocer Sistémico',
      'h1.title': 'Capacitaciones y charlas sobre IA para vos o tu equipo',
      'h1.desc': 'Facto: la mitad de la gente tiene miedo o vergüenza de preguntar cómo se usa la IA. En encuentros uno a uno te lo explico en criollo y aplicado directo a tu rubro.',
      'h1.cta': 'Consultar por charlas',
      'h2.title': 'Acompañamiento 1 a 1 para ordenar tu día con IA',
      'h2.desc': 'Nos metemos en tu rutina con Gemini, ChatGPT o Claude para automatizar lo repetitivo y que dejes de perder la tarde contestando o armando cosas a mano.',
      'h2.cta': 'Quiero ordenar mi día',
      'h3.title': 'Páginas web hechas para vender, no de adorno',
      'h3.desc': 'Una web clara desde el celular que explica en 5 segundos qué hacés y manda al cliente directo a tu WhatsApp. Sin vueltas ni menús imposibles.',
      'h3.cta': 'Charlar sobre una web',
      'proj.eyebrow': 'Trabajos reales',
      'proj.title': 'Lo que hice y dónde entreno la cabeza.',
      'proj.lead': 'Una tienda real ordenada junto a su dueño y mi espacio de pruebas en música electrónica.',
      'proj.behance': 'Ver mis trabajos en Behance',
      'p1.tag': 'Proyecto web real',
      'p1.title': 'Garumar · Tienda online clara y ordenada',
      'p1.desc': 'De nada sirve tener mil productos si el cliente se pierde y se va. Ordenamos todo el catálogo, la identidad y la navegación junto al dueño para que comprar sea rápido.',
      'p1.visit': 'Visitar garumar.com',
      'p1.cta': 'Charlar de tu web',
      'p2.tag': 'Experimentación sonora · Nodo Voz',
      'p2.title': 'Jibril · Laboratorio de música electrónica',
      'p2.desc': 'Mi espacio de trap y electrónica. Donde pruebo sonidos, tiempos y silencios que después aplico a cómo comunico en cada proyecto.',
      'p2.visit': 'Escuchar en SoundCloud',
      'p2.cta': 'Escribir por música',
      'story.eyebrow': 'Detrás de escena',
      'story.title': 'DE ABAJO',
      'story.p1': 'Soy Gabriel. Arranqué de abajo, estudiando y trabajando desde muy chico. Ahí entendí rápido que sin constancia y cabeza, las ideas lindas no sirven para nada.',
      'story.p2': 'Me hice autodidacta a la fuerza y sigo igual: me equivoco rápido, pregunto lo que no sé y me divierto enseñando lo que aprendo. Es lo básico que me enseñaron en casa: ser agradecido, sumar valor y no guardarme nada.',
      'story.p3': 'Pasé 8 años entre radio, streaming, agencias y proyectos de todo tamaño. El facto más grande que me traje de ahí: el problema casi nunca es falta de presupuesto o de ganas; es que nadie se sienta a ordenar lo básico y comunicar claro.',
      'proof.eyebrow': 'El Recorrido',
      'proof.title': 'Hechos concretos, sin vueltas.',
      'pr1.title': '8 años en radio, streaming y diseño',
      'pr1.desc': 'Aprendí a hablar claro, respetar tiempos reales y explicar ideas difíciles para que cualquiera las entienda a la primera.',
      'pr2.title': 'Agencias internacionales',
      'pr2.desc': 'Trabajé con equipos exigentes donde aprendí qué suma resultados de verdad y qué es puro adorno.',
      'pr3.title': 'Uso diario de IA en negocios reales',
      'pr3.desc': 'No repito teoría de videos: uso Gemini, ChatGPT y Claude todos los días para diseñar, programar y resolver problemas.',
      'pr4.title': 'Testimonio',
      'pr4.marker': '[TESTIMONIO REAL DE CLIENTE]',
      'close.eyebrow': 'Contacto directo',
      'close.title': '¿Querés ordenar tu negocio con IA y sin vueltas?',
      'close.lead': 'Escribime por WhatsApp, me contás qué hacés y en qué te estás trabando hoy, y lo vemos de frente.',
      'foot.home': 'Inicio',
      'foot.contact': 'Contacto',
      'foot.copy': 'Gabriel Salas · Portfolio interactivo',
      'foot.top': 'Volver arriba',
      'voz.mutedBtn': 'Silencio activado',
      'voz.unmutedBtn': 'Audio habilitado (sin pista cargada)',
      'voz.mutedStatus': 'Audio en silencio por defecto.',
      'voz.unmutedStatus': 'Listo para reproducir cuando subas tu pista.',
      'wa.hero': 'Hola Gabi, vi tu web y quería ordenar mi negocio con IA.',
      'wa.cabeza': 'Hola Gabi, vi la parte de Cabeza y quiero ordenar mi web y cómo comunico.',
      'wa.vision': 'Hola Gabi, vi tu web y quiero charlar sobre cómo aplicar IA en mi empresa.',
      'wa.voz': 'Hola Gabi, escuché lo de Jibril en SoundCloud y quería escribirte.',
      'wa.pecho': 'Hola Gabi, leí tu historia y quería charlar directo con vos.',
      'wa.manos': 'Hola Gabi, quiero aprender a usar herramientas reales de IA en mi trabajo.',
      'wa.piernas': 'Hola Gabi, quiero armar una base firme antes de automatizar mi negocio.',
      'wa.h1': 'Hola Gabi, quería consultarte por una charla o capacitación sobre IA para mi negocio.',
      'wa.h2': 'Hola Gabi, quiero acompañamiento 1 a 1 para ordenar mi día con IA.',
      'wa.h3': 'Hola Gabi, necesito una página web clara para que me escriban clientes.',
      'wa.garumar': 'Hola Gabi, vi lo que hiciste en garumar.com y quería charlar sobre una web.',
      'wa.soundcloud': 'Hola Gabi, escuché lo que subiste a SoundCloud y quería escribirte.',
      'wa.close': 'Hola Gabi, recorrí tu web y quiero charlar para ordenar mi negocio con IA.',
    }),
    en: Object.freeze({
      'meta.title': 'Gabriel Salas | AI, order & systems for business owners',
      'meta.desc': 'I help business owners catch up and learn AI without the fluff. Real order, practical systems, and hands-on guidance.',
      'nav.system': 'The system',
      'nav.help': 'Products & services',
      'nav.projects': 'Work',
      'nav.story': 'My story',
      'nav.write': 'Text me',
      'nav.theme': 'Day / Night',
      'nav.menu': 'Menu',
      'nav.close': 'Close',
      'cta.whatsapp': 'Let’s talk on WhatsApp',
      'hero.eyebrow': 'AI, order & business systems',
      'hero.badge': 'Portfolio',
      'hero.line1': 'HI, I’M',
      'hero.line2': 'GABI',
      'hero.lead': 'I help business owners who want to catch up and actually learn how to use AI. In plain English: we organize the mess, build your working system, and make tech work for your business instead of adding more chaos.',
      'hero.secondary': 'My system',
      'sys.eyebrow': 'How I work',
      'sys.title': 'AI does not fix a messy business: first we bring order.',
      'sys.reset': 'Full view',
      'tab.cabeza': '01 · Head',
      'tab.vision': '02 · Vision',
      'tab.voz': '03 · Voice',
      'tab.pecho': '04 · Chest',
      'tab.manos': '05 · Hands',
      'tab.piernas': '06 · Legs',
      'n1.eyebrow': '01 · Head · Judgment',
      'n1.title': 'Get clarity before spending money on tech',
      'n1.text': 'Fact: if things inside your business are chaotic, AI just helps you make chaos faster. Before touching a screen or building a site, we map what you sell, who buys it, and what should happen when a client lands on your page.',
      'n1.extra1': 'Real case: ',
      'n1.cta': 'Let’s fix your site',
      'n2.eyebrow': '02 · Vision · Guidance',
      'n2.title': 'Real accompaniment so you actually understand what you use',
      'n2.text': 'Fact: paying for ChatGPT to write random paragraphs is not using AI in your company. Together we look at where you are losing hours, money, or focus today, and I show you step by step which tools fit your routine without jargon.',
      'n2.cta': 'Let’s talk about your business',
      'n3.eyebrow': '03 · Music & rhythm',
      'n3.title': 'Making music taught me what business school never mentions',
      'n3.text': 'I have produced trap and electronic music for years. Sounds unrelated, yet it trained my ear for business: knowing when to speed up, when to hold back, and why saying less often sells more.',
      'n3.sc': 'Listen on SoundCloud (jibril-arg)',
      'n3.cta': 'Message me on WhatsApp',
      'n4.eyebrow': '04 · Chest · Story & mindset',
      'n4.title': 'From the ground up, zero hype, saying it straight',
      'n4.text': 'I have studied and worked since I was young. Nothing was handed to me: I spent 8 years across radio and agencies seeing from the inside what works and how much fluff gets sold online. Today I work straight with owners and founders to keep things grounded.',
      'n4.li1': 'My goal is simple: your business runs on a clear system so you actually get time back to live.',
      'n4.cta': 'Let’s talk directly',
      'n5.eyebrow': '05 · Hands · Craft & execution',
      'n5.title': 'Use what works, stop hoarding trendy apps',
      'n5.text': 'Taking care of plants teaches you nothing grows overnight; digital work is the same. Fact: you do not need 30 new apps a week. Every day I use Gemini, ChatGPT, and Claude on real tasks that save real hours.',
      'n5.cta': 'Ask how to apply this',
      'n6.eyebrow': '06 · Legs',
      'n6.title': 'Without solid basics, any system breaks in month one',
      'n6.text': 'Just like football: if the team is out of position, running faster just gets you tired sooner. First we lock down how you serve clients, sell, and communicate; only then do we automate.',
      'n6.cta': 'Let’s build your base',
      'help.eyebrow': 'Flagship products & services',
      'help.title': 'How can I help you today?',
      'help.lead': 'No 50-slide decks and no buzzwords to sound smart. Two clear programs built for where you are right now, plus one-on-one talks so you know what to do tomorrow morning.',
      'star1.tag': 'Phase 1 · Main offer',
      'star1.pill': 'Start here',
      'star1.title': 'Lucidez · Diagnosis & clear judgment',
      'star1.desc': 'If you feel busy putting out fires all day while barely moving forward. We slow down, audit where time leaks today, and define what your business actually needs before buying another tool.',
      'star1.cta': 'Explore Lucidez',
      'star2.tag': 'Phase 2 · Implementation',
      'star2.title': 'Sistémico · Architecture, systems & AI',
      'star2.desc': 'If your business only works when you are hovering over everything. We design and connect real systems with AI tools to remove repetitive work and build a sustainable operation.',
      'star2.cta': 'Explore Sistémico',
      'h1.title': 'Practical AI talks & training for you or your team',
      'h1.desc': 'Fact: half of your team is intimidated or embarrassed to ask how AI actually works. In plain one-on-one sessions I break it down and apply it straight to your industry.',
      'h1.cta': 'Ask about talks',
      'h2.title': '1-on-1 accompaniment to organize your day with AI',
      'h2.desc': 'We look inside your daily workflow with Gemini, ChatGPT, or Claude to cut repetitive tasks so you stop losing afternoons replying or building things by hand.',
      'h2.cta': 'Organize my workday',
      'h3.title': 'Websites built to sell, not just look pretty',
      'h3.desc': 'A clear mobile-first site that explains what you do in 5 seconds and sends clients straight to your WhatsApp. Zero clutter.',
      'h3.cta': 'Talk about a website',
      'proj.eyebrow': 'Real work',
      'proj.title': 'What I built and where I train my ear.',
      'proj.lead': 'A real online store organized with its owner and my electronic music playground.',
      'proj.behance': 'See my work on Behance',
      'p1.tag': 'Real web project',
      'p1.title': 'Garumar · Clear, organized online store',
      'p1.desc': 'Having a thousand products means nothing if shoppers get lost and leave. We reorganized the catalog, brand identity, and flow side by side with the owner so buying feels effortless.',
      'p1.visit': 'Visit garumar.com',
      'p1.cta': 'Talk about your site',
      'p2.tag': 'Sound experimentation · Voice node',
      'p2.title': 'Jibril · Electronic music lab',
      'p2.desc': 'My trap and electronic lab. Where I test rhythm, tension, and silences that carry straight into how I communicate on business projects.',
      'p2.visit': 'Listen on SoundCloud',
      'p2.cta': 'Message about music',
      'story.eyebrow': 'Behind the scenes',
      'story.title': 'FROM BELOW',
      'story.p1': 'I’m Gabriel. I started from the bottom, studying and working very young. I learned fast that without consistency and clarity, pretty ideas mean nothing.',
      'story.p2': 'I became self-taught out of necessity and never stopped: I own mistakes quickly, ask what I don’t know, and enjoy teaching whatever I learn. Simple rules from home: stay grateful, add real value, and never gatekeep.',
      'story.p3': 'I spent 8 years across radio, streaming, agencies, and projects of every size. The biggest fact I took away: the problem is rarely money or effort; it is that nobody sits down to fix the basics and speak clearly.',
      'proof.eyebrow': 'The Journey',
      'proof.title': 'Concrete facts, straight up.',
      'pr1.title': '8 years in radio, streaming & design',
      'pr1.desc': 'Learned to speak plainly, respect real timing, and explain complex ideas so anyone gets them on the first try.',
      'pr2.title': 'International agencies',
      'pr2.desc': 'Worked with demanding teams where I saw what actually drives results and what is pure decoration.',
      'pr3.title': 'Daily applied AI in real businesses',
      'pr3.desc': 'I don’t repeat video hype: I use Gemini, ChatGPT, and Claude every single day to design, code, and solve real problems.',
      'pr4.title': 'Testimonial',
      'pr4.marker': '[REAL CLIENT TESTIMONIAL]',
      'close.eyebrow': 'Direct contact',
      'close.title': 'Want to bring order to your business with AI?',
      'close.lead': 'Message me on WhatsApp, tell me what you do and where you feel stuck today, and we’ll look at it straight up.',
      'foot.home': 'Home',
      'foot.contact': 'Contact',
      'foot.copy': 'Gabriel Salas · Interactive portfolio',
      'foot.top': 'Back to top',
      'voz.mutedBtn': 'Muted by default',
      'voz.unmutedBtn': 'Audio enabled (no track loaded)',
      'voz.mutedStatus': 'Audio stays muted by default.',
      'voz.unmutedStatus': 'Ready to play once your track is uploaded.',
      'wa.hero': 'Hi Gabi, I saw your site and want to bring order to my business with AI.',
      'wa.cabeza': 'Hi Gabi, I checked out your Head node and want to sort out my website and messaging.',
      'wa.vision': 'Hi Gabi, I saw your site and want to talk about applying AI in my company.',
      'wa.voz': 'Hi Gabi, I listened to Jibril on SoundCloud and wanted to reach out.',
      'wa.pecho': 'Hi Gabi, I read your story and wanted to chat directly.',
      'wa.manos': 'Hi Gabi, I want to learn how to use real AI tools in my daily work.',
      'wa.piernas': 'Hi Gabi, I want to build a solid base before automating my business.',
      'wa.h1': 'Hi Gabi, I wanted to ask about an AI talk or training for my business.',
      'wa.h2': 'Hi Gabi, I want 1-on-1 guidance to organize my workday with AI.',
      'wa.h3': 'Hi Gabi, I need a clear website that brings real client inquiries.',
      'wa.garumar': 'Hi Gabi, I saw your work on garumar.com and wanted to talk about a site.',
      'wa.soundcloud': 'Hi Gabi, I listened to your tracks on SoundCloud and wanted to reach out.',
      'wa.close': 'Hi Gabi, I checked your site and want to talk about bringing order and AI into my business.',
    }),
  });

  let currentLang = 'es';
  const splitInstances = new Map();

  // Declarative 6-node metadata (with ES/EN preview hooks)
  const NODES = Object.freeze({
    cabeza: {
      pose: 'cabeza',
      zone: { es: '01 · Cabeza', en: '01 · Head' },
      hook: { es: 'Ordenar la cabeza antes de gastar en tecnología', en: 'Get clarity before spending on tech' },
      origin: '50% 15%',
      mobileTransform: 'scale(1.06)',
      desktopTransform: 'scale(1.16)',
    },
    vision: {
      pose: 'cabeza',
      zone: { es: '02 · Visión', en: '02 · Vision' },
      hook: { es: 'Acompañarte de verdad para que entiendas lo que usás', en: 'Real accompaniment so you understand what you use' },
      origin: '50% 18%',
      mobileTransform: 'scale(1.06)',
      desktopTransform: 'scale(1.16)',
    },
    voz: {
      pose: 'voz',
      zone: { es: '03 · Música y ritmo', en: '03 · Music & rhythm' },
      hook: { es: 'Por qué decir menos vende más que hablar de más', en: 'Why saying less often sells more' },
      origin: '50% 22%',
      mobileTransform: 'scale(1.06)',
      desktopTransform: 'scale(1.14)',
    },
    pecho: {
      pose: 'pecho',
      zone: { es: '04 · Pecho', en: '04 · Chest' },
      hook: { es: 'De abajo, sin humo y diciendo las cosas como son', en: 'From the ground up, zero hype, straight talk' },
      origin: '50% 42%',
      mobileTransform: 'scale(1.05)',
      desktopTransform: 'scale(1.1)',
    },
    manos: {
      pose: 'pecho',
      zone: { es: '05 · Manos', en: '05 · Hands' },
      hook: { es: 'Usar lo que sirve, no juntar apps de moda', en: 'Use what works, stop hoarding apps' },
      origin: '50% 48%',
      mobileTransform: 'scale(1.05)',
      desktopTransform: 'scale(1.08)',
    },
    piernas: {
      pose: 'piernas',
      zone: { es: '06 · Piernas', en: '06 · Legs' },
      hook: { es: 'Sin base firme, cualquier sistema se cae', en: 'Without solid basics, any system breaks' },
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
