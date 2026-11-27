/* =========================================================
   TuBrillo · Sistema de idiomas (ES / EN / 中文)
   ---------------------------------------------------------
   Cómo se usa en el HTML:
     data-i18n="clave"             → cambia el texto
     data-i18n-html="clave"        → cambia el HTML (textos con <span>, <strong>)
     data-i18n-alt="clave"         → cambia el alt de una imagen
     data-i18n-aria="clave"        → cambia el aria-label
     data-i18n-placeholder="clave" → cambia el placeholder (formularios)
   Variables: {n} se sustituye por el valor de data-n
   Desde otros scripts: i18n.t('clave'), i18n.getLang()
   ========================================================= */
(function () {
  const IDIOMAS = ['es', 'en', 'zh'];
  const POR_DEFECTO = 'es';
  const LANG_HTML = { es: 'es', en: 'en', zh: 'zh-CN' };

  const traducciones = {
    /* =====================================================
       ESPAÑOL
       ===================================================== */
    es: {
      /* --- Títulos de pestaña --- */
      'meta.title': 'TuBrillo | Joyas Personalizadas',
      'meta.products': 'Joyas | TuBrillo',
      'meta.customize': 'Personalizar Joya | TuBrillo',
      'meta.about': 'Nosotros | TuBrillo',
      'meta.contact': 'Contacto | TuBrillo',
      'meta.checkout': 'Checkout | TuBrillo',

      /* --- Menú (todas las páginas) --- */
      'nav.home': 'Inicio',
      'nav.jewelry': 'Joyas',
      'nav.pendants': 'Colgantes',
      'nav.necklaces': 'Collares',
      'nav.bracelets': 'Pulseras',
      'nav.rings': 'Anillos',
      'nav.earrings': 'Pendientes',
      'nav.customize': 'Personalizar',
      'nav.about': 'Nosotros',
      'nav.contact': 'Contacto',
      'nav.cart': 'Abrir carrito',
      'nav.menu': 'Abrir menú',
      'nav.language': 'Idioma',

      /* --- Inicio --- */
      'hero.badge': '✨ Hecho especialmente para ti',
      'hero.title': 'Joyas personalizadas que cuentan <span>tu historia</span>',
      'hero.text': 'Graba nombres, mensajes, fechas especiales… incluso en árabe. Elige diamantes, grosor y material. Tu joya única, lista en días.',
      'hero.ctaCreate': 'Crear mi joya',
      'hero.ctaCollection': 'Ver colección',
      'hero.imgAlt': 'Joyas personalizadas TuBrillo',

      'how.title': '¿Cómo funciona?',
      'how.subtitle': 'En solo 4 pasos tienes tu joya personalizada',
      'how.s1.title': 'Elige el tipo',
      'how.s1.text': 'Collar, pulsera, anillo o pendientes',
      'how.s2.title': 'Personaliza',
      'how.s2.text': 'Nombre, texto en árabe, diamantes, grosor…',
      'how.s3.title': 'Paga seguro',
      'how.s3.text': 'Tarjeta, PayPal o transferencia',
      'how.s4.title': 'Recibe',
      'how.s4.text': 'En 7-12 días laborables',

      'video.title': 'Conoce TuBrillo',
      'video.iframe': 'Vídeo: Conoce TuBrillo',

      'popular.title': 'Más populares',
      'popular.subtitle': 'Las joyas que más se personalizan este mes',
      'price.from': 'Desde {n}€',
      'btn.customize': 'Personalizar',
      'p1.title': 'Collar con Nombre',
      'p1.text': 'Oro, plata o rosa. Hasta 12 letras + diamante opcional',
      'p1.alt': 'Collar con nombre',
      'p2.title': 'Pulsera Grabada',
      'p2.text': 'Incluye opción de texto en árabe',
      'p2.alt': 'Pulsera personalizada',
      'p3.title': 'Anillo con Diamante',
      'p3.text': 'Elige grosor, talla y piedra',
      'p3.alt': 'Anillo con diamante',

      'cta.title': '¿Quieres algo único?',
      'cta.text': 'Diseña tu joya ahora. Texto en español o árabe, diamantes, grosor y acabado a tu gusto.',
      'cta.button': 'Empezar a personalizar',

      /* --- Productos --- */
      'prod.title': 'Nuestra colección',
      'prod.subtitle': 'Todas las piezas se pueden personalizar con nombre, texto en árabe, diamantes y más',
      'pr.c1.text': 'Hasta 12 letras · Diamante opcional · Texto en árabe disponible',
      'pr.c2.title': 'Collar Corazón',
      'pr.c2.text': 'Grabado incluido · Oro, plata o rosa',
      'pr.c2.alt': 'Collar corazón',
      'pr.c3.title': 'Collar Cadena Fina con accesorio',
      'pr.c3.text': 'Accesorio a elegir · Perfecto para capas',
      'pr.c3.alt': 'Collar cadena fina',
      'pr.b1.text': 'Texto en español o árabe · Varios grosores',
      'pr.b1.alt': 'Pulsera grabada',
      'pr.b2.title': 'Pulsera con Dije',
      'pr.b2.text': 'Añade diamante o piedra · Nombre personalizado',
      'pr.b2.alt': 'Pulsera con dije',
      'pr.b3.title': 'Brazalete',
      'pr.b3.text': 'Acabado brillante · Grabado interior disponible',
      'pr.b3.alt': 'Pulsera rígida',
      'pr.r1.text': 'Elige talla, grosor y tipo de piedra',
      'pr.r2.title': 'Anillo con Nombre',
      'pr.r2.text': 'Grabado frontal o interior · Ideal para regalo',
      'pr.r2.alt': 'Anillo con nombre',
      'pr.r3.title': 'Anillo Minimal',
      'pr.r3.text': 'Diseño fino · Perfecto para el día a día',
      'pr.r3.alt': 'Anillo minimal',
      'pr.e1.title': 'Pendientes con Inicial',
      'pr.e1.text': 'Una o dos iniciales · Diamante pequeño opcional',
      'pr.e1.alt': 'Pendientes personalizados',
      'pr.e2.title': 'Pendientes Aro',
      'pr.e2.text': 'Grosor a elegir · Acabado brillante',
      'pr.e2.alt': 'Pendientes aro',
      'pr.e3.title': 'Pendientes Largos',
      'pr.e3.text': 'Estilo statement · Personalización disponible',
      'pr.e3.alt': 'Pendientes largos',

      /* --- Personalizar --- */
      'cus.title': 'Diseña tu joya',
      'cus.subtitle': 'Elige cada detalle. Incluye texto en árabe si lo deseas.',
      'cus.type': 'Tipo de joya',
      'cus.material': 'Material',
      'cus.thickness': 'Grosor / Tamaño',
      'cus.stone': 'Diamante / Piedra',
      'cus.text': 'Texto a grabar',
      'cus.textPh': 'Ej: María, Te quiero, 12.06.24...',
      'cus.arabicCheck': 'Quiero el texto en árabe',
      'cus.arabicLabel': 'Texto en árabe (o déjanos traducirlo)',
      'cus.arabicPh': 'اكتب هنا أو déjanos traducirlo',
      'cus.arabicHelp': 'Si no sabes árabe, escribe en español y nosotros lo traducimos.',
      'cus.position': 'Posición del grabado',
      'cus.add': 'Añadir al carrito',
      'cus.yourJewel': 'Tu joya',
      'opt.collar': 'Collar',
      'opt.pulsera': 'Pulsera',
      'opt.anillo': 'Anillo',
      'opt.pendientes': 'Pendientes',
      'opt.plata': 'Plata 925',
      'opt.oro': 'Oro 18k',
      'opt.rosa': 'Oro Rosa 18k',
      'opt.fino': 'Fino (elegante)',
      'opt.medio': 'Medio',
      'opt.grueso': 'Grueso (statement)',
      'opt.ninguna': 'Sin piedra',
      'opt.circonita': 'Circonita',
      'opt.diamante': 'Diamante natural',
      'opt.zafiro': 'Zafiro',
      'opt.frontal': 'Frontal',
      'opt.interior': 'Interior (más discreto)',
      'opt.ambos': 'Ambos lados',
      'opt.other': 'Otro',
      'sum.type': 'Tipo:',
      'sum.material': 'Material:',
      'sum.thickness': 'Grosor:',
      'sum.stone': 'Piedra:',
      'sum.engraving': 'Grabado:',
      'sum.arabic': 'Árabe:',
      'sum.price': 'Precio estimado:',
      'sum.note': '* El precio final se confirma al añadir al carrito.',

      /* --- Nosotros --- */
      'ab.imgAlt': 'Equipo TuBrillo',
      'ab.title': 'Quiénes somos',
      'ab.p1': 'En <strong>TuBrillo</strong> creemos que una joya debe contar una historia. Por eso nos especializamos en piezas personalizadas: nombres, fechas, mensajes e incluso textos en árabe.',
      'ab.p2': 'Cada joya se fabrica con cuidado, eligiendo materiales de calidad (plata 925, oro 18k y oro rosa) y ofreciendo opciones de diamantes, grosores y acabados.',
      'ab.p3': 'Nuestro objetivo es que recibas algo único, hecho especialmente para ti o para regalar a alguien especial.',
      'ab.stat1n': '2.500+',
      'ab.stat1': 'Joyas personalizadas',
      'ab.stat2': 'Clientes satisfechos',
      'ab.stat3': 'Días de entrega',
      'ab.values': 'Lo que nos mueve',
      'ab.v1t': 'Hecho con cariño',
      'ab.v1': 'Cada pieza se revisa a mano antes de enviarse.',
      'ab.v2t': 'Materiales de calidad',
      'ab.v2': 'Plata 925, oro 18k y diamantes certificados.',
      'ab.v3t': 'Inclusivo',
      'ab.v3': 'Texto en español, árabe y otros idiomas bajo pedido.',

      /* --- Contacto --- */
      'ct.subtitle': '¿Tienes dudas sobre personalización, envíos o un pedido especial? Escríbenos',
      'ct.details': 'Datos de contacto',
      'ct.email': 'Email',
      'ct.phone': 'Teléfono / WhatsApp',
      'ct.hours': 'Horario de atención',
      'ct.hoursVal': 'Lunes a viernes · 10:00 - 18:00',
      'ct.location': 'Ubicación',
      'ct.locationVal': 'España (envíos a toda la península y Canarias)',
      'ct.subject': 'Asunto',
      'ct.s1': 'Consulta sobre personalización',
      'ct.s2': 'Estado de mi pedido',
      'ct.s3': 'Texto en árabe',
      'ct.s4': 'Pedido especial / mayorista',
      'ct.message': 'Mensaje *',
      'ct.messagePh': 'Cuéntanos qué necesitas...',
      'ct.send': 'Enviar mensaje',
      'ct.sending': 'Enviando...',
      'ct.ok': '¡Mensaje enviado! Te responderemos lo antes posible.',
      'ct.error': 'No se pudo enviar el mensaje. Inténtalo de nuevo.',
      'form.name': 'Nombre *',
      'form.email': 'Email *',

      /* --- Checkout --- */
      'co.title': 'Finalizar compra',
      'co.subtitle': 'Datos del cliente (se guardarán en la base de datos)',
      'co.fullName': 'Nombre completo *',
      'co.phone': 'Teléfono',
      'co.country': 'País',
      'co.mexico': 'México',
      'co.argentina': 'Argentina',
      'co.colombia': 'Colombia',
      'co.address': 'Dirección de envío *',
      'co.city': 'Ciudad *',
      'co.zip': 'Código postal *',
      'co.payment': 'Método de pago',
      'co.card': 'Tarjeta',
      'co.transfer': 'Transferencia',
      'co.cardNumber': 'Número de tarjeta',
      'co.expiry': 'Caducidad',
      'co.expiryPh': 'MM/AA',
      'co.summary': 'Resumen del pedido',
      'co.total': 'Total a pagar:',
      'co.pay': 'Pagar ahora de forma segura',
      'co.note': 'Tus datos se guardan en nuestra base de datos para el historial de pedidos',

      /* --- Pie de página --- */
      'footer.about': 'Joyas personalizadas hechas con cariño. Nombres, mensajes y detalles que duran para siempre.',
      'footer.aboutShort': 'Joyas personalizadas hechas con cariño.',
      'footer.shop': 'Tienda',
      'footer.allJewelry': 'Todas las joyas',
      'footer.customize': 'Personalizar',
      'footer.necklaces': 'Collares',
      'footer.bracelets': 'Pulseras',
      'footer.help': 'Ayuda',
      'footer.aboutUs': 'Sobre nosotros',
      'footer.contactLink': 'Contacto',
      'footer.shipping': 'Envíos y devoluciones',
      'footer.sizeGuide': 'Guía de tallas',
      'footer.contact': 'Contacto',
      'footer.country': 'España',
      'footer.rights': '© 2026 TuBrillo. Todos los derechos reservados.',

      /* --- Carrito --- */
      'cart.title': 'Tu carrito',
      'cart.close': 'Cerrar carrito',
      'cart.total': 'Total:',
      'cart.checkout': 'Ir a pagar',
      'cart.empty': 'Tu carrito está vacío',
      'cart.noEngraving': 'Sin grabado',
      'cart.remove': 'Eliminar',
      'nav.cartCount': 'Abrir carrito ({n} productos)',

      /* --- Mensajes de main.js --- */
      'cus.addError': 'No se ha podido añadir el producto. Falta algún elemento del configurador.',
      'cus.added': 'Producto añadido al carrito.',
      'co.empty': 'Tu carrito está vacío.',
      'co.saving': 'Guardando pedido...',
      'co.saved': '¡Pedido #{id} guardado!\nTotal: {total}€\n\nTe contactaremos en {email}',
      'co.error': 'No se pudo completar el pedido. Inténtalo de nuevo.',

      /* --- Panel de accesibilidad --- */
      'acc.skip': 'Saltar al contenido',
      'acc.open': 'Opciones de accesibilidad',
      'acc.title': 'Accesibilidad',
      'acc.close': 'Cerrar',
      'acc.textSize': 'Tamaño del texto',
      'acc.size0': 'Texto normal',
      'acc.size1': 'Texto grande',
      'acc.size2': 'Texto muy grande',
      'acc.contrast': 'Alto contraste',
      'acc.daltonic': 'Colores para daltonismo',
      'acc.readable': 'Letra fácil de leer',
      'acc.links': 'Resaltar enlaces y botones',
      'acc.motion': 'Detener animaciones',
      'acc.read': 'Leer en voz alta',
      'acc.stop': 'Detener lectura',
      'acc.readHelp': 'Lee el texto que selecciones o, si no seleccionas nada, toda la página.',
      'acc.noVoice': 'Tu navegador no permite leer en voz alta.',
      'acc.reset': 'Restablecer'
    },

    /* =====================================================
       ENGLISH
       ===================================================== */
    en: {
      'meta.title': 'TuBrillo | Personalized Jewelry',
      'meta.products': 'Jewelry | TuBrillo',
      'meta.customize': 'Customize Your Jewelry | TuBrillo',
      'meta.about': 'About Us | TuBrillo',
      'meta.contact': 'Contact | TuBrillo',
      'meta.checkout': 'Checkout | TuBrillo',

      'nav.home': 'Home',
      'nav.jewelry': 'Jewelry',
      'nav.pendants': 'Pendants',
      'nav.necklaces': 'Necklaces',
      'nav.bracelets': 'Bracelets',
      'nav.rings': 'Rings',
      'nav.earrings': 'Earrings',
      'nav.customize': 'Customize',
      'nav.about': 'About us',
      'nav.contact': 'Contact',
      'nav.cart': 'Open cart',
      'nav.menu': 'Open menu',
      'nav.language': 'Language',

      'hero.badge': '✨ Made especially for you',
      'hero.title': 'Personalized jewelry that tells <span>your story</span>',
      'hero.text': 'Engrave names, messages, special dates… even in Arabic. Choose diamonds, thickness and material. Your one-of-a-kind piece, ready in days.',
      'hero.ctaCreate': 'Create my jewelry',
      'hero.ctaCollection': 'View collection',
      'hero.imgAlt': 'TuBrillo personalized jewelry',

      'how.title': 'How does it work?',
      'how.subtitle': 'Your personalized jewelry in just 4 steps',
      'how.s1.title': 'Choose the type',
      'how.s1.text': 'Necklace, bracelet, ring or earrings',
      'how.s2.title': 'Customize',
      'how.s2.text': 'Name, Arabic text, diamonds, thickness…',
      'how.s3.title': 'Pay securely',
      'how.s3.text': 'Card, PayPal or bank transfer',
      'how.s4.title': 'Receive it',
      'how.s4.text': 'In 7–12 business days',

      'video.title': 'Get to know TuBrillo',
      'video.iframe': 'Video: Get to know TuBrillo',

      'popular.title': 'Most popular',
      'popular.subtitle': 'The most customized pieces this month',
      'price.from': 'From €{n}',
      'btn.customize': 'Customize',
      'p1.title': 'Name Necklace',
      'p1.text': 'Gold, silver or rose gold. Up to 12 letters + optional diamond',
      'p1.alt': 'Name necklace',
      'p2.title': 'Engraved Bracelet',
      'p2.text': 'Arabic text option included',
      'p2.alt': 'Personalized bracelet',
      'p3.title': 'Diamond Ring',
      'p3.text': 'Choose thickness, size and stone',
      'p3.alt': 'Diamond ring',

      'cta.title': 'Want something unique?',
      'cta.text': 'Design your jewelry now. Text in Spanish or Arabic, diamonds, thickness and finish, just the way you like.',
      'cta.button': 'Start customizing',

      'prod.title': 'Our collection',
      'prod.subtitle': 'Every piece can be personalized with a name, Arabic text, diamonds and more',
      'pr.c1.text': 'Up to 12 letters · Optional diamond · Arabic text available',
      'pr.c2.title': 'Heart Necklace',
      'pr.c2.text': 'Engraving included · Gold, silver or rose gold',
      'pr.c2.alt': 'Heart necklace',
      'pr.c3.title': 'Fine Chain Necklace with Charm',
      'pr.c3.text': 'Charm of your choice · Perfect for layering',
      'pr.c3.alt': 'Fine chain necklace',
      'pr.b1.text': 'Text in Spanish or Arabic · Several thicknesses',
      'pr.b1.alt': 'Engraved bracelet',
      'pr.b2.title': 'Charm Bracelet',
      'pr.b2.text': 'Add a diamond or stone · Custom name',
      'pr.b2.alt': 'Charm bracelet',
      'pr.b3.title': 'Bangle',
      'pr.b3.text': 'Polished finish · Inside engraving available',
      'pr.b3.alt': 'Bangle bracelet',
      'pr.r1.text': 'Choose size, thickness and type of stone',
      'pr.r2.title': 'Name Ring',
      'pr.r2.text': 'Front or inside engraving · Perfect as a gift',
      'pr.r2.alt': 'Name ring',
      'pr.r3.title': 'Minimalist Ring',
      'pr.r3.text': 'Delicate design · Perfect for everyday wear',
      'pr.r3.alt': 'Minimalist ring',
      'pr.e1.title': 'Initial Earrings',
      'pr.e1.text': 'One or two initials · Optional small diamond',
      'pr.e1.alt': 'Personalized earrings',
      'pr.e2.title': 'Hoop Earrings',
      'pr.e2.text': 'Choice of thickness · Polished finish',
      'pr.e2.alt': 'Hoop earrings',
      'pr.e3.title': 'Drop Earrings',
      'pr.e3.text': 'Statement style · Customization available',
      'pr.e3.alt': 'Drop earrings',

      'cus.title': 'Design your jewelry',
      'cus.subtitle': 'Choose every detail. Add Arabic text if you like.',
      'cus.type': 'Type of jewelry',
      'cus.material': 'Material',
      'cus.thickness': 'Thickness / Size',
      'cus.stone': 'Diamond / Stone',
      'cus.text': 'Text to engrave',
      'cus.textPh': 'E.g. María, I love you, 12.06.24...',
      'cus.arabicCheck': 'I want the text in Arabic',
      'cus.arabicLabel': 'Arabic text (or let us translate it)',
      'cus.arabicPh': 'اكتب هنا or let us translate it',
      'cus.arabicHelp': "If you don't know Arabic, write it in English or Spanish and we'll translate it.",
      'cus.position': 'Engraving position',
      'cus.add': 'Add to cart',
      'cus.yourJewel': 'Your jewelry',
      'opt.collar': 'Necklace',
      'opt.pulsera': 'Bracelet',
      'opt.anillo': 'Ring',
      'opt.pendientes': 'Earrings',
      'opt.plata': '925 Silver',
      'opt.oro': '18k Gold',
      'opt.rosa': '18k Rose Gold',
      'opt.fino': 'Thin (elegant)',
      'opt.medio': 'Medium',
      'opt.grueso': 'Thick (statement)',
      'opt.ninguna': 'No stone',
      'opt.circonita': 'Cubic zirconia',
      'opt.diamante': 'Natural diamond',
      'opt.zafiro': 'Sapphire',
      'opt.frontal': 'Front',
      'opt.interior': 'Inside (more discreet)',
      'opt.ambos': 'Both sides',
      'opt.other': 'Other',
      'sum.type': 'Type:',
      'sum.material': 'Material:',
      'sum.thickness': 'Thickness:',
      'sum.stone': 'Stone:',
      'sum.engraving': 'Engraving:',
      'sum.arabic': 'Arabic:',
      'sum.price': 'Estimated price:',
      'sum.note': '* The final price is confirmed when you add it to the cart.',

      'ab.imgAlt': 'The TuBrillo team',
      'ab.title': 'Who we are',
      'ab.p1': 'At <strong>TuBrillo</strong> we believe a piece of jewelry should tell a story. That is why we specialize in personalized pieces: names, dates, messages and even Arabic text.',
      'ab.p2': 'Every piece is carefully crafted from quality materials (925 silver, 18k gold and rose gold), with options for diamonds, thicknesses and finishes.',
      'ab.p3': 'Our goal is for you to receive something unique, made especially for you or as a gift for someone special.',
      'ab.stat1n': '2,500+',
      'ab.stat1': 'Personalized pieces',
      'ab.stat2': 'Satisfied customers',
      'ab.stat3': 'Days to delivery',
      'ab.values': 'What drives us',
      'ab.v1t': 'Made with love',
      'ab.v1': 'Every piece is checked by hand before it ships.',
      'ab.v2t': 'Quality materials',
      'ab.v2': '925 silver, 18k gold and certified diamonds.',
      'ab.v3t': 'Inclusive',
      'ab.v3': 'Text in Spanish, Arabic and other languages on request.',

      'ct.subtitle': 'Questions about customization, shipping or a special order? Write to us',
      'ct.details': 'Contact details',
      'ct.email': 'Email',
      'ct.phone': 'Phone / WhatsApp',
      'ct.hours': 'Customer service hours',
      'ct.hoursVal': 'Monday to Friday · 10:00 - 18:00',
      'ct.location': 'Location',
      'ct.locationVal': 'Spain (shipping to mainland Spain and the Canary Islands)',
      'ct.subject': 'Subject',
      'ct.s1': 'Customization question',
      'ct.s2': 'My order status',
      'ct.s3': 'Arabic text',
      'ct.s4': 'Special / wholesale order',
      'ct.message': 'Message *',
      'ct.messagePh': 'Tell us what you need...',
      'ct.send': 'Send message',
      'ct.sending': 'Sending...',
      'ct.ok': "Message sent! We'll get back to you as soon as possible.",
      'ct.error': "The message couldn't be sent. Please try again.",
      'form.name': 'Name *',
      'form.email': 'Email *',

      'co.title': 'Checkout',
      'co.subtitle': 'Customer details (they will be saved in our database)',
      'co.fullName': 'Full name *',
      'co.phone': 'Phone',
      'co.country': 'Country',
      'co.mexico': 'Mexico',
      'co.argentina': 'Argentina',
      'co.colombia': 'Colombia',
      'co.address': 'Shipping address *',
      'co.city': 'City *',
      'co.zip': 'Postcode *',
      'co.payment': 'Payment method',
      'co.card': 'Card',
      'co.transfer': 'Bank transfer',
      'co.cardNumber': 'Card number',
      'co.expiry': 'Expiry date',
      'co.expiryPh': 'MM/YY',
      'co.summary': 'Order summary',
      'co.total': 'Total to pay:',
      'co.pay': 'Pay securely now',
      'co.note': 'Your details are stored in our database for your order history',

      'footer.about': 'Personalized jewelry made with love. Names, messages and details that last forever.',
      'footer.aboutShort': 'Personalized jewelry made with love.',
      'footer.shop': 'Shop',
      'footer.allJewelry': 'All jewelry',
      'footer.customize': 'Customize',
      'footer.necklaces': 'Necklaces',
      'footer.bracelets': 'Bracelets',
      'footer.help': 'Help',
      'footer.aboutUs': 'About us',
      'footer.contactLink': 'Contact',
      'footer.shipping': 'Shipping & returns',
      'footer.sizeGuide': 'Size guide',
      'footer.contact': 'Contact',
      'footer.country': 'Spain',
      'footer.rights': '© 2026 TuBrillo. All rights reserved.',

      'cart.title': 'Your cart',
      'cart.close': 'Close cart',
      'cart.total': 'Total:',
      'cart.checkout': 'Checkout',
      'cart.empty': 'Your cart is empty',
      'cart.noEngraving': 'No engraving',
      'cart.remove': 'Remove',
      'nav.cartCount': 'Open cart ({n} items)',

      'cus.addError': "The product couldn't be added. Part of the configurator is missing.",
      'cus.added': 'Product added to cart.',
      'co.empty': 'Your cart is empty.',
      'co.saving': 'Saving order...',
      'co.saved': "Order #{id} saved!\nTotal: €{total}\n\nWe'll contact you at {email}",
      'co.error': "The order couldn't be completed. Please try again.",

      'acc.skip': 'Skip to content',
      'acc.open': 'Accessibility options',
      'acc.title': 'Accessibility',
      'acc.close': 'Close',
      'acc.textSize': 'Text size',
      'acc.size0': 'Normal text',
      'acc.size1': 'Large text',
      'acc.size2': 'Extra large text',
      'acc.contrast': 'High contrast',
      'acc.daltonic': 'Color-blind friendly colors',
      'acc.readable': 'Easy-to-read font',
      'acc.links': 'Highlight links and buttons',
      'acc.motion': 'Stop animations',
      'acc.read': 'Read aloud',
      'acc.stop': 'Stop reading',
      'acc.readHelp': 'Reads the text you select or, if nothing is selected, the whole page.',
      'acc.noVoice': "Your browser can't read aloud.",
      'acc.reset': 'Reset'
    },

    /* =====================================================
       中文 (简体)
       ===================================================== */
    zh: {
      'meta.title': 'TuBrillo | 个性化定制珠宝',
      'meta.products': '珠宝 | TuBrillo',
      'meta.customize': '定制珠宝 | TuBrillo',
      'meta.about': '关于我们 | TuBrillo',
      'meta.contact': '联系我们 | TuBrillo',
      'meta.checkout': '结算 | TuBrillo',

      'nav.home': '首页',
      'nav.jewelry': '珠宝',
      'nav.pendants': '吊坠',
      'nav.necklaces': '项链',
      'nav.bracelets': '手链',
      'nav.rings': '戒指',
      'nav.earrings': '耳环',
      'nav.customize': '定制',
      'nav.about': '关于我们',
      'nav.contact': '联系我们',
      'nav.cart': '打开购物车',
      'nav.menu': '打开菜单',
      'nav.language': '语言',

      'hero.badge': '✨ 专为你打造',
      'hero.title': '讲述<span>你的故事</span>的定制珠宝',
      'hero.text': '可刻名字、寄语、纪念日期……甚至阿拉伯文。自选钻石、粗细和材质。你的专属珠宝，几天即可完成。',
      'hero.ctaCreate': '定制我的珠宝',
      'hero.ctaCollection': '浏览系列',
      'hero.imgAlt': 'TuBrillo 定制珠宝',

      'how.title': '如何定制？',
      'how.subtitle': '只需 4 步，即可拥有专属珠宝',
      'how.s1.title': '选择款式',
      'how.s1.text': '项链、手链、戒指或耳环',
      'how.s2.title': '个性化设计',
      'how.s2.text': '名字、阿拉伯文、钻石、粗细……',
      'how.s3.title': '安全支付',
      'how.s3.text': '银行卡、PayPal 或银行转账',
      'how.s4.title': '收货',
      'how.s4.text': '7–12 个工作日送达',

      'video.title': '了解 TuBrillo',
      'video.iframe': '视频：了解 TuBrillo',

      'popular.title': '热门款式',
      'popular.subtitle': '本月最受欢迎的定制珠宝',
      'price.from': '€{n} 起',
      'btn.customize': '立即定制',
      'p1.title': '名字项链',
      'p1.text': '金色、银色或玫瑰金。最多 12 个字母，可选配钻石',
      'p1.alt': '名字项链',
      'p2.title': '刻字手链',
      'p2.text': '可选阿拉伯文刻字',
      'p2.alt': '定制手链',
      'p3.title': '钻石戒指',
      'p3.text': '自选粗细、尺寸和宝石',
      'p3.alt': '钻石戒指',

      'cta.title': '想要独一无二的珠宝？',
      'cta.text': '立即设计你的珠宝。西班牙文或阿拉伯文刻字，钻石、粗细和表面工艺随心选择。',
      'cta.button': '开始定制',

      'prod.title': '我们的系列',
      'prod.subtitle': '每件作品均可定制名字、阿拉伯文、钻石等',
      'pr.c1.text': '最多 12 个字母 · 可选配钻石 · 可刻阿拉伯文',
      'pr.c2.title': '心形项链',
      'pr.c2.text': '含刻字 · 金色、银色或玫瑰金',
      'pr.c2.alt': '心形项链',
      'pr.c3.title': '细链项链（含配饰）',
      'pr.c3.text': '配饰任选 · 适合叠戴',
      'pr.c3.alt': '细链项链',
      'pr.b1.text': '西班牙文或阿拉伯文刻字 · 多种粗细',
      'pr.b1.alt': '刻字手链',
      'pr.b2.title': '吊饰手链',
      'pr.b2.text': '可加钻石或宝石 · 定制名字',
      'pr.b2.alt': '吊饰手链',
      'pr.b3.title': '手镯',
      'pr.b3.text': '亮面工艺 · 可内侧刻字',
      'pr.b3.alt': '手镯',
      'pr.r1.text': '自选尺寸、粗细和宝石类型',
      'pr.r2.title': '名字戒指',
      'pr.r2.text': '正面或内侧刻字 · 送礼佳选',
      'pr.r2.alt': '名字戒指',
      'pr.r3.title': '极简戒指',
      'pr.r3.text': '纤细设计 · 适合日常佩戴',
      'pr.r3.alt': '极简戒指',
      'pr.e1.title': '字母耳环',
      'pr.e1.text': '一个或两个首字母 · 可选配小钻',
      'pr.e1.alt': '定制耳环',
      'pr.e2.title': '圈形耳环',
      'pr.e2.text': '粗细可选 · 亮面工艺',
      'pr.e2.alt': '圈形耳环',
      'pr.e3.title': '长款耳环',
      'pr.e3.text': '个性醒目款 · 可定制',
      'pr.e3.alt': '长款耳环',

      'cus.title': '设计你的珠宝',
      'cus.subtitle': '每个细节由你决定。如有需要，可加刻阿拉伯文。',
      'cus.type': '珠宝类型',
      'cus.material': '材质',
      'cus.thickness': '粗细 / 尺寸',
      'cus.stone': '钻石 / 宝石',
      'cus.text': '刻字内容',
      'cus.textPh': '例如：María、我爱你、12.06.24……',
      'cus.arabicCheck': '我想用阿拉伯文刻字',
      'cus.arabicLabel': '阿拉伯文内容（或由我们翻译）',
      'cus.arabicPh': 'اكتب هنا 或由我们翻译',
      'cus.arabicHelp': '如果你不会阿拉伯文，可以用英文或西班牙文填写，我们来翻译。',
      'cus.position': '刻字位置',
      'cus.add': '加入购物车',
      'cus.yourJewel': '你的珠宝',
      'opt.collar': '项链',
      'opt.pulsera': '手链',
      'opt.anillo': '戒指',
      'opt.pendientes': '耳环',
      'opt.plata': '925 银',
      'opt.oro': '18K 金',
      'opt.rosa': '18K 玫瑰金',
      'opt.fino': '细款（优雅）',
      'opt.medio': '中等',
      'opt.grueso': '粗款（醒目）',
      'opt.ninguna': '无宝石',
      'opt.circonita': '锆石',
      'opt.diamante': '天然钻石',
      'opt.zafiro': '蓝宝石',
      'opt.frontal': '正面',
      'opt.interior': '内侧（更低调）',
      'opt.ambos': '两面',
      'opt.other': '其他',
      'sum.type': '类型：',
      'sum.material': '材质：',
      'sum.thickness': '粗细：',
      'sum.stone': '宝石：',
      'sum.engraving': '刻字：',
      'sum.arabic': '阿拉伯文：',
      'sum.price': '预估价格：',
      'sum.note': '* 最终价格在加入购物车时确认。',

      'ab.imgAlt': 'TuBrillo 团队',
      'ab.title': '我们是谁',
      'ab.p1': '在 <strong>TuBrillo</strong>，我们相信每件珠宝都应讲述一个故事。因此我们专注于定制作品：名字、日期、寄语，甚至阿拉伯文。',
      'ab.p2': '每件珠宝都精心制作，选用优质材料（925 银、18K 金和玫瑰金），并提供钻石、粗细和表面工艺等多种选择。',
      'ab.p3': '我们的目标是让你收到独一无二的作品，专为你打造，或作为礼物送给特别的人。',
      'ab.stat1n': '2,500+',
      'ab.stat1': '件定制珠宝',
      'ab.stat2': '客户满意度',
      'ab.stat3': '天交付',
      'ab.values': '我们的理念',
      'ab.v1t': '用心制作',
      'ab.v1': '每件作品发货前均经人工检查。',
      'ab.v2t': '优质材料',
      'ab.v2': '925 银、18K 金及认证钻石。',
      'ab.v3t': '包容多元',
      'ab.v3': '可刻西班牙文、阿拉伯文，其他语言可按需定制。',

      'ct.subtitle': '对定制、配送或特殊订单有疑问？欢迎联系我们',
      'ct.details': '联系方式',
      'ct.email': '电子邮箱',
      'ct.phone': '电话 / WhatsApp',
      'ct.hours': '服务时间',
      'ct.hoursVal': '周一至周五 · 10:00 - 18:00',
      'ct.location': '所在地',
      'ct.locationVal': '西班牙（配送至西班牙本土及加那利群岛）',
      'ct.subject': '主题',
      'ct.s1': '定制咨询',
      'ct.s2': '订单状态',
      'ct.s3': '阿拉伯文刻字',
      'ct.s4': '特殊订单 / 批发',
      'ct.message': '留言 *',
      'ct.messagePh': '告诉我们你的需求……',
      'ct.send': '发送留言',
      'ct.sending': '发送中……',
      'ct.ok': '留言已发送！我们会尽快回复你。',
      'ct.error': '留言发送失败，请重试。',
      'form.name': '姓名 *',
      'form.email': '电子邮箱 *',

      'co.title': '完成订单',
      'co.subtitle': '客户信息（将保存至我们的数据库）',
      'co.fullName': '全名 *',
      'co.phone': '电话',
      'co.country': '国家/地区',
      'co.mexico': '墨西哥',
      'co.argentina': '阿根廷',
      'co.colombia': '哥伦比亚',
      'co.address': '收货地址 *',
      'co.city': '城市 *',
      'co.zip': '邮政编码 *',
      'co.payment': '支付方式',
      'co.card': '银行卡',
      'co.transfer': '银行转账',
      'co.cardNumber': '卡号',
      'co.expiry': '有效期',
      'co.expiryPh': '月/年',
      'co.summary': '订单摘要',
      'co.total': '应付总额：',
      'co.pay': '立即安全支付',
      'co.note': '你的信息将保存在我们的数据库中，用于订单记录',

      'footer.about': '用心打造的定制珠宝。名字、寄语和细节，永久珍藏。',
      'footer.aboutShort': '用心打造的定制珠宝。',
      'footer.shop': '商店',
      'footer.allJewelry': '全部珠宝',
      'footer.customize': '定制',
      'footer.necklaces': '项链',
      'footer.bracelets': '手链',
      'footer.help': '帮助',
      'footer.aboutUs': '关于我们',
      'footer.contactLink': '联系我们',
      'footer.shipping': '配送与退换',
      'footer.sizeGuide': '尺寸指南',
      'footer.contact': '联系方式',
      'footer.country': '西班牙',
      'footer.rights': '© 2026 TuBrillo 版权所有。',

      'cart.title': '购物车',
      'cart.close': '关闭购物车',
      'cart.total': '合计：',
      'cart.checkout': '去结算',
      'cart.empty': '购物车是空的',
      'cart.noEngraving': '无刻字',
      'cart.remove': '删除',
      'nav.cartCount': '打开购物车（{n} 件商品）',

      'cus.addError': '无法添加商品，定制器缺少部分内容。',
      'cus.added': '商品已加入购物车。',
      'co.empty': '购物车是空的。',
      'co.saving': '正在保存订单……',
      'co.saved': '订单 #{id} 已保存！\n总计：€{total}\n\n我们将通过 {email} 与你联系',
      'co.error': '订单未能完成，请重试。',

      'acc.skip': '跳到主要内容',
      'acc.open': '无障碍选项',
      'acc.title': '无障碍',
      'acc.close': '关闭',
      'acc.textSize': '文字大小',
      'acc.size0': '标准文字',
      'acc.size1': '大号文字',
      'acc.size2': '特大文字',
      'acc.contrast': '高对比度',
      'acc.daltonic': '色盲友好配色',
      'acc.readable': '易读字体',
      'acc.links': '突出显示链接和按钮',
      'acc.motion': '停止动画',
      'acc.read': '朗读',
      'acc.stop': '停止朗读',
      'acc.readHelp': '朗读你选中的文字；未选择时朗读整页。',
      'acc.noVoice': '你的浏览器不支持朗读。',
      'acc.reset': '重置'
    }
  };

  let idiomaActual = POR_DEFECTO;

  // 1) ?lang=en en la URL  2) idioma guardado  3) idioma del navegador  4) español
  function detectarIdioma() {
    const deUrl = new URLSearchParams(location.search).get('lang');
    if (IDIOMAS.includes(deUrl)) return deUrl;
    try {
      const guardado = localStorage.getItem('tubrillo-lang');
      if (IDIOMAS.includes(guardado)) return guardado;
    } catch (e) { /* localStorage no disponible */ }
    const navegador = (navigator.language || '').slice(0, 2).toLowerCase();
    return IDIOMAS.includes(navegador) ? navegador : POR_DEFECTO;
  }

  // Devuelve la traducción de una clave (si falta, usa el español).
  // Con el tercer parámetro se pide en un idioma concreto: t('opt.collar', null, 'es')
  function t(clave, vars, lang) {
    const idioma = IDIOMAS.includes(lang) ? lang : idiomaActual;
    let texto = traducciones[idioma][clave] ?? traducciones[POR_DEFECTO][clave] ?? clave;
    if (vars) texto = texto.replace(/\{(\w+)\}/g, (m, k) => (vars[k] ?? m));
    return texto;
  }

  function traducirPagina() {
    const vars = el => ({ ...el.dataset });

    document.querySelectorAll('[data-i18n]').forEach(el => {
      el.textContent = t(el.dataset.i18n, vars(el));
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      el.innerHTML = t(el.dataset.i18nHtml, vars(el));
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
      el.alt = t(el.dataset.i18nAlt);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      el.setAttribute('aria-label', t(el.dataset.i18nAria));
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      el.title = t(el.dataset.i18nTitle);
    });

    // Vídeos de YouTube: menús del reproductor y subtítulos en el idioma de la web
    document.querySelectorAll('iframe[data-youtube]').forEach(el => {
      const lang = LANG_HTML[idiomaActual];
      const src = `https://www.youtube-nocookie.com/embed/${el.dataset.youtube}?rel=0&hl=${lang}&cc_lang_pref=${lang}`;
      if (el.getAttribute('src') !== src) el.setAttribute('src', src);
    });

    document.documentElement.lang = LANG_HTML[idiomaActual];

    document.querySelectorAll('.lang-switch [data-lang]').forEach(btn => {
      const activo = btn.dataset.lang === idiomaActual;
      btn.classList.toggle('active', activo);
      btn.setAttribute('aria-pressed', activo);
    });
  }

  function cambiarIdioma(lang) {
    if (!IDIOMAS.includes(lang)) return;
    idiomaActual = lang;
    try { localStorage.setItem('tubrillo-lang', lang); } catch (e) {}
    traducirPagina();
    // Aviso para otros scripts (p. ej. main.js puede repintar el carrito)
    document.dispatchEvent(new CustomEvent('idiomacambiado', { detail: { lang } }));
  }

  // Clic en los botones ES / EN / 中文
  document.addEventListener('click', e => {
    const btn = e.target.closest('.lang-switch [data-lang]');
    if (btn) cambiarIdioma(btn.dataset.lang);
  });

  // Disponible para main.js: i18n.t('cart.total'), i18n.getLang()...
  window.i18n = { t, cambiarIdioma, traducir: traducirPagina, getLang: () => idiomaActual };

  idiomaActual = detectarIdioma();
  traducirPagina();
})();
