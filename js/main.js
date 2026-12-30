function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ARBO Digital Studio - comportamiento del sitio
// Dato de contacto: cámbialo aquí si algún día se actualiza.
var EMAIL = 'arbodigitalstudio@gmail.com';
var WEB3FORMS_KEY = 'a7426a2e-53fe-4b70-834f-b50d67e39a51';

// Menú en celular
var menuBtn = document.querySelector('.menu');
var navEl = document.querySelector('header nav') || document.querySelector('nav');
var mobileMenuEl = document.getElementById('mobileMenu');

if (menuBtn && navEl) {
  menuBtn.addEventListener('click', function () {
    var isOpen = navEl.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
    if (mobileMenuEl) {
      mobileMenuEl.hidden = !isOpen;
    }
  });
}

// Traducción a español / inglés (persistente en localStorage)
var TRANSLATIONS = {
  es: {
    lang_btn: 'EN',
    page_title: 'ARBO Digital Studio — Soluciones digitales que hacen crecer tu negocio',
    page_desc: 'Diseñamos, desarrollamos y optimizamos experiencias digitales que generan resultados.',
    nav_home: 'Inicio',
    nav_services: 'Servicios',
    abt_t_kpi_t: 'Analítica y KPIs',
    abt_t_kpi_d: 'Seguimiento de conversiones, eventos y rendimiento comercial.',
    nav_projects: 'Proyectos',
    nav_about: 'Nosotros',
    nav_contact: 'Contacto',
    cta_contact: 'Contáctanos',
    hero_badge: 'Desarrollo web • E-commerce • Soluciones digitales',
    hero_title: 'Soluciones digitales que hacen <em>crecer</em> tu negocio.',
    hero_lead: 'Diseñamos, desarrollamos y optimizamos experiencias digitales que generan resultados.',
    cta_services: 'Conoce nuestros servicios →',
    cta_projects: 'Ver proyectos',
    hero_tagline: 'Digital solutions built for <b>growth.</b>',
    win_status: '● en línea',
    code_client: '"Tu negocio"',
    code_status: '"publicado"',
    what_we_do: 'Qué hacemos',
    card_web_title: 'Desarrollo web',
    card_web_desc: 'Sitios modernos, rápidos y a la medida.',
    card_web_link: 'Ver servicios →',
    card_ecom_title: 'E-commerce',
    card_ecom_desc: 'Tiendas enfocadas en conversión y experiencia móvil.',
    card_ecom_link: 'Ver demo →',
    card_proj_title: 'Proyectos',
    card_proj_desc: 'Casos reales y demos conceptuales.',
    card_proj_link: 'Explorar →',
    footer_tl: 'Digital solutions built for growth.',
    footer_copy: '© 2026 ARBO Digital Studio · Guatemala',

    srv_page_title: 'Servicios | ARBO Digital Studio',
    srv_page_desc: 'Desarrollo web, e-commerce, rediseño, mantenimiento y soluciones digitales a la medida.',
    srv_hero_lead: 'Soluciones digitales pensadas para rendimiento, claridad y conversión.',
    services_eyebrow: '// servicios',
    services_heading: 'Lo que hacemos',
    srv_c1_title: 'Desarrollo Web',
    srv_c1_desc: 'Sitios modernos, rápidos y a la medida.',
    srv_c2_title: 'E-commerce',
    srv_c2_desc: 'Tiendas online que convierten.',
    srv_c3_title: 'Contenido Visual',
    srv_c3_desc: 'Fotografía y producción para tu marca.',
    srv_c4_title: 'Soporte & Mantenimiento',
    srv_c4_desc: 'Tu sitio siempre actualizado y seguro.',
    lines_eyebrow: '// líneas de solución',
    lines_heading: 'Cómo organizamos los servicios de ARBO',
    lines_lead: 'Mantenemos nuestras bases (Web, Commerce, Visual y Care) y las ordenamos en líneas claras para cotizar mejor.',
    line_web_title: 'ARBO Web',
    line_shop_title: 'ARBO Commerce',
    line_ads_title: 'ARBO Marketing',
    line_kpi_title: 'ARBO Analytics',
    line_care_title: 'ARBO Care',
    badge_primary: 'Servicio principal',
    badge_upcoming: 'Próximamente',
    badge_phase: 'Fase 2',
    badge_addon: 'Servicio complementario',
    line_web_desc: 'Páginas web corporativas, landing pages y sitios informativos enfocados en velocidad y conversión.',
    line_shop_desc: 'Tiendas online, catálogos digitales y soluciones de comercio electrónico listas para vender en móvil.',
    line_ads_desc: 'Publicidad en Facebook e Instagram, campañas para conseguir clientes y promoción de negocios.',
    line_kpi_desc: 'Dashboards, reportes, análisis de ventas, KPIs y seguimiento del rendimiento comercial.',
    line_care_desc: 'Mantenimiento web, actualizaciones, soporte técnico y mejoras continuas.',
    cta_quote: 'Cotizar →',
    cta_ask: 'Consultar →',
    cta_plans: 'Ver planes →',
    process_eyebrow: '// proceso',
    process_heading: 'Un proceso simple, sin sorpresas',
    process_lead: 'Cada etapa se prueba antes de pasar a la siguiente.',
    step1_t: 'Descubrimiento',
    step1_d: 'Entendemos tu negocio, tu público y tus objetivos.',
    step2_t: 'Diseño',
    step2_d: 'Te mostramos una propuesta visual antes de programar.',
    step3_t: 'Desarrollo y pruebas',
    step3_d: 'Construimos y probamos en móvil y escritorio.',
    step4_t: 'Lanzamiento',
    step4_d: 'Publicamos y te damos soporte después.',
    band_heading: '¿Hablamos de tu proyecto?',
    band_lead: 'Cuéntanos qué necesitas y te respondemos con una propuesta.',

    prj_page_title: 'Proyectos | ARBO Digital Studio',
    prj_page_desc: 'Trabajos en los que participamos y ejemplos del tipo de sitios que construimos.',
    prj_eyebrow: '// proyectos y demos',
    prj_h1: 'Proyectos',
    prj_lead: 'Trabajos en los que participamos y ejemplos del tipo de sitios que construimos.',
    prj_featured_eyebrow: '// destacado',
    prj_featured_title: 'Proyecto en desarrollo',
    prj_featured_sub: 'Un trabajo real en el que participamos ahora.',
    prj_acsi_status: 'En desarrollo · pronto en acsilat.org',
    prj_acsi_title: 'Plataforma web ACSI LATAM',
    prj_acsi_desc: 'Ecosistema educativo cristiano para colegios de América Latina: programas, acreditación, recursos y formación docente. Participamos en la revisión técnica, la migración y la puesta en producción de la plataforma.',
    prj_acsi_cta: 'Ver versión de prueba →',
    prj_samples_eyebrow: '// ejemplos',
    prj_samples_title: 'Proyectos de muestra',
    prj_samples_lead: 'Ejemplos del tipo de sitios que construimos. Aquí irán más trabajos reales.',
    prj_cafe_sub: 'Café de especialidad · Carrito',
    prj_cafe_desc: 'Ejemplo de tienda con carrito.',
    prj_corp_sub: 'Agencia de lujo · Citas',
    prj_corp_title: 'Sitio corporativo',
    prj_corp_desc: 'Ejemplo para empresa de servicios.',
    prj_lead_pill: 'CAPTACIÓN',
    prj_lead_sub: 'Curso de inglés · Lead form',
    prj_lead_title: 'Landing de captación',
    prj_lead_desc: 'Ejemplo enfocado en conseguir contactos.',
    prj_demo_link: 'Ver demo interactiva →',
    prj_acsi_link: 'Visitar preview →',

    abt_page_title: 'Nosotros | ARBO Digital Studio',
    abt_page_desc: 'Conoce el enfoque de ARBO Digital Studio: estrategia, crecimiento y evolución.',
    abt_eyebrow: '// nosotros',
    abt_h1: 'Estrategia, crecimiento y evolución',
    abt_lead: 'Construimos experiencias web claras, rápidas y mantenibles para empresas en Guatemala y Latinoamérica.',
    abt_1_t: '01. Diagnóstico',
    abt_1_d: 'Entendemos tu negocio y dónde se pierden clientes.',
    abt_2_t: '02. Arquitectura',
    abt_2_d: 'Diseñamos la estructura y el sistema visual.',
    abt_3_t: '03. Implementación',
    abt_3_d: 'Publicamos con rendimiento y cuidado móvil.',
    abt_4_t: '04. Evolución',
    abt_4_d: 'Acompañamos mejoras continuas tras el lanzamiento.',
    abt_who_title: 'Tecnología, creatividad y soluciones para crecer.',
    abt_who_eyebrow: '// quiénes somos',
    abt_who_heading: 'Quiénes somos',
    abt_who_p1: 'ARBO Digital Studio es un estudio de soluciones digitales enfocado en ayudar a empresas y negocios a fortalecer su presencia online mediante el diseño, desarrollo e implementación de herramientas digitales.',
    abt_who_p2: 'Creemos que la tecnología debe facilitar el crecimiento de los negocios, mejorar la experiencia de sus clientes y abrir nuevas oportunidades con un enfoque adaptado a cada objetivo.',
    abt_mv_eyebrow: '// rumbo',
    abt_mv_heading: 'Misión y visión',
    abt_mission_t: 'Nuestra misión',
    abt_mission_d: 'Ofrecer soluciones digitales funcionales y accesibles que permitan a empresas y negocios mejorar su presencia online, optimizar sus plataformas y aprovechar las oportunidades de la tecnología.',
    abt_vision_t: 'Nuestra visión',
    abt_vision_d: 'Convertirnos en un estudio digital reconocido por desarrollar soluciones tecnológicas de calidad, construir relaciones de confianza y acompañar el crecimiento digital de nuestros clientes.',
    abt_val_eyebrow: '// valores',
    abt_val_heading: 'Nuestros valores',
    abt_v1_t: 'Calidad', abt_v1_d: 'Cuidar cada detalle de los proyectos.',
    abt_v2_t: 'Compromiso', abt_v2_d: 'Cumplir los acuerdos y objetivos establecidos.',
    abt_v3_t: 'Innovación', abt_v3_d: 'Buscar soluciones tecnológicas adecuadas.',
    abt_v4_t: 'Transparencia', abt_v4_d: 'Comunicación clara sobre costos y alcances.',
    abt_v5_t: 'Colaboración', abt_v5_d: 'Trabajar junto al cliente durante el proceso.',
    abt_proc_heading: 'Cómo trabajamos',
    abt_p1_t: 'Conocemos tu negocio', abt_p1_d: 'Escuchamos tus necesidades, objetivos, expectativas y dónde se pierden clientes.',
    abt_p2_t: 'Planificamos la solución', abt_p2_d: 'Definimos arquitectura, alcance, funcionalidades, tiempos y la inversión.',
    abt_p3_t: 'Diseñamos y desarrollamos', abt_p3_d: 'Construimos la solución digital acordada con cuidado visual y móvil.',
    abt_p4_t: 'Revisamos y entregamos', abt_p4_d: 'Realizamos pruebas, ajustes y presentamos el proyecto terminado.',
    abt_p5_t: 'Te acompañamos', abt_p5_d: 'Ofrecemos mantenimiento, soporte y evolución continua tras el lanzamiento.',
    abt_tech_eyebrow: '// stack',
    abt_tech_heading: 'Tecnologías que utilizamos',
    abt_tech_lead: 'Herramientas elegidas según el alcance, el rendimiento y el mantenimiento de cada proyecto.',
    abt_t_html_t: 'Estructura web', abt_t_html_d: 'Marcado semántico, accesible y listo para SEO.',
    abt_t_css_t: 'Diseño adaptable', abt_t_css_d: 'Sistemas visuales responsivos para móvil y escritorio.',
    abt_t_js_t: 'Interactividad', abt_t_js_d: 'Flujos ágiles, formularios y experiencia dinámica.',
    abt_t_ts_t: 'Tipado y calidad', abt_t_ts_d: 'Código más seguro y mantenible en aplicaciones web.',
    abt_t_react_t: 'Interfaces modulares', abt_t_react_d: 'Componentes escalables con React y Vite.',
    abt_t_wp_t: 'Gestión de contenidos', abt_t_wp_d: 'Sitios y catálogos administrables por tu equipo.',
    abt_t_py_t: 'Automatización y datos', abt_t_py_d: 'Scripts, integraciones y soporte técnico a medida.',
    abt_t_db_t: 'Backend y datos', abt_t_db_d: 'PostgreSQL, Supabase y SQL para integridad de datos.',
    abt_t_cloud_t: 'Cloud y CI/CD', abt_t_cloud_d: 'GitHub Actions, Cloudflare Pages y AWS (S3, CloudFront, Route 53).',
    abt_t_qa_t: 'QA y automatización', abt_t_qa_d: 'Auditorías end-to-end y pruebas con Playwright.',

    cnt_page_title: 'Contacto | ARBO Digital Studio',
    cnt_page_desc: 'Cuéntanos qué necesitas para tu sitio web o solución digital en Guatemala. Escríbenos por formulario, WhatsApp, correo, LinkedIn o Instagram.',
    cnt_h1: 'Hagamos realidad tu próximo proyecto.',
    cnt_lead: '¿Tienes una idea, necesitas mejorar tu sitio web o buscas una solución digital para tu empresa?',
    cnt_eyebrow: '// consulta de proyecto',
    cnt_form_h2: 'Cuéntanos sobre tu negocio',
    cnt_form_sub: 'Completa los detalles principales para preparar una propuesta más acertada.',
    lbl_name: 'Nombre completo',
    ph_name: 'Ej. Sofía Morales',
    lbl_company: 'Empresa',
    ph_company: 'Nombre de tu empresa o proyecto',
    lbl_email: 'Correo electrónico',
    lbl_phone: 'Número de teléfono',
    lbl_service: 'Servicio de interés',
    opt_select: 'Selecciona una opción',
    srv_opt_web: 'Desarrollo web',
    srv_opt_redesign: 'Rediseño de sitio web',
    srv_opt_shop: 'Tienda online',
    srv_opt_visual: 'Contenido visual',
    srv_opt_care: 'Mantenimiento web',
    srv_opt_custom: 'Desarrollo personalizado',
    srv_opt_other: 'Otro',
    lbl_budget: 'Presupuesto estimado',
    lbl_optional: '(opcional)',
    bud_none: 'Prefiero no especificar / Seleccionar rango',
    bud_1: 'Menos de Q3,000',
    bud_5: 'Más de Q25,000',
    bud_adv: 'Necesito asesoría',
    lbl_desc: 'Descripción del proyecto',
    ph_desc: 'Cuéntanos qué quieres lograr, qué funciones necesitas o qué te gustaría mejorar...',
    btn_send: 'Enviar consulta',
    btn_sending: 'Enviando...',
    info_email: 'Correo corporativo',
    info_wa: 'WhatsApp empresarial',
    help_h3: '¿No sabes exactamente qué necesitas?',
    help_p: 'No te preocupes. Cuéntanos qué quieres mejorar en tu negocio y te ayudaremos a identificar una solución adecuada.',
    confirm_title: '¡Consulta recibida, {name}!',
    confirm_body: 'Recibimos tu información{service}. Revisaremos los detalles y te responderemos a la brevedad.',
    confirm_service: ' sobre <b>{service}</b>',
    confirm_reset: 'Enviar otra consulta',
    err_send: 'No se pudo enviar el mensaje. Intenta de nuevo en unos minutos.',
    err_net: 'Hubo un problema de conexión al enviar. Intenta de nuevo o escríbenos por WhatsApp.',
    wa_text: 'Hola ARBO Digital Studio, me gustaría consultar sobre un proyecto.'
  },
  en: {
    lang_btn: 'ES',
    page_title: 'ARBO Digital Studio — Digital solutions built for growth',
    page_desc: 'We design, build, and optimize digital experiences that drive results.',
    nav_home: 'Home',
    nav_services: 'Services',
    nav_projects: 'Projects',
    nav_about: 'About',
    nav_contact: 'Contact',
    cta_contact: 'Contact us',
    hero_badge: 'Web development • E-commerce • Digital solutions',
    hero_title: 'Digital solutions built for <em>growth</em>.',
    hero_lead: 'We design, build, and optimize digital experiences that drive results.',
    cta_services: 'Explore our services →',
    cta_projects: 'View projects',
    hero_tagline: 'Digital solutions built for <b>growth.</b>',
    win_status: '● online',
    code_client: '"Your business"',
    code_status: '"published"',
    what_we_do: 'What we do',
    card_web_title: 'Web development',
    card_web_desc: 'Modern, fast, custom-built websites.',
    card_web_link: 'See services →',
    card_ecom_title: 'E-commerce',
    card_ecom_desc: 'Stores focused on conversion and mobile UX.',
    card_ecom_link: 'View demo →',
    card_proj_title: 'Projects',
    card_proj_desc: 'Real client work and concept demos.',
    card_proj_link: 'Explore →',
    footer_tl: 'Digital solutions built for growth.',
    footer_copy: '© 2026 ARBO Digital Studio · Guatemala',

    srv_page_title: 'Services | ARBO Digital Studio',
    srv_page_desc: 'Web development, e-commerce, redesign, maintenance, and custom digital solutions.',
    srv_hero_lead: 'Digital solutions built for performance, clarity, and conversion.',
    services_eyebrow: '// services',
    services_heading: 'What we do',
    srv_c1_title: 'Web Development',
    srv_c1_desc: 'Modern, fast, custom-built websites.',
    srv_c2_title: 'E-commerce',
    srv_c2_desc: 'Online stores that convert.',
    srv_c3_title: 'Visual Content',
    srv_c3_desc: 'Photography and production for your brand.',
    srv_c4_title: 'Support & Maintenance',
    srv_c4_desc: 'Your site always updated and secure.',
    lines_eyebrow: '// solution lines',
    lines_heading: 'How we organize ARBO services',
    lines_lead: 'We keep our core pillars (Web, Commerce, Visual, and Care) organized into clear lines for better quotes.',
    line_web_title: 'ARBO Web',
    line_shop_title: 'ARBO Commerce',
    line_ads_title: 'ARBO Marketing',
    line_kpi_title: 'ARBO Analytics',
    line_care_title: 'ARBO Care',
    badge_primary: 'Core service',
    badge_upcoming: 'Coming soon',
    badge_phase: 'Phase 2',
    badge_addon: 'Add-on service',
    line_web_desc: 'Corporate websites, landing pages, and informational sites focused on speed and conversion.',
    line_shop_desc: 'Online stores, digital catalogs, and e-commerce solutions ready to sell on mobile.',
    line_ads_desc: 'Facebook and Instagram ads, client-acquisition campaigns, and business promotion.',
    line_kpi_desc: 'Dashboards, reports, sales analytics, KPIs, and commercial performance tracking.',
    line_care_desc: 'Website maintenance, updates, technical support, and continuous improvements.',
    cta_quote: 'Get a quote →',
    cta_ask: 'Inquire →',
    cta_plans: 'See plans →',
    process_eyebrow: '// process',
    process_heading: 'A simple process, no surprises',
    process_lead: 'Every stage is tested before moving to the next.',
    step1_t: 'Discovery',
    step1_d: 'We understand your business, audience, and goals.',
    step2_t: 'Design',
    step2_d: 'We show you a visual proposal before coding.',
    step3_t: 'Build & QA',
    step3_d: 'We build and test across mobile and desktop.',
    step4_t: 'Launch',
    step4_d: 'We publish and provide ongoing support.',
    band_heading: 'Ready to talk about your project?',
    band_lead: 'Tell us what you need and we will send you a tailored proposal.',

    prj_page_title: 'Projects | ARBO Digital Studio',
    prj_page_desc: 'Work we participate in and examples of the types of sites we build.',
    prj_eyebrow: '// projects & demos',
    prj_h1: 'Projects',
    prj_lead: 'Work we participate in and examples of the types of sites we build.',
    prj_featured_eyebrow: '// featured',
    prj_featured_title: 'Project in progress',
    prj_featured_sub: 'Real client work we are actively involved in.',
    prj_acsi_status: 'In progress · coming soon to acsilat.org',
    prj_acsi_title: 'ACSI LATAM web platform',
    prj_acsi_desc: 'Christian educational ecosystem for schools across Latin America: programs, accreditation, resources, and teacher training. We contribute to technical review, migration, and production rollout.',
    prj_acsi_cta: 'View preview version →',
    prj_samples_eyebrow: '// samples',
    prj_samples_title: 'Sample projects',
    prj_samples_lead: 'Examples of the types of sites we build. More real client work coming soon.',
    prj_cafe_sub: 'Specialty coffee · Cart',
    prj_cafe_desc: 'Store example with shopping cart.',
    prj_corp_sub: 'Luxury agency · Bookings',
    prj_corp_title: 'Corporate website',
    prj_corp_desc: 'Example for a service company.',
    prj_lead_pill: 'LEAD GEN',
    prj_lead_sub: 'English course · Lead form',
    prj_lead_title: 'Lead capture landing',
    prj_lead_desc: 'Example focused on generating qualified inquiries.',
    prj_demo_link: 'View interactive demo →',
    prj_acsi_link: 'Visit preview →',

    abt_page_title: 'About | ARBO Digital Studio',
    abt_page_desc: 'Learn about ARBO Digital Studio: strategy, growth, and evolution.',
    abt_eyebrow: '// about',
    abt_h1: 'Strategy, growth & evolution',
    abt_lead: 'We build clear, fast, maintainable web experiences for companies in Guatemala and Latin America.',
    abt_1_t: '01. Discovery',
    abt_1_d: 'We identify your business goals and where leads drop off.',
    abt_2_t: '02. Architecture',
    abt_2_d: 'We design the structure and visual system.',
    abt_3_t: '03. Delivery',
    abt_3_d: 'We launch with performance and mobile care.',
    abt_4_t: '04. Evolution',
    abt_4_d: 'We support continuous improvements after launch.',
    abt_who_title: 'Technology, creativity, and solutions built to grow.',
    abt_who_eyebrow: '// who we are',
    abt_who_heading: 'Who we are',
    abt_who_p1: 'ARBO Digital Studio is a digital solutions studio focused on helping businesses strengthen their online presence through the design, development, and implementation of digital tools.',
    abt_who_p2: 'We believe technology should simplify business growth, improve customer experience, and unlock new opportunities tailored to each goal.',
    abt_mv_eyebrow: '// direction',
    abt_mv_heading: 'Mission & vision',
    abt_mission_t: 'Our mission',
    abt_mission_d: 'Deliver functional, accessible digital solutions that help businesses improve their online presence, optimize their platforms, and capture new opportunities.',
    abt_vision_t: 'Our vision',
    abt_vision_d: 'Become a recognized digital studio known for quality engineering, lasting trust, and ongoing support as our clients grow.',
    abt_val_eyebrow: '// values',
    abt_val_heading: 'Our values',
    abt_v1_t: 'Quality', abt_v1_d: 'Caring for every detail of the project.',
    abt_v2_t: 'Commitment', abt_v2_d: 'Delivering on agreed scope and goals.',
    abt_v3_t: 'Innovation', abt_v3_d: 'Choosing the right technology for each case.',
    abt_v4_t: 'Transparency', abt_v4_d: 'Clear communication around costs and scope.',
    abt_v5_t: 'Collaboration', abt_v5_d: 'Working side by side with the client throughout.',
    abt_proc_heading: 'How we work',
    abt_p1_t: 'Understand your business', abt_p1_d: 'We listen to your goals, expectations, and where leads drop off.',
    abt_p2_t: 'Plan the solution', abt_p2_d: 'We define architecture, scope, features, timelines, and investment.',
    abt_p3_t: 'Design & build', abt_p3_d: 'We craft the agreed solution with mobile and visual care.',
    abt_p4_t: 'Review & deliver', abt_p4_d: 'We run QA, refinements, and present the finished work.',
    abt_p5_t: 'Ongoing partnership', abt_p5_d: 'We provide maintenance, support, and continuous evolution after launch.',
    abt_tech_eyebrow: '// stack',
    abt_tech_heading: 'Technologies we use',
    abt_tech_lead: 'Tools chosen around scope, performance, and long-term maintainability.',
    abt_t_html_t: 'Web structure', abt_t_html_d: 'Semantic, accessible markup ready for SEO.',
    abt_t_css_t: 'Responsive design', abt_t_css_d: 'Visual systems that adapt across mobile and desktop.',
    abt_t_js_t: 'Interactivity', abt_t_js_d: 'Fast flows, forms, and dynamic UX.',
    abt_t_ts_t: 'Typing & reliability', abt_t_ts_d: 'Safer, more maintainable code for web apps.',
    abt_t_react_t: 'Modular interfaces', abt_t_react_d: 'Scalable components with React and Vite.',
    abt_t_wp_t: 'Content management', abt_t_wp_d: 'Sites and catalogs your team can manage.',
    abt_t_py_t: 'Automation & data', abt_t_py_d: 'Scripts, integrations, and tailored technical support.',
    abt_t_db_t: 'Backend & data', abt_t_db_d: 'PostgreSQL, Supabase, and SQL for data integrity.',
    abt_t_cloud_t: 'Cloud & CI/CD', abt_t_cloud_d: 'GitHub Actions, Cloudflare Pages, and AWS (S3, CloudFront, Route 53).',
    abt_t_qa_t: 'QA & automation', abt_t_qa_d: 'End-to-end audits and testing with Playwright.',

    cnt_page_title: 'Contact | ARBO Digital Studio',
    cnt_page_desc: 'Tell us what you need for your website or digital solution in Guatemala. Reach out via form, WhatsApp, email, LinkedIn, or Instagram.',
    cnt_h1: 'Let’s bring your next project to life.',
    cnt_lead: 'Have an idea, need to improve your website, or looking for a digital solution for your business?',
    cnt_eyebrow: '// project inquiry',
    cnt_form_h2: 'Tell us about your business',
    cnt_form_sub: 'Fill in the key details so we can prepare a more accurate proposal.',
    lbl_name: 'Full name',
    ph_name: 'e.g. Sofia Morales',
    lbl_company: 'Company',
    ph_company: 'Your company or project name',
    lbl_email: 'Email address',
    lbl_phone: 'Phone number',
    lbl_service: 'Service of interest',
    opt_select: 'Select an option',
    srv_opt_web: 'Web development',
    srv_opt_redesign: 'Website redesign',
    srv_opt_shop: 'Online store',
    srv_opt_visual: 'Visual content',
    srv_opt_care: 'Website maintenance',
    srv_opt_custom: 'Custom development',
    srv_opt_other: 'Other',
    lbl_budget: 'Estimated budget',
    lbl_optional: '(optional)',
    bud_none: 'Prefer not to specify / Select range',
    bud_1: 'Under Q3,000',
    bud_5: 'Over Q25,000',
    bud_adv: 'I need guidance',
    lbl_desc: 'Project description',
    ph_desc: 'Tell us what you want to achieve, features you need, or what to improve...',
    btn_send: 'Send inquiry',
    btn_sending: 'Sending...',
    info_email: 'Corporate email',
    info_wa: 'Business WhatsApp',
    help_h3: 'Not sure exactly what you need?',
    help_p: 'No worries. Tell us what you want to improve in your business and we will help you find the right fit.',
    confirm_title: 'Inquiry received, {name}!',
    confirm_body: 'We received your details{service}. We will review everything and get back to you shortly.',
    confirm_service: ' about <b>{service}</b>',
    confirm_reset: 'Send another inquiry',
    err_send: 'Could not send your message. Please try again in a few minutes.',
    err_net: 'There was a connection problem while sending. Try again or message us on WhatsApp.',
    wa_text: 'Hello ARBO Digital Studio, I would like to ask about a project.',
    abt_t_kpi_t: 'Analytics & KPIs', 
    abt_t_kpi_d: 'Conversion tracking, event telemetry, and commercial performance.'
  }
};

function getSavedLang() {
  var saved = localStorage.getItem('arbo_lang');
  return saved === 'en' ? 'en' : 'es';
}

function applyLanguage(lang) {
  var normalized = lang === 'en' ? 'en' : 'es';
  var dict = TRANSLATIONS[normalized] || TRANSLATIONS.es;
  document.documentElement.lang = normalized;
  localStorage.setItem('arbo_lang', normalized);

  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    var key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
    var key = el.getAttribute('data-i18n-html');
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-content]').forEach(function (el) {
    var key = el.getAttribute('data-i18n-content');
    if (dict[key]) {
      el.setAttribute('content', dict[key]);
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
    var key = el.getAttribute('data-i18n-placeholder');
    if (dict[key]) {
      el.setAttribute('placeholder', dict[key]);
    }
  });

  var toggleBtn = document.getElementById('langToggle');
  if (toggleBtn) {
    toggleBtn.textContent = dict.lang_btn;
    toggleBtn.setAttribute(
      'aria-label',
      normalized === 'es' ? 'Switch language to English' : 'Cambiar idioma a español'
    );
  }

  document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
    var isActive = btn.getAttribute('data-set-lang') === normalized;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  });

  var waFloat = document.querySelector('.wa-float');
  if (waFloat && dict.wa_text) {
    waFloat.href = 'https://wa.me/50238855882?text=' + encodeURIComponent(dict.wa_text);
  }
}

// Formulario de contacto con Web3Forms
var contactForm = document.getElementById('contactForm');
var formStatus = document.getElementById('formStatus');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    var dict = TRANSLATIONS[getSavedLang()];
    var submitBtn = contactForm.querySelector('button[type="submit"]');
    var formData = new FormData(contactForm);

    formData.append('access_key', WEB3FORMS_KEY);
    formData.append('subject', 'Nueva consulta desde ARBO Digital Studio');
    formData.append('from_name', 'ARBO Digital Studio');

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = dict.btn_sending;
    }
    if (formStatus) {
      formStatus.textContent = '';
    }

    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData
    })
      .then(function (response) {
        return response.json();
      })
      .then(function (data) {
        if (data.success) {
          var nombreCliente = formData.get('nombre') || (getSavedLang() === 'en' ? 'your inquiry' : 'tu mensaje');
          var servicioElegido = formData.get('servicio');

          if (formStatus) {
            var serviceClause = servicioElegido
              ? dict.confirm_service.replace('{service}', escapeHtml(servicioElegido))
              : '';

            formStatus.innerHTML =
              '<div class="confirm-card">' +
                '<div class="confirm-badge" aria-hidden="true">✓</div>' +
                '<div>' +
                  '<strong>' + dict.confirm_title.replace('{name}', escapeHtml(nombreCliente)) + '</strong>' +
                  '<p>' + dict.confirm_body.replace('{service}', serviceClause) + '</p>' +
                  '<button type="button" class="confirm-reset" id="newInquiryBtn">' + dict.confirm_reset + '</button>' +
                '</div>' +
              '</div>';

            var newBtn = document.getElementById('newInquiryBtn');
            if (newBtn) {
              newBtn.addEventListener('click', function () {
                formStatus.innerHTML = '';
              });
            }
          }
          contactForm.reset();
        } else {
          if (formStatus) {
            formStatus.textContent = data.message || dict.err_send;
          }
        }
      })
      .catch(function () {
        if (formStatus) {
          formStatus.textContent = dict.err_net;
        }
      })
      .finally(function () {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = dict.btn_send;
        }
      });
  });
}

document.addEventListener('DOMContentLoaded', function () {
  var savedLang = getSavedLang();
  var dict = TRANSLATIONS[savedLang];

  // Botón flotante de WhatsApp en todas las páginas (evita duplicados)
  if (!document.querySelector('.wa-float')) {
    var waLink = document.createElement('a');
    waLink.href = 'https://wa.me/50238855882?text=' + encodeURIComponent(dict.wa_text);
    waLink.className = 'wa-float';
    waLink.target = '_blank';
    waLink.rel = 'noopener noreferrer';
    waLink.setAttribute('aria-label', 'Escribir por WhatsApp a ARBO Digital Studio');
    waLink.title = 'WhatsApp';
    waLink.innerHTML =
      '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">' +
      '<path d="M20.52 3.48A11.82 11.82 0 0 0 12.07 0C5.5 0 .16 5.34.16 11.91c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.86 11.86 0 0 0 5.77 1.47h.01c6.57 0 11.91-5.34 11.91-11.91 0-3.18-1.24-6.17-3.47-8.43zm-8.45 18.33h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.85 9.85 0 0 1-1.51-5.27c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.89-9.9 9.89zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z"/>' +
      '</svg>';

    document.body.appendChild(waLink);
  }

  applyLanguage(savedLang);

  var toggleBtn = document.getElementById('langToggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      var current = getSavedLang();
      applyLanguage(current === 'es' ? 'en' : 'es');
    });
  }

  document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLanguage(btn.getAttribute('data-set-lang'));
    });
  });

  // Preseleccionar servicio en contacto.html desde la URL (?servicio=...)
  var params = new URLSearchParams(window.location.search);
  var servicioParam = params.get('servicio');
  var servicioSelect = document.getElementById('servicio');

  if (servicioParam && servicioSelect) {
    var target = servicioParam.trim().toLowerCase();
    var matched = Array.from(servicioSelect.options).find(function (opt) {
      return opt.value.trim().toLowerCase() === target;
    });

    if (matched) {
      servicioSelect.value = matched.value;
      servicioSelect.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }
});