export const SITE = 'https://tarjetadelealtaddigital.com';
export const DOMINIO = 'tarjetadelealtaddigital.com';
export const NOMBRE = 'Pase Guardado';
// UTM (D7): utm_campaign = <lugar>__<ruta>. lugar: bloque | transicion | barra | guia. ruta: slug de la página («home» para «/»; en rutas anidadas, el último tramo).
export const ruta = (path: string) => path.replace(/^\/+|\/+$/g, '').split('/').pop() || 'home';
export const almendroUrl = (lugar: 'bloque' | 'transicion' | 'barra' | 'guia', path: string) =>
  `https://merchant.almendroapp.com/business/sign_up?utm_source=tarjetadelealtaddigital.com&utm_medium=referral&utm_campaign=${lugar}__${ruta(path)}`;

export const NAV = [
  { href: '/partes-de-un-pase-digital/', label: 'Anatomía' },
  { href: '/apple-wallet-tarjetas-de-lealtad/', label: 'iPhone' },
  { href: '/google-wallet-tarjetas-de-lealtad/', label: 'Android' },
  { href: '/notificaciones-del-wallet/', label: 'Avisos' },
];

export const GUIAS = [
  { href: '/partes-de-un-pase-digital/', t: 'Partes de un pase digital', d: 'La herramienta: arma un pase y mira para qué sirve cada parte.' },
  { href: '/apple-wallet-tarjetas-de-lealtad/', t: 'Apple Wallet y tarjetas de lealtad', d: 'Cómo entra una tarjeta al Wallet del iPhone y cómo se usa en caja.' },
  { href: '/google-wallet-tarjetas-de-lealtad/', t: 'Google Wallet y tarjetas de lealtad', d: 'Guardar el pase del negocio o el código de tu tarjeta en Android.' },
  { href: '/notificaciones-del-wallet/', t: 'Notificaciones del Wallet', d: 'Qué avisos manda un pase, cuándo llegan y cómo apagarlos.' },
  { href: '/como-crea-un-negocio-su-tarjeta-digital/', t: 'Cómo crea un negocio su tarjeta digital', d: 'Puerta 4: del diseño al QR en caja, paso a paso.' },
];

export const orgLd = {
  '@type': 'Organization',
  '@id': `${SITE}/#org`,
  name: NOMBRE,
  url: `${SITE}/`,
  logo: `${SITE}/icon-512.png`,
  email: `hola@${DOMINIO}`,
};

export const websiteLd = {
  '@type': 'WebSite',
  '@id': `${SITE}/#web`,
  name: NOMBRE,
  url: `${SITE}/`,
  inLanguage: 'es',
  publisher: { '@id': `${SITE}/#org` },
};

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${SITE}${it.path}` })),
});

export const faqLd = (qs: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: qs.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
});

export const howToLd = (name: string, steps: { name: string; text: string }[]) => ({
  '@type': 'HowTo',
  name,
  step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text })),
});

