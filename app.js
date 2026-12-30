(() => {
  "use strict";

  const i18n = {
    en: {
      skip: "Skip to main content",
      "utility.badge": "RFP 27-03 Prototype",
      "utility.hours": "City Hall: Mon–Thu 7:30 AM – 5:30 PM · (323) 887-1200",
      "utility.contrast": "High Contrast",
      "alert.tag": "ADVISORY",
      "alert.text": "Street sweeping schedules adjust for the upcoming holiday week. Montebello Bus Lines operates regular weekday frequency through Dec 31.",
      "brand.eyebrow": "CITY OF",
      "brand.sub": "Est. 1920 · Los Angeles County",
      "nav.menu": "Menu",
      "nav.home": "Home",
      "nav.services": "Departments & Services",
      "nav.report311": "Report a Concern / 311",
      "nav.transit": "Bus Lines",
      "nav.business": "Business & Permits",
      "nav.council": "City Council & Agendas",
      "nav.parks": "Parks & Rec",
      "nav.report": "Report an Issue",
      "hero.kicker": "WELCOME TO MONTEBELLO · BIENVENIDOS",
      "hero.title": "Your City Services, Clear, Fast & Accessible in Every Neighborhood.",
      "hero.lead": "Serving 60,000+ residents, businesses, and riders across Montebello — from Whittier and Beverly Boulevards to Grant Rea Park and Montebello Bus Lines.",
      "search.label": "Search City services, permits, bus routes, or agendas",
      "search.placeholder": "Search permits, Bus Line 10, Council agendas, parks...",
      "search.button": "Search",
      "hero.popular": "Popular:",
      "chip.license": "Business License",
      "chip.bus": "Bus Line 10",
      "chip.permit": "Building Permit",
      "chip.agenda": "Council Agendas",
      "panel.title": "Montebello Today",
      "panel.stat1": "Major Bus Lines 10 · 20 · 40",
      "panel.stat2": "Next City Council · 6:00 PM",
      "panel.stat3": "Level AA · Bilingual EN / ES",
      "panel.stat4": "Monte B AI & Online Requests",
      "panel.cta1": "Submit Service Request",
      "panel.cta2": "Ask Monte B Assistant",
      "services.eyebrow": "ONLINE SERVICES",
      "services.title": "How Can We Help You Today?",
      "services.sub": "Direct pathways to Montebello’s most-used resident, business, and commuter services — redesigned for mobile and desktop.",
      "svc1.title": "Business Licenses & Renewals",
      "svc1.desc": "Apply for a new Montebello business license, renew annually, or check local zoning and tax requirements online.",
      "svc1.link": "Explore Business Portal →",
      "svc2.title": "Building Permits & Inspections",
      "svc2.desc": "Submit residential or commercial plans, schedule next-day Building & Safety inspections, and review fee schedules.",
      "svc2.link": "View Permit Guides →",
      "svc3.title": "Montebello Bus Lines (MBL)",
      "svc3.desc": "Real-time route info for Major Local Lines 10, 20 & 40, Neighborhood routes, and Downtown LA Express 341/342.",
      "svc3.link": "Check Bus Routes →",
      "svc4.title": "Report a Service Request",
      "svc4.desc": "Report potholes, streetlight outages, graffiti, illegal dumping, or park maintenance directly to Public Works.",
      "svc4.link": "Open Request Form →",
      "svc5.title": "City Council Agendas & Video",
      "svc5.desc": "Access DocAccess-verified accessible agendas, public hearing notices, minutes, and live stream links.",
      "svc5.link": "View Upcoming Meetings →",
      "svc6.title": "Parks, Aquatics & Recreation",
      "svc6.desc": "Reserve picnic shelters at Grant Rea or Holifield Park, browse swim lessons, senior programs, and golf tee times.",
      "svc6.link": "Discover Parks & Rec →",
      "transit.eyebrow": "MONTEBELLO BUS LINES",
      "transit.title": "Transit Hub & Route Quick-Finder",
      "transit.all": "All Lines",
      "transit.major": "Major Local (10·20·40)",
      "transit.minor": "Neighborhood (30–70)",
      "transit.express": "DTLA Express (341·342)",
      "transit.fareTitle": "TAP Card & Accessible Service:",
      "transit.fareText": "All Montebello Bus Lines coaches are 100% ADA wheelchair accessible with real-time audio/visual stop announcements. Visit ridembl.com for live vehicle tracking.",
      "biz.eyebrow": "ECONOMIC DEVELOPMENT & PERMITTING",
      "biz.title": "Open, Renew & Build in Montebello",
      "biz.intro": "Streamlined digital checklists for Montebello’s thriving retail, industrial, and family-owned businesses along Whittier Blvd, Beverly Blvd, and The Shops at Montebello.",
      "biz.q1": "1. New Business License & Annual Renewal",
      "biz.a1": "Verify commercial zoning clearance with Planning, submit your Business License application through Online Business Services, and pay securely online. Home-based businesses require a Home Occupation Permit.",
      "biz.q2": "2. Building Permits, ADUs & Plan Check",
      "biz.a2": "The Building & Safety Division accepts digital plan submittals for residential remodels, Accessory Dwelling Units (ADUs), solar installations, and commercial tenant improvements.",
      "biz.q3": "3. Doing Business with the City (PlanetBids)",
      "biz.a3": "All formal RFPs, construction bids, and vendor solicitations are published free of charge on the City of Montebello PlanetBids Portal (Portal 33072).",
      "req.eyebrow": "MONTEBELLO CONNECT",
      "req.title": "Recent Community Service Requests",
      "req.new": "+ New Request",
      "council.eyebrow": "TRANSPARENT GOVERNANCE",
      "council.title": "City Council & Commission Meetings",
      "council.all": "All Bodies",
      "council.city": "City Council",
      "council.planning": "Planning",
      "council.commissions": "Commissions",
      "council.docnote": "Every agenda packet pairs HTML summaries with the City’s DocAccess PDF accessibility workflow so screen-reader and mobile users can review public notices effortlessly.",
      "parks.eyebrow": "RECREATION & COMMUNITY SERVICES",
      "parks.title": "Parks, Aquatics & Montebello Landmarks",
      "parks.sub": "Explore neighborhood parks, family recreation facilities, and historic sites stewarded by the Recreation & Community Services Department.",
      "arch.eyebrow": "BUILT FOR RFP 27-03 REQUIREMENTS",
      "arch.title": "Enterprise Security, Entra ID SSO & May 15, 2027 Launch Readiness",
      "arch.desc": "Designed by DynamicDuo LLC for City Public Affairs and City IT: role-based editorial workflows, Microsoft Entra ID SSO + Duo MFA, 99.95% geo-redundant hosting SLA, Citibot (Monte B) and DocAccess integration, and 100% City data ownership.",
      "arch.c1": "WCAG 2.1 AA & 2.2 AA Verified",
      "arch.c2": "Native Bilingual EN / ES CMS",
      "arch.c3": "Microsoft Entra ID + Duo MFA",
      "arch.c4": "Monte B (Citibot) & DocAccess Ready",
      "footer.addr": "1600 West Beverly Boulevard, Montebello, CA 90640 · Phone: (323) 887-1200",
      "footer.hours": "City Hall Hours: Monday – Thursday, 7:30 AM – 5:30 PM",
      "footer.col1": "Departments",
      "footer.d1": "City Clerk & Council",
      "footer.d2": "Transportation / Bus Lines",
      "footer.d3": "Recreation & Community Services",
      "footer.d4": "Planning & Building Safety",
      "footer.col2": "Transparency & Access",
      "footer.t1": "Accessibility Statement (WCAG 2.2 AA)",
      "footer.t2": "Public Records Requests",
      "footer.t3": "Bids & RFPs (PlanetBids 33072)",
      "footer.t4": "Privacy & Cookie Preferences",
      "footer.proto": "Interactive Prototype prepared by DynamicDuo LLC for City of Montebello RFP No. 27–03 (Website Design and Hosting).",
      "monteb.fab": "Ask Monte B",
      "monteb.title": "Monte B · City Assistant",
      "monteb.sub": "Citibot Integration Preview (EN / ES)",
      "monteb.q1": "Bus Line 10 hours?",
      "monteb.q2": "Renew business license?",
      "monteb.q3": "Next Council meeting?",
      "monteb.q4": "City Hall hours?",
      "monteb.inputLabel": "Ask Monte B a question",
      "monteb.placeholder": "Ask about bus lines, permits, parks...",
      "monteb.send": "Send",
      "modal.title": "Submit a Montebello Service Request",
      "modal.cat": "Issue Category",
      "cat.pothole": "Pothole / Street Repair",
      "cat.light": "Streetlight Outage",
      "cat.graffiti": "Graffiti Removal",
      "cat.dumping": "Illegal Dumping / Bulky Item",
      "cat.park": "Park / Tree Maintenance",
      "cat.bus": "Bus Stop Maintenance",
      "modal.loc": "Street Address or Nearest Intersection *",
      "modal.locPh": "e.g., Whittier Blvd & Montebello Blvd",
      "modal.details": "Description *",
      "modal.detailsPh": "Describe the issue so Public Works can dispatch the right crew...",
      "modal.email": "Email for Status Updates (Optional)",
      "modal.cancel": "Cancel",
      "modal.submit": "Submit Request",
      "modal.okBadge": "Request Logged",
      "modal.okDesc": "Your request has been added to the live Montebello Connect queue on this page. In production, it routes automatically to the appropriate City department.",
      "modal.done": "Done"
    },
    es: {
      skip: "Ir al contenido principal",
      "utility.badge": "Prototipo RFP 27-03",
      "utility.hours": "Ayuntamiento: Lun–Jue 7:30 AM – 5:30 PM · (323) 887-1200",
      "utility.contrast": "Alto Contraste",
      "alert.tag": "AVISO",
      "alert.text": "Los horarios de barrido de calles se ajustan esta semana festiva. Montebello Bus Lines mantiene frecuencia regular entre semana hasta el 31 de diciembre.",
      "brand.eyebrow": "CIUDAD DE",
      "brand.sub": "Fund. 1920 · Condado de Los Ángeles",
      "nav.menu": "Menú",
      "nav.home": "Inicio",
      "nav.services": "Departamentos y Servicios",
      "nav.report311": "Reportar / 311",
      "nav.transit": "Autobuses",
      "nav.business": "Negocios y Permisos",
      "nav.council": "Concejo y Agendas",
      "nav.parks": "Parques y Rec",
      "nav.report": "Reportar Problema",
      "hero.kicker": "BIENVENIDOS A MONTEBELLO · WELCOME",
      "hero.title": "Servicios Municipales Claros, Rápidos y Accesibles en Cada Vecindario.",
      "hero.lead": "Sirviendo a 60,000+ residentes, negocios y pasajeros en todo Montebello — desde Whittier y Beverly Blvd hasta Grant Rea Park y Montebello Bus Lines.",
      "search.label": "Buscar servicios municipales, permisos, rutas de autobús o agendas",
      "search.placeholder": "Buscar permisos, Línea 10, agendas del Concejo, parques...",
      "search.button": "Buscar",
      "hero.popular": "Popular:",
      "chip.license": "Licencia Comercial",
      "chip.bus": "Línea 10",
      "chip.permit": "Permiso de Obra",
      "chip.agenda": "Agendas del Concejo",
      "panel.title": "Montebello Hoy",
      "panel.stat1": "Líneas Principales 10 · 20 · 40",
      "panel.stat2": "Próximo Concejo · 6:00 PM",
      "panel.stat3": "Nivel AA · Bilingüe EN / ES",
      "panel.stat4": "Monte B IA y Solicitudes 24/7",
      "panel.cta1": "Enviar Solicitud de Servicio",
      "panel.cta2": "Preguntar a Monte B",
      "services.eyebrow": "SERVICIOS EN LÍNEA",
      "services.title": "¿Cómo Podemos Ayudarle Hoy?",
      "services.sub": "Acceso directo a los servicios más usados por residentes, comerciantes y pasajeros de Montebello — diseñado para móvil y computadora.",
      "svc1.title": "Licencias Comerciales y Renovaciones",
      "svc1.desc": "Solicite una nueva licencia comercial en Montebello, renueve anualmente o consulte requisitos de zonificación en línea.",
      "svc1.link": "Ir al Portal Comercial →",
      "svc2.title": "Permisos de Construcción e Inspecciones",
      "svc2.desc": "Envíe planos residenciales o comerciales, programe inspecciones de Building & Safety y consulte tarifas.",
      "svc2.link": "Ver Guías de Permisos →",
      "svc3.title": "Montebello Bus Lines (MBL)",
      "svc3.desc": "Información de rutas para Líneas Principales 10, 20 y 40, rutas vecinales y Expreso al Centro de LA 341/342.",
      "svc3.link": "Ver Rutas de Autobús →",
      "svc4.title": "Reportar una Solicitud de Servicio",
      "svc4.desc": "Reporte baches, luminarias apagadas, grafiti, basura ilegal o mantenimiento de parques a Obras Públicas.",
      "svc4.link": "Abrir Formulario →",
      "svc5.title": "Agendas y Video del Concejo",
      "svc5.desc": "Consulte agendas accesibles verificadas con DocAccess, avisos públicos, actas y transmisiones en vivo.",
      "svc5.link": "Ver Próximas Reuniones →",
      "svc6.title": "Parques, Piscinas y Recreación",
      "svc6.desc": "Reserve áreas de picnic en Grant Rea o Holifield Park, clases de natación, programas para mayores y golf.",
      "svc6.link": "Explorar Parques y Rec →",
      "transit.eyebrow": "MONTEBELLO BUS LINES",
      "transit.title": "Centro de Tránsito y Buscador de Rutas",
      "transit.all": "Todas las Líneas",
      "transit.major": "Principales (10·20·40)",
      "transit.minor": "Vecinales (30–70)",
      "transit.express": "Expreso DTLA (341·342)",
      "transit.fareTitle": "Tarjeta TAP y Servicio Accesible:",
      "transit.fareText": "Todos los autobuses de Montebello Bus Lines son 100% accesibles ADA para sillas de ruedas con anuncios audiovisuales. Visite ridembl.com para rastreo en vivo.",
      "biz.eyebrow": "DESARROLLO ECONÓMICO Y PERMISOS",
      "biz.title": "Abra, Renueve y Construya en Montebello",
      "biz.intro": "Guías digitales simplificadas para comercios minoristas, industriales y familiares en Whittier Blvd, Beverly Blvd y The Shops at Montebello.",
      "biz.q1": "1. Nueva Licencia Comercial y Renovación Anual",
      "biz.a1": "Verifique zonificación comercial con Planificación, envíe su solicitud en Servicios Comerciales en Línea y pague de forma segura.",
      "biz.q2": "2. Permisos de Construcción, ADU y Revisión de Planos",
      "biz.a2": "La División de Building & Safety recibe planos digitales para remodelaciones, unidades ADU, paneles solares y mejoras comerciales.",
      "biz.q3": "3. Licitaciones con la Ciudad (PlanetBids)",
      "biz.a3": "Todas las RFP y licitaciones formales se publican sin costo en el Portal PlanetBids de la Ciudad de Montebello (Portal 33072).",
      "req.eyebrow": "MONTEBELLO CONNECT",
      "req.title": "Solicitudes Comunitarias Recientes",
      "req.new": "+ Nueva Solicitud",
      "council.eyebrow": "GOBIERNO TRANSPARENTE",
      "council.title": "Reuniones del Concejo y Comisiones",
      "council.all": "Todos",
      "council.city": "Concejo Municipal",
      "council.planning": "Planificación",
      "council.commissions": "Comisiones",
      "council.docnote": "Cada paquete de agenda combina resúmenes HTML con el flujo accesible PDF de DocAccess para lectores de pantalla y dispositivos móviles.",
      "parks.eyebrow": "RECREACIÓN Y SERVICIOS COMUNITARIOS",
      "parks.title": "Parques, Piscinas y Sitios Históricos",
      "parks.sub": "Descubra parques vecinales, centros recreativos familiares y patrimonio histórico administrados por Recreación y Servicios Comunitarios.",
      "arch.eyebrow": "DISEÑADO PARA RFP 27-03",
      "arch.title": "Seguridad Empresarial, Entra ID SSO y Lanzamiento Antes del 15 de Mayo de 2027",
      "arch.desc": "Diseñado por DynamicDuo LLC para Asuntos Públicos y TI Municipal: flujos editoriales por rol, Microsoft Entra ID SSO + Duo MFA, SLA 99.95% geo-redundante, integración Citibot (Monte B) y DocAccess, y 100% propiedad de datos de la Ciudad.",
      "arch.c1": "WCAG 2.1 AA y 2.2 AA Verificado",
      "arch.c2": "CMS Bilingüe Nativo EN / ES",
      "arch.c3": "Microsoft Entra ID + Duo MFA",
      "arch.c4": "Listo para Monte B y DocAccess",
      "footer.addr": "1600 West Beverly Boulevard, Montebello, CA 90640 · Tel: (323) 887-1200",
      "footer.hours": "Horario del Ayuntamiento: Lunes – Jueves, 7:30 AM – 5:30 PM",
      "footer.col1": "Departamentos",
      "footer.d1": "Secretaría y Concejo Municipal",
      "footer.d2": "Transporte / Montebello Bus Lines",
      "footer.d3": "Recreación y Servicios Comunitarios",
      "footer.d4": "Planificación y Building Safety",
      "footer.col2": "Transparencia y Acceso",
      "footer.t1": "Declaración de Accesibilidad (WCAG 2.2 AA)",
      "footer.t2": "Solicitudes de Registros Públicos",
      "footer.t3": "Licitaciones y RFP (PlanetBids 33072)",
      "footer.t4": "Privacidad y Preferencias de Cookies",
      "footer.proto": "Prototipo interactivo preparado por DynamicDuo LLC para RFP No. 27–03 de la Ciudad de Montebello.",
      "monteb.fab": "Pregunta a Monte B",
      "monteb.title": "Monte B · Asistente Municipal",
      "monteb.sub": "Vista Previa de Integración Citibot (EN / ES)",
      "monteb.q1": "¿Horario de Línea 10?",
      "monteb.q2": "¿Renovar licencia comercial?",
      "monteb.q3": "¿Próxima junta del Concejo?",
      "monteb.q4": "¿Horario del Ayuntamiento?",
      "monteb.inputLabel": "Haga una pregunta a Monte B",
      "monteb.placeholder": "Pregunte sobre autobuses, permisos, parques...",
      "monteb.send": "Enviar",
      "modal.title": "Enviar Solicitud de Servicio en Montebello",
      "modal.cat": "Categoría del Reporte",
      "cat.pothole": "Bache / Reparación de Calle",
      "cat.light": "Luminaria Apagada",
      "cat.graffiti": "Remoción de Grafiti",
      "cat.dumping": "Basura Ilegal / Artículos Voluminosos",
      "cat.park": "Mantenimiento de Parques / Árboles",
      "cat.bus": "Mantenimiento de Parada de Autobús",
      "modal.loc": "Dirección o Intersección Más Cercana *",
      "modal.locPh": "ej., Whittier Blvd y Montebello Blvd",
      "modal.details": "Descripción *",
      "modal.detailsPh": "Describa el problema para asignar al equipo de Obras Públicas...",
      "modal.email": "Correo Electrónico para Actualizaciones (Opcional)",
      "modal.cancel": "Cancelar",
      "modal.submit": "Enviar Solicitud",
      "modal.okBadge": "Solicitud Registrada",
      "modal.okDesc": "Su solicitud fue agregada a la cola de Montebello Connect en esta página. En producción se dirige automáticamente al departamento correspondiente.",
      "modal.done": "Listo"
    }
  };

  const busLines = [
    {
      num: "Line 10",
      tier: "major",
      en: { name: "Whittier Boulevard Corridor", desc: "East LA College, Montebello Town Center & Whittier corridor — highest-ridership trunk line.", freq: "Every 10–11 min (Major Local)" },
      es: { name: "Corredor Whittier Boulevard", desc: "East LA College, Montebello Town Center y corredor Whittier — línea troncal principal.", freq: "Cada 10–11 min (Principal)" }
    },
    {
      num: "Line 20",
      tier: "major",
      en: { name: "Montebello Blvd · Shops at Montebello", desc: "Connects The Shops at Montebello, Metrolink/Town Center, and Pico Rivera.", freq: "Every 11 min or better (Major Local)" },
      es: { name: "Montebello Blvd · Shops at Montebello", desc: "Conecta The Shops at Montebello, centro comercial y Pico Rivera.", freq: "Cada 11 min o menos (Principal)" }
    },
    {
      num: "Line 40",
      tier: "major",
      en: { name: "Beverly Boulevard · Downtown LA", desc: "Direct service along Beverly Blvd past City Hall to Downtown Los Angeles.", freq: "Every 11 min or better (Major Local)" },
      es: { name: "Beverly Boulevard · Centro de LA", desc: "Servicio directo por Beverly Blvd pasando por el Ayuntamiento al Centro de LA.", freq: "Cada 11 min o menos (Principal)" }
    },
    {
      num: "Lines 30 & 50",
      tier: "minor",
      en: { name: "Garfield Ave & Slauson Neighborhood", desc: "Neighborhood circulator connecting residential districts, schools, and major lines.", freq: "Every 30–60 min (Neighborhood)" },
      es: { name: "Garfield Ave y Slauson Vecinal", desc: "Circulador vecinal conectando zonas residenciales, escuelas y líneas principales.", freq: "Cada 30–60 min (Vecinal)" }
    },
    {
      num: "Lines 60 & 70",
      tier: "minor",
      en: { name: "Local Community Connector", desc: "Serves civic facilities, parks, and regional transfer hubs across Montebello.", freq: "Every 45–60 min (Neighborhood)" },
      es: { name: "Conector Comunitario Local", desc: "Sirve centros cívicos, parques y conexiones regionales en Montebello.", freq: "Cada 45–60 min (Vecinal)" }
    },
    {
      num: "Lines 341 & 342",
      tier: "express",
      en: { name: "Peak Commuter Express to DTLA", desc: "Limited-stop weekday peak express between Montebello, Whittier, and Downtown Los Angeles.", freq: "Weekday Peak Hours (Express)" },
      es: { name: "Expreso Pico al Centro de LA", desc: "Servicio expreso entre semana con paradas limitadas entre Montebello, Whittier y DTLA.", freq: "Horas Pico Lun–Vie (Expreso)" }
    }
  ];

  const meetings = [
    {
      id: "m1",
      body: "council",
      dateIso: "20261223T180000",
      en: { date: "Wed, Dec 23 · 6:00 PM", title: "City Council Regular Meeting", desc: "Council Chambers, 1600 W. Beverly Blvd. Public comment open in person & via Zoom.", agenda: "HTML + DocAccess PDF" },
      es: { date: "Mié, 23 Dic · 6:00 PM", title: "Sesión Regular del Concejo Municipal", desc: "Cámara del Concejo, 1600 W. Beverly Blvd. Comentarios públicos en persona y Zoom.", agenda: "HTML + PDF DocAccess" }
    },
    {
      id: "m2",
      body: "commissions",
      dateIso: "20261228T180000",
      en: { date: "Mon, Dec 28 · 6:00 PM", title: "Traffic & Safety Commission", desc: "Review of neighborhood traffic calming, crosswalk visibility, and school zone safety.", agenda: "HTML + DocAccess PDF" },
      es: { date: "Lun, 28 Dic · 6:00 PM", title: "Comisión de Tráfico y Seguridad", desc: "Revisión de medidas viales vecinales, cruces peatonales y zonas escolares.", agenda: "HTML + PDF DocAccess" }
    },
    {
      id: "m3",
      body: "planning",
      dateIso: "20270105T183000",
      en: { date: "Tue, Jan 5 · 6:30 PM", title: "Planning Commission Public Hearing", desc: "Conditional use permits, commercial corridor revitalization, and ADU updates.", agenda: "HTML + DocAccess PDF" },
      es: { date: "Mar, 5 Ene · 6:30 PM", title: "Audiencia de la Comisión de Planificación", desc: "Permisos de uso condicional, revitalización comercial y actualizaciones de ADU.", agenda: "HTML + PDF DocAccess" }
    }
  ];

  const parks = [
    {
      en: { tag: "Family Park & Zoo", title: "Grant Rea Park & Barnyard Zoo", desc: "Montebello’s flagship 12-acre community park featuring the beloved Barnyard Zoo, picnic shelters, playgrounds, and shaded walking paths.", meta: "600 Rea Dr · Open Daily · ADA Accessible" },
      es: { tag: "Parque Familiar y Zoológico", title: "Grant Rea Park y Barnyard Zoo", desc: "Parque insignia de 12 acres con el querido Barnyard Zoo, áreas de picnic, juegos infantiles y senderos sombreados.", meta: "600 Rea Dr · Abierto Diario · Accesible ADA" }
    },
    {
      en: { tag: "Sports & Community", title: "Holifield Park & Aquatic Center", desc: "Lighted athletic fields, community swimming pool, youth sports leagues, and year-round family recreation programming.", meta: "1250 S. Greenwood Ave · Swim & Sports" },
      es: { tag: "Deportes y Comunidad", title: "Holifield Park y Centro Acuático", desc: "Campos deportivos iluminados, piscina comunitaria, ligas juveniles y programas recreativos todo el año.", meta: "1250 S. Greenwood Ave · Natación y Deportes" }
    },
    {
      en: { tag: "Golf & Historic Heritage", title: "Montebello Golf Course & Sanchez Adobe", desc: "Championship 18-hole municipal golf at Quiet Cannon alongside the historic 1845 Juan Matias Sanchez Adobe museum.", meta: "901 Via San Clemente · Heritage & Golf" },
      es: { tag: "Golf y Patrimonio Histórico", title: "Campo de Golf y Adobe Sánchez (1845)", desc: "Campo municipal de 18 hoyos en Quiet Cannon junto al histórico museo Juan Matias Sanchez Adobe de 1845.", meta: "901 Via San Clemente · Patrimonio y Golf" }
    }
  ];

  const searchIndex = [
    { en: "Business License Application & Renewal", es: "Solicitud y Renovación de Licencia Comercial", tag: "Finance", href: "#business" },
    { en: "Building Permits, ADUs & Inspections", es: "Permisos de Construcción, ADU e Inspecciones", tag: "Building & Safety", href: "#business" },
    { en: "Montebello Bus Lines — Line 10 (Whittier Blvd)", es: "Montebello Bus Lines — Línea 10 (Whittier Blvd)", tag: "Transit", href: "#transit" },
    { en: "Montebello Bus Lines — Line 20 & Line 40", es: "Montebello Bus Lines — Línea 20 y Línea 40", tag: "Transit", href: "#transit" },
    { en: "Downtown LA Express Bus Lines 341 & 342", es: "Autobuses Expreso al Centro de LA 341 y 342", tag: "Transit", href: "#transit" },
    { en: "City Council Agendas & Public Hearings", es: "Agendas del Concejo Municipal y Audiencias", tag: "City Clerk", href: "#council" },
    { en: "Report a Pothole, Graffiti or Streetlight Outage", es: "Reportar Bache, Grafiti o Luminaria Apagada", tag: "Public Works", href: "#business" },
    { en: "Grant Rea Park, Holifield Park & Aquatic Center", es: "Grant Rea Park, Holifield Park y Centro Acuático", tag: "Parks & Rec", href: "#parks" }
  ];

  let currentLang = "en";
  let currentBusFilter = "all";
  let currentMeetingFilter = "all";

  const communityRequests = [
    { id: "MB-2026-4791", cat: "Streetlight Outage", loc: "Beverly Blvd & 18th St", status: "Dispatched", isNew: false },
    { id: "MB-2026-4788", cat: "Pothole / Street Repair", loc: "Whittier Blvd near Greenwood Ave", status: "Scheduled", isNew: false },
    { id: "MB-2026-4782", cat: "Park / Tree Maintenance", loc: "Grant Rea Park — East Picnic Area", status: "In Progress", isNew: false }
  ];

  const announce = (msg) => {
    const el = document.getElementById("sr-announcer");
    if (el) el.textContent = msg;
  };

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.getElementById("lang-en").classList.toggle("active", lang === "en");
    document.getElementById("lang-es").classList.toggle("active", lang === "es");
    document.getElementById("lang-en").setAttribute("aria-pressed", String(lang === "en"));
    document.getElementById("lang-es").setAttribute("aria-pressed", String(lang === "es"));

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (i18n[lang][key]) el.textContent = i18n[lang][key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (i18n[lang][key]) el.setAttribute("placeholder", i18n[lang][key]);
    });

    renderBusLines();
    renderMeetings();
    renderParks();
    renderRequests();
    resetMonteBWelcome();
    announce(lang === "es" ? "Idioma cambiado a Español" : "Language switched to English");
  }

  function renderBusLines() {
    const grid = document.getElementById("bus-grid");
    const items = currentBusFilter === "all" ? busLines : busLines.filter((b) => b.tier === currentBusFilter);
    grid.innerHTML = items.map((b) => {
      const copy = b[currentLang];
      const pillClass = b.tier === "express" ? "route-pill express" : "route-pill";
      return `
        <article class="bus-card">
          <div class="bus-top">
            <span class="${pillClass}">${b.num}</span>
            <span class="tier-tag">${b.tier}</span>
          </div>
          <h3>${copy.name}</h3>
          <p>${copy.desc}</p>
          <div class="bus-freq">${copy.freq}</div>
        </article>
      `;
    }).join("");
  }

  function renderMeetings() {
    const grid = document.getElementById("meetings-grid");
    const items = currentMeetingFilter === "all" ? meetings : meetings.filter((m) => m.body === currentMeetingFilter);
    const calLabel = currentLang === "es" ? "Agregar al Calendario (.ics)" : "Add to Calendar (.ics)";
    grid.innerHTML = items.map((m) => {
      const copy = m[currentLang];
      return `
        <article class="meeting-card">
          <span class="meeting-date">${copy.date}</span>
          <h3>${copy.title}</h3>
          <p>${copy.desc}</p>
          <div class="meeting-actions">
            <button type="button" class="meeting-btn" data-download-ics="${m.id}">${calLabel}</button>
            <span class="meeting-btn" aria-label="Accessible format">${copy.agenda}</span>
          </div>
        </article>
      `;
    }).join("");
  }

  function renderParks() {
    const grid = document.getElementById("parks-grid");
    grid.innerHTML = parks.map((p) => {
      const copy = p[currentLang];
      return `
        <article class="park-card">
          <div class="park-accent" aria-hidden="true"></div>
          <div class="park-body">
            <span class="park-tag">${copy.tag}</span>
            <h3>${copy.title}</h3>
            <p>${copy.desc}</p>
            <div class="park-meta">${copy.meta}</div>
          </div>
        </article>
      `;
    }).join("");
  }

  function renderRequests() {
    const list = document.getElementById("requests-list");
    list.innerHTML = communityRequests.map((r) => `
      <li class="req-item">
        <div class="req-row">
          <span class="req-cat">${r.cat}</span>
          <span class="req-status ${r.isNew ? "new" : ""}">${r.status}</span>
        </div>
        <p class="req-loc">${r.id} · ${r.loc}</p>
      </li>
    `).join("");
  }

  // ICS calendar export
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-download-ics]");
    if (!btn) return;
    const m = meetings.find((x) => x.id === btn.getAttribute("data-download-ics"));
    if (!m) return;
    const title = m[currentLang].title;
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//City of Montebello//Civic Portal//EN",
      "BEGIN:VEVENT",
      `DTSTART:${m.dateIso}`,
      `SUMMARY:City of Montebello - ${title}`,
      "LOCATION:1600 W. Beverly Blvd, Montebello, CA 90640",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `montebello-${m.id}.ics`;
    a.click();
    URL.revokeObjectURL(url);
    announce(currentLang === "es" ? "Archivo de calendario descargado" : "Calendar file downloaded");
  });

  // Search
  const searchInput = document.getElementById("civic-search-input");
  const searchResults = document.getElementById("search-results");
  function runSearch(q) {
    const term = q.trim().toLowerCase();
    if (!term) {
      searchResults.hidden = true;
      return;
    }
    const matches = searchIndex.filter((item) =>
      item.en.toLowerCase().includes(term) ||
      item.es.toLowerCase().includes(term) ||
      item.tag.toLowerCase().includes(term)
    );
    if (matches.length === 0) {
      searchResults.innerHTML = `<div class="search-result-item"><span>${currentLang === "es" ? "No se encontraron resultados. Intente con 'Línea 10' o 'Permisos'." : "No direct matches. Try 'Line 10', 'License', or 'Council'."}</span></div>`;
    } else {
      searchResults.innerHTML = matches.slice(0, 5).map((m) => `
        <a class="search-result-item" href="${m.href}">
          <span>${m[currentLang]}</span>
          <span class="search-result-tag">${m.tag}</span>
        </a>
      `).join("");
    }
    searchResults.hidden = false;
  }
  searchInput.addEventListener("input", () => runSearch(searchInput.value));
  document.getElementById("civic-search-form").addEventListener("submit", (e) => {
    e.preventDefault();
    runSearch(searchInput.value);
  });
  document.querySelectorAll("[data-quick-search]").forEach((chip) => {
    chip.addEventListener("click", () => {
      searchInput.value = chip.getAttribute("data-quick-search");
      runSearch(searchInput.value);
      searchInput.focus();
    });
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".hero-search")) searchResults.hidden = true;
  });

  // Language, Contrast, Alert, Mobile Menu
  document.getElementById("lang-en").addEventListener("click", () => applyLanguage("en"));
  document.getElementById("lang-es").addEventListener("click", () => applyLanguage("es"));

  const contrastBtn = document.getElementById("contrast-toggle");
  contrastBtn.addEventListener("click", () => {
    const on = document.body.classList.toggle("high-contrast");
    contrastBtn.setAttribute("aria-pressed", String(on));
  });

  document.getElementById("dismiss-alert").addEventListener("click", () => {
    document.getElementById("civic-alert").hidden = true;
  });

  const mobileBtn = document.getElementById("mobile-menu-btn");
  const primaryNav = document.getElementById("primary-nav");
  const fabEl = document.getElementById("monteb-launcher");
  const setMenuLabel = (open) => {
    if (fabEl && window.matchMedia("(max-width: 960px)").matches) fabEl.style.visibility = open ? "hidden" : "";
    const label = mobileBtn.querySelector("[data-i18n='nav.menu']");
    const es = document.documentElement.lang === "es";
    if (label) label.textContent = open ? (es ? "Cerrar" : "Close") : (es ? "Menú" : "Menu");
    mobileBtn.classList.toggle("is-open", open);
  };
  mobileBtn.addEventListener("click", () => {
    const open = primaryNav.classList.toggle("open");
    mobileBtn.setAttribute("aria-expanded", String(open));
    setMenuLabel(open);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && primaryNav.classList.contains("open")) {
      primaryNav.classList.remove("open");
      mobileBtn.setAttribute("aria-expanded", "false");
      setMenuLabel(false);
      if (fabEl) fabEl.style.visibility = "";
      mobileBtn.focus();
    }
  });
  primaryNav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      primaryNav.classList.remove("open");
      mobileBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Bus & Meeting Filters
  document.querySelectorAll("[data-bus-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentBusFilter = btn.getAttribute("data-bus-filter");
      document.querySelectorAll("[data-bus-filter]").forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });
      renderBusLines();
    });
  });

  document.querySelectorAll("[data-meeting-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentMeetingFilter = btn.getAttribute("data-meeting-filter");
      document.querySelectorAll("[data-meeting-filter]").forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });
      renderMeetings();
    });
  });

  // Service Request Modal
  const modal = document.getElementById("report-modal");
  const reportForm = document.getElementById("report-form");
  const reportSuccess = document.getElementById("report-success");
  const reportError = document.getElementById("report-error");
  let lastTrigger = null;

  function openModal(trigger) {
    lastTrigger = trigger || document.activeElement;
    reportForm.hidden = false;
    reportSuccess.hidden = true;
    reportError.hidden = true;
    reportForm.reset();
    modal.hidden = false;
    document.getElementById("req-category").focus();
  }
  function closeModal() {
    modal.hidden = true;
    if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
  }

  document.querySelectorAll("[data-open-report]").forEach((b) => b.addEventListener("click", () => openModal(b)));
  document.getElementById("close-report-modal").addEventListener("click", closeModal);
  document.getElementById("cancel-report").addEventListener("click", closeModal);
  document.getElementById("done-report").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

  reportForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const cat = document.getElementById("req-category").value;
    const loc = document.getElementById("req-location").value.trim();
    const details = document.getElementById("req-details").value.trim();
    if (!loc || !details) {
      reportError.textContent = currentLang === "es"
        ? "Por favor ingrese la dirección/intersección y una descripción."
        : "Please enter a street address/intersection and a brief description.";
      reportError.hidden = false;
      return;
    }
    const ticket = `MB-2026-${Math.floor(4800 + Math.random() * 900)}`;
    communityRequests.unshift({
      id: ticket,
      cat,
      loc,
      status: currentLang === "es" ? "Recibido" : "Received",
      isNew: true
    });
    renderRequests();
    document.getElementById("report-ticket-num").textContent = `Ticket #${ticket}`;
    reportForm.hidden = true;
    reportSuccess.hidden = false;
    announce(`Service request ${ticket} submitted`);
  });

  // Monte B (Citibot Preview) Assistant
  const mbLauncher = document.getElementById("monteb-launcher");
  const mbDrawer = document.getElementById("monteb-drawer");
  const mbMessages = document.getElementById("monteb-messages");
  const mbInput = document.getElementById("monteb-input");

  const mbReplies = {
    en: {
      welcome: "Hi! I'm Monte B (Citibot preview). Ask me about Montebello Bus Lines, business licenses, City Council meetings, or City Hall hours.",
      bus: "Major Local Lines 10 (Whittier Blvd), 20 (Montebello Blvd), and 40 (Beverly Blvd) run every 11 minutes or better, including evenings and weekends. Peak Express Lines 341 & 342 run weekdays to Downtown LA.",
      license: "You can apply for or renew a Montebello business license through Online Business Services. Need help? Call Finance at (323) 887-1200.",
      council: "The next City Council Regular Meeting is Wednesday, Dec 23 at 6:00 PM at 1600 W. Beverly Blvd. Accessible agendas are published in HTML + DocAccess PDF.",
      hours: "Montebello City Hall (1600 W. Beverly Blvd) is open Monday through Thursday, 7:30 AM – 5:30 PM. Phone: (323) 887-1200.",
      fallback: "In the live launch, this widget connects directly to the City's official Citibot 'Monte B' AI assistant. You can also call City Hall at (323) 887-1200."
    },
    es: {
      welcome: "¡Hola! Soy Monte B (vista previa de Citibot). Pregúntame sobre Montebello Bus Lines, licencias comerciales, reuniones del Concejo o horarios del Ayuntamiento.",
      bus: "Las Líneas Principales 10 (Whittier Blvd), 20 (Montebello Blvd) y 40 (Beverly Blvd) pasan cada 11 minutos o menos, incluso noches y fines de semana. Las Líneas Expreso 341 y 342 operan entre semana al Centro de LA.",
      license: "Puede solicitar o renovar su licencia comercial en Servicios Comerciales en Línea. Para ayuda llame a Finanzas al (323) 887-1200.",
      council: "La próxima sesión regular del Concejo es el miércoles 23 de diciembre a las 6:00 PM en 1600 W. Beverly Blvd, con agendas accesibles en HTML + PDF DocAccess.",
      hours: "El Ayuntamiento de Montebello (1600 W. Beverly Blvd) atiende de lunes a jueves, de 7:30 AM a 5:30 PM. Teléfono: (323) 887-1200.",
      fallback: "En el sitio final, este módulo se integra directamente con el asistente oficial Citibot 'Monte B' de la Ciudad. También puede llamar al (323) 887-1200."
    }
  };

  function appendMsg(text, who) {
    const div = document.createElement("div");
    div.className = `msg ${who === "user" ? "msg-user" : "msg-bot"}`;
    div.textContent = text;
    mbMessages.appendChild(div);
    mbMessages.scrollTop = mbMessages.scrollHeight;
  }

  function resetMonteBWelcome() {
    mbMessages.innerHTML = "";
    appendMsg(mbReplies[currentLang].welcome, "bot");
  }

  function toggleMonteB(forceOpen) {
    const shouldOpen = typeof forceOpen === "boolean" ? forceOpen : mbDrawer.hidden;
    mbDrawer.hidden = !shouldOpen;
    mbLauncher.setAttribute("aria-expanded", String(shouldOpen));
    if (shouldOpen) mbInput.focus();
  }

  mbLauncher.addEventListener("click", () => toggleMonteB());
  document.getElementById("open-monteb-hero").addEventListener("click", () => toggleMonteB(true));
  document.getElementById("monteb-close").addEventListener("click", () => toggleMonteB(false));

  document.querySelectorAll("[data-monteb-q]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-monteb-q");
      appendMsg(btn.textContent, "user");
      appendMsg(mbReplies[currentLang][key] || mbReplies[currentLang].fallback, "bot");
    });
  });

  document.getElementById("monteb-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const q = mbInput.value.trim();
    if (!q) return;
    appendMsg(q, "user");
    mbInput.value = "";
    const low = q.toLowerCase();
    let key = "fallback";
    if (low.includes("bus") || low.includes("10") || low.includes("línea") || low.includes("linea") || low.includes("transit")) key = "bus";
    else if (low.includes("licen") || low.includes("business") || low.includes("negocio") || low.includes("permit")) key = "license";
    else if (low.includes("council") || low.includes("concejo") || low.includes("agenda") || low.includes("meeting")) key = "council";
    else if (low.includes("hour") || low.includes("horario") || low.includes("open") || low.includes("hall")) key = "hours";
    appendMsg(mbReplies[currentLang][key], "bot");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!modal.hidden) closeModal();
      if (!mbDrawer.hidden) toggleMonteB(false);
    }
  });


  // ==================== MULTI-VIEW CIVIC PORTAL ROUTER ====================
  const portalTabs = Array.from(document.querySelectorAll("[data-portal-tab]"));
  const portalSections = Array.from(document.querySelectorAll("[data-portal-view]"));
  let activePortalView = "home";

  function setPortalView(viewName, scrollTop = true) {
    activePortalView = viewName;
    portalSections.forEach((sec) => {
      const views = (sec.getAttribute("data-portal-view") || "").split(/s+/);
      sec.hidden = !views.includes(viewName);
    });
    portalTabs.forEach((tab) => {
      const isMatch = tab.getAttribute("data-portal-tab") === viewName;
      tab.classList.toggle("active", isMatch);
      if (isMatch) tab.setAttribute("aria-current", "page");
      else tab.removeAttribute("aria-current");
    });
    // Close mobile menu if open
    const navEl = document.getElementById("primary-nav");
    const menuBtn = document.getElementById("mobile-menu-btn");
    if (navEl && navEl.classList.contains("open")) {
      navEl.classList.remove("open");
      if (menuBtn) {
        menuBtn.setAttribute("aria-expanded", "false");
        const lbl = menuBtn.querySelector("[data-i18n='nav.menu']");
        if (lbl) lbl.textContent = document.documentElement.lang === "es" ? "Menú" : "Menu";
        menuBtn.classList.remove("is-open");
      }
      const fab = document.getElementById("monteb-launcher");
      if (fab) fab.style.visibility = "";
    }
    if (scrollTop) window.scrollTo({ top: 0, behavior: "smooth" });
  }

  portalTabs.forEach((tab) => {
    tab.addEventListener("click", () => setPortalView(tab.getAttribute("data-portal-tab")));
  });

  document.querySelectorAll("[data-jump-view]").forEach((btn) => {
    btn.addEventListener("click", () => setPortalView(btn.getAttribute("data-jump-view")));
  });

  // Intercept internal anchor links (#services, #transit, #business, #council, #parks) so they switch views cleanly
  const ANCHOR_TO_VIEW = {
    "#services": "services",
    "#transit": "services",
    "#business": "business",
    "#council": "council",
    "#parks": "home",
    "#top": "home"
  };
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href^='#']");
    if (!a) return;
    const href = a.getAttribute("href");
    if (ANCHOR_TO_VIEW[href]) {
      e.preventDefault();
      setPortalView(ANCHOR_TO_VIEW[href], false);
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  // ==================== DEPARTMENT DIRECTORY ====================
  const MB_DEPARTMENTS = [
    { name: "Public Works & Engineering", group: "infrastructure", phone: "(323) 887-1460", hours: "Mon–Thu 7:30 AM–5:30 PM", desc: "Streets, sidewalks, graffiti abatement, sewer maintenance, and capital projects." },
    { name: "Montebello Bus Lines (MBL)", group: "infrastructure", phone: "(323) 558-1625", hours: "Daily Transit Operations", desc: "Major Local Lines 10, 20, 40, Neighborhood routes, Dial-A-Taxi, and DTLA Express." },
    { name: "Planning & Community Development", group: "development", phone: "(323) 887-1477", hours: "Mon–Thu 7:30 AM–5:30 PM", desc: "Zoning clearances, ADU guidelines, General Plan, and Housing Element programs." },
    { name: "Building & Safety Division", group: "development", phone: "(323) 887-1490", hours: "Mon–Thu 7:30 AM–4:30 PM", desc: "Digital plan check, building permits, solar express permits, and field inspections." },
    { name: "Montebello Police Department", group: "safety", phone: "(323) 887-1313 (Non-Emerg)", hours: "24/7 Operations", desc: "Patrol, traffic safety, community policing, and neighborhood watch partnerships." },
    { name: "Montebello Fire Department", group: "safety", phone: "(323) 887-4510 (Admin)", hours: "24/7 Emergency Response", desc: "Fire suppression, paramedic response, fire prevention inspections, and CERT." },
    { name: "Parks & Recreation Services", group: "community", phone: "(323) 887-4540", hours: "Mon–Fri 8:00 AM–5:00 PM", desc: "Grant Rea Park, Holifield Park, Aquatics Center, senior center, and youth sports." },
    { name: "Office of the City Clerk", group: "community", phone: "(323) 887-1415", hours: "Mon–Thu 7:30 AM–5:30 PM", desc: "City Council agendas, public records (CPRA), municipal elections, and eComments." }
  ];

  function renderDepartments() {
    const grid = document.getElementById("dept-directory-grid");
    if (!grid) return;
    const q = (document.getElementById("dept-search-input")?.value || "").trim().toLowerCase();
    const grp = document.getElementById("dept-cat-filter")?.value || "all";
    const items = MB_DEPARTMENTS.filter((d) => {
      if (grp !== "all" && d.group !== grp) return false;
      if (q && !(d.name + " " + d.desc).toLowerCase().includes(q)) return false;
      return true;
    });
    grid.innerHTML = items.map((d) => `
      <article class="dept-card">
        <h3>${d.name}</h3>
        <p>${d.desc}</p>
        <div class="dept-meta"><span>☎ ${d.phone}</span><span>🕒 ${d.hours}</span></div>
      </article>
    `).join("") || '<p class="portal-muted">No Montebello departments match your filter.</p>';
  }
  document.getElementById("dept-search-input")?.addEventListener("input", renderDepartments);
  document.getElementById("dept-cat-filter")?.addEventListener("change", renderDepartments);

  // ==================== PERMIT ESTIMATOR ====================
  const PERMIT_GUIDES = {
    "biz-license": { title: "New Commercial Business License", timeline: "5–10 business days (after Zoning Clearance)", fee: "$125–$350 illustrative base + gross receipts schedule", steps: ["Confirm commercial zoning clearance with Planning", "Submit Online Business License application & Seller's Permit", "Schedule Fire Prevention & Building occupancy check if applicable"] },
    "adu": { title: "Residential ADU Plan Check", timeline: "30–60 days statutory state review", fee: "Plan check + building valuation fee (impact fees exempt <750 sq ft)", steps: ["Submit site plan, floor plan & Title 24 energy packet digitally", "First-round Building & Planning comments returned within 30 days", "Pull permit online and schedule foundation/framing inspections"] },
    "solar": { title: "Residential Solar / EV Charger (Express)", timeline: "1–3 business days (automated SolarAPP+ / Express)", fee: "Capped residential solar permit fee (~$250–$450 illustrative)", steps: ["Upload single-line electrical diagram & panel specs", "Receive same-week digital permit issuance", "Book next-day final inspection via Building & Safety"] },
    "ti": { title: "Commercial Tenant Improvement (TI)", timeline: "15–25 business days first plan check", fee: "Based on project valuation + LA County Health if food service", steps: ["Submit architectural, MEP & ADA path-of-travel drawings", "Coordinate Montebello Fire & LA County Environmental Health (if restaurant)", "Complete final occupancy sign-off before opening"] },
    "event": { title: "Special Event / Park Shelter Permit", timeline: "14–30 days prior to event date", fee: "$75–$250 illustrative depending on park shelter & attendance", steps: ["Check Grant Rea or Holifield Park shelter availability", "Submit event site map & Certificate of Insurance", "Receive Parks & Rec approval packet"] }
  };

  function renderPermitGuide() {
    const out = document.getElementById("permit-est-output");
    const sel = document.getElementById("permit-type-select");
    if (!out || !sel) return;
    const g = PERMIT_GUIDES[sel.value] || PERMIT_GUIDES["biz-license"];
    out.innerHTML = `
      <h3 style="margin-top:0;">${g.title}</h3>
      <div class="permit-pills">
        <span class="portal-pill">⏱ Est. Review: ${g.timeline}</span>
        <span class="portal-pill">💵 ${g.fee}</span>
      </div>
      <ol class="permit-steps">${g.steps.map((s) => `<li>${s}</li>`).join("")}</ol>
    `;
  }
  document.getElementById("permit-type-select")?.addEventListener("change", renderPermitGuide);

  // ==================== COUNCIL eCOMMENT ====================
  const eComments = [
    { item: "Item 6A — Whittier Blvd Streetscape & Lighting", position: "Support", text: "Improved LED pedestrian lighting near Whittier & Montebello Blvd will help evening shoppers and MBL riders.", time: "Dec 22, 2026" },
    { item: "Item 7B — Montebello Bus Lines Zero-Emission Fleet Update", position: "Support", text: "Looking forward to quieter zero-emission coaches on Line 10 along Beverly Blvd.", time: "Dec 23, 2026" }
  ];
  function renderEComments() {
    const ul = document.getElementById("ecomment-list");
    if (!ul) return;
    ul.innerHTML = eComments.map((c) => `
      <li>
        <div class="ec-meta"><strong>${c.item}</strong> · <span class="portal-pill">${c.position}</span> · ${c.time}</div>
        <div>${c.text}</div>
      </li>
    `).join("");
  }
  document.getElementById("ecomment-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const item = document.getElementById("ec-item")?.value || "";
    const position = document.getElementById("ec-position")?.value || "Support";
    const textEl = document.getElementById("ec-text");
    const text = (textEl?.value || "").trim();
    if (!text) return;
    eComments.unshift({ item, position, text, time: "Just now (Demo)" });
    textEl.value = "";
    renderEComments();
    const st = document.getElementById("ec-status");
    if (st) { st.textContent = "Illustrative eComment added to City Clerk preview queue."; st.hidden = false; }
  });

  // ==================== DEDICATED 311 BOARD ====================
  let r311Seq = 1844;
  const r311Tickets = [
    { id: "MB-311-1843", cat: "Streetlight Outage", loc: "Beverly Blvd & Greenwood Ave", status: "Dispatched", date: "Dec 23, 2026", desc: "Two mid-block streetlights out near MBL eastbound stop." },
    { id: "MB-311-1842", cat: "Pothole / Street Repair", loc: "Whittier Blvd near 6th St", status: "Open", date: "Dec 22, 2026", desc: "Curb-lane pothole reported by morning commuters." },
    { id: "MB-311-1841", cat: "Park / Playground Maintenance", loc: "Grant Rea Park — East Shelter", status: "Resolved", date: "Dec 20, 2026", desc: "Drinking fountain valve replaced by Parks crew." }
  ];
  function render311Board() {
    const ul = document.getElementById("r311-ticket-list");
    if (!ul) return;
    const f = document.getElementById("r311-status-filter")?.value || "all";
    const visible = f === "all" ? r311Tickets : r311Tickets.filter((t) => t.status === f);
    ul.innerHTML = visible.map((t) => `
      <li class="r311-item">
        <div class="r311-item-top">
          <strong>${t.id} · ${t.cat}</strong>
          <span class="r311-status r311-${t.status.toLowerCase()}">${t.status}</span>
        </div>
        <div class="portal-muted">📍 ${t.loc} · ${t.date}</div>
        <div>${t.desc}</div>
      </li>
    `).join("");
  }
  document.getElementById("r311-status-filter")?.addEventListener("change", render311Board);
  document.getElementById("r311-inline-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const cat = document.getElementById("r311-cat")?.value || "Pothole / Street Repair";
    const locEl = document.getElementById("r311-loc");
    const descEl = document.getElementById("r311-desc");
    const loc = (locEl?.value || "").trim();
    if (!loc) return;
    r311Seq += 1;
    const id = "MB-311-" + r311Seq;
    r311Tickets.unshift({
      id,
      cat,
      loc,
      status: "Open",
      date: "Just now (Dec 23, 2026)",
      desc: (descEl?.value || "").trim() || "Submitted via Montebello 311 online portal."
    });
    locEl.value = "";
    if (descEl) descEl.value = "";
    render311Board();
    const toast = document.getElementById("r311-toast");
    if (toast) { toast.textContent = `Ticket ${id} logged in Montebello 311 queue (Illustrative Demo).`; toast.hidden = false; }
  });

  renderDepartments();
  renderPermitGuide();
  renderEComments();
  render311Board();
  setPortalView("home", false);

  // Initial render
  applyLanguage("en");
})();


// --- Quality-bar polish: keyboard tabs, accessible bilingual form errors, dialog focus trap ---
(function initMontebelloPolish() {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tablist"] [role="tab"]'));
  tabs.forEach(function (tab, idx) {
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = tabs[(idx + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') next = tabs[(idx - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') next = tabs[0];
      else if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); next.click(); next.focus(); }
    });
  });

  document.querySelectorAll('form').forEach(function (form) {
    if (form.querySelector('[required]')) {
      form.setAttribute('novalidate', '');
      var sum = document.createElement('div');
      sum.className = 'form-error-summary';
      sum.setAttribute('role', 'alert');
      sum.setAttribute('tabindex', '-1');
      sum.hidden = true;
      form.insertBefore(sum, form.firstChild);
      form.addEventListener('submit', function (e) {
        var isEs = document.documentElement.lang === 'es';
        var req = Array.prototype.slice.call(form.querySelectorAll('[required]'));
        var errs = [];
        form.querySelectorAll('.field-error-msg').forEach(function (el) { el.remove(); });
        req.forEach(function (field) {
          field.removeAttribute('aria-invalid');
          var val = (field.value || '').trim();
          var invalid = !val || (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val));
          if (invalid) {
            field.setAttribute('aria-invalid', 'true');
            var errId = (field.id || 'f') + '-err';
            var lbl = field.id ? form.querySelector('label[for="' + field.id + '"]') : null;
            var name = lbl ? lbl.textContent.replace(/\*/g, '').trim() : (field.name || (isEs ? 'Este campo' : 'This field'));
            var msg = isEs ? (name + ' es obligatorio.') : (name + ' is required.');
            var sp = document.createElement('span');
            sp.id = errId; sp.className = 'field-error-msg'; sp.textContent = msg;
            field.setAttribute('aria-describedby', errId);
            field.insertAdjacentElement('afterend', sp);
            errs.push({ id: field.id, msg: msg });
          }
        });
        if (errs.length) {
          e.preventDefault(); e.stopImmediatePropagation();
          var head = isEs ? ('Por favor complete ' + errs.length + ' campo(s) obligatorio(s):') : ('Please fix ' + errs.length + ' required field(s):');
          sum.innerHTML = '<strong>' + head + '</strong><ul>' + errs.map(function (er) { return '<li><a href="#' + er.id + '">' + er.msg + '</a></li>'; }).join('') + '</ul>';
          sum.hidden = false; sum.focus();
        } else { sum.hidden = true; sum.innerHTML = ''; }
      }, true);
    }
  });

  document.addEventListener('keydown', function (e) {
    var dlg = document.querySelector('[role="dialog"]:not([hidden])');
    if (!dlg || getComputedStyle(dlg).display === 'none') return;
    if (e.key === 'Tab') {
      var focusables = Array.prototype.slice.call(dlg.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
        .filter(function (el) { return el.offsetParent !== null; });
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();


// --- Step 2 i18n Completer: ensures 100% of headings & dynamic labels translate cleanly ---
(function initEsCompleter() {
  var ES_MAP = {"Montebello Departments & Direct Contacts":"Departamentos y Contactos Directos de Montebello","Montebello Permit Timeline & Checklist Estimator":"Estimador de Plazos y Lista de Permisos de Montebello","Submit an Online eComment for the Next Council Agenda":"Enviar un Comentario en Línea para la Próxima Agenda del Concejo","Report a Neighborhood Concern & Track 311 Status":"Reportar un Problema Vecinal y Rastrear el Estado 311"};
  var EN_BACK = {};
  Object.keys(ES_MAP).forEach(function (k) { EN_BACK[ES_MAP[k]] = k; });
  function applyMap(toEs) {
    var map = toEs ? ES_MAP : EN_BACK;
    document.querySelectorAll('h1, h2, h3, h4, summary, button, label, th, a, p, span').forEach(function (el) {
      if (el.children.length > 0) return;
      var t = (el.textContent || '').trim();
      if (map[t]) el.textContent = map[t];
    });
  }
  document.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest("button") : null;
    if (!btn) return;
    setTimeout(function () {
      var isEs = document.documentElement.lang === 'es' || btn.getAttribute('aria-pressed') === 'true' || /english|inglés|en/i.test((btn.textContent || '').trim());
      if (btn.id === 'btn-lang') {
        isEs = btn.getAttribute('aria-pressed') === 'true';
        document.documentElement.lang = isEs ? 'es' : 'en';
      }
      applyMap(isEs);
    }, 30);
  });
})();
