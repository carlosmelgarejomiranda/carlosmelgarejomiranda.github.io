import { getCollection, type CollectionEntry } from 'astro:content';

export type Lang = 'es' | 'en';
export type Post = CollectionEntry<'posts'>;
export type Topic = Post['data']['topic'];

export const SITE = {
  brand: 'Beyond Capital',
  name: 'Carlos Melgarejo',
  linkedin: 'https://www.linkedin.com/in/carlos-melgarejo-miranda-a02bb0170/',
  email: 'carlos.melgarejo.miranda@gmail.com',
  cv: { es: '/cv/', en: '/cv/?lang=en' },
  /**
   * Newsletter form endpoint (e.g. Buttondown: https://buttondown.com/api/emails/embed-subscribe/<user>).
   * Empty until Carlos creates the account: the subscribe block then offers LinkedIn + RSS instead.
   */
  newsletterAction: '',
};

export const TOPICS: Topic[] = ['finanzas', 'comercio', 'politica', 'ia', 'coyuntura'];

export const t = {
  es: {
    htmlLang: 'es',
    other: 'en' as Lang,
    otherLabel: 'English',
    home: '/',
    archive: '/analisis/',
    services: '/servicios/',
    rss: '/rss.xml',
    nav: { archive: 'Análisis', services: 'Servicios', topics: 'Temas', cv: 'CV', contact: 'Contacto' },
    tagline: 'Negocios, IA, finanzas y comercio internacional',
    byAuthor: 'por Carlos Melgarejo',
    by: 'Por',
    read: 'Leer el análisis',
    minutes: 'min de lectura',
    inOneLine: 'En una frase',
    subscribeTitle: 'Cada análisis nuevo, en tu correo.',
    subscribeText: 'Sin publicidad y sin relleno. Te podés dar de baja cuando quieras.',
    subscribePlaceholder: 'tu@empresa.com',
    subscribeButton: 'Suscribirme',
    subscribeFallback: 'Mientras habilito el correo, cada análisis sale primero en LinkedIn.',
    subscribeFallbackTitle: 'Seguí cada análisis nuevo.',
    followLinkedin: 'Seguir en LinkedIn',
    rssLabel: 'RSS',
    latest: 'Más análisis',
    archiveTitle: 'Análisis',
    archiveText: 'Lo que está pasando en los negocios, la IA, las finanzas y el comercio internacional, y lo que significa para las empresas, las personas y el país.',
    all: 'Todos',
    empty: 'Todavía no hay análisis en este tema.',
    topicsTitle: 'Temas',
    posts: (n: number) => (n === 1 ? '1 análisis' : `${n} análisis`),
    aboutTitle: 'Sobre el autor',
    aboutLead: 'Especialista en IA, negocios, finanzas, inversiones y comercio internacional.',
    about: [
      'Acá comparto las últimas tendencias y noticias de cada área, y lo que significan para los negocios.',
    ],
    seeCv: 'Ver CV completo',
    contactTitle: 'Contacto',
    stations: ['Hecho', 'Análisis', 'Consecuencia'],
    sources: 'Fuentes',
    photo: 'Foto',
    share: 'Compartir en LinkedIn',
    more: 'Seguir leyendo',
    back: 'Todos los análisis',
    topicNames: {
      finanzas: 'Finanzas',
      comercio: 'Comercio internacional',
      politica: 'Política y economía',
      ia: 'Inteligencia artificial',
      coyuntura: 'Coyuntura',
    } as Record<Topic, string>,
    dateFmt: 'es-ES',
  },
  en: {
    htmlLang: 'en',
    other: 'es' as Lang,
    otherLabel: 'Español',
    home: '/en/',
    archive: '/en/analysis/',
    services: '/en/services/',
    rss: '/en/rss.xml',
    nav: { archive: 'Analysis', services: 'Services', topics: 'Topics', cv: 'Résumé', contact: 'Contact' },
    tagline: 'Business, AI, finance and international trade',
    byAuthor: 'by Carlos Melgarejo',
    by: 'By',
    read: 'Read the analysis',
    minutes: 'min read',
    inOneLine: 'In one line',
    subscribeTitle: 'Every new analysis, in your inbox.',
    subscribeText: 'No ads, no filler. Unsubscribe any time.',
    subscribePlaceholder: 'you@company.com',
    subscribeButton: 'Subscribe',
    subscribeFallback: 'Until email is set up, every analysis goes out first on LinkedIn.',
    subscribeFallbackTitle: 'Follow every new analysis.',
    followLinkedin: 'Follow on LinkedIn',
    rssLabel: 'RSS',
    latest: 'More analysis',
    archiveTitle: 'Analysis',
    archiveText: 'What is happening in business, AI, finance and international trade, and what it means for companies, people and the country.',
    all: 'All',
    empty: 'No analysis on this topic yet.',
    topicsTitle: 'Topics',
    posts: (n: number) => (n === 1 ? '1 analysis' : `${n} analyses`),
    aboutTitle: 'About the author',
    aboutLead: 'Specialist in AI, business, finance, investment and international trade.',
    about: [
      'Here I share the latest trends and news in each field, and what they mean for business.',
    ],
    seeCv: 'See full résumé',
    contactTitle: 'Contact',
    stations: ['Fact', 'Analysis', 'Consequence'],
    sources: 'Sources',
    photo: 'Photo',
    share: 'Share on LinkedIn',
    more: 'Keep reading',
    back: 'All analysis',
    topicNames: {
      finanzas: 'Finance',
      comercio: 'International trade',
      politica: 'Politics & economy',
      ia: 'Artificial intelligence',
      coyuntura: 'Current affairs',
    } as Record<Topic, string>,
    dateFmt: 'en-GB',
  },
};

export function postUrl(p: Post) {
  return p.data.lang === 'es' ? `/analisis/${p.data.slug}/` : `/en/analysis/${p.data.slug}/`;
}

export async function getPosts(lang: Lang) {
  const all = await getCollection('posts', ({ data }) => data.lang === lang && (import.meta.env.DEV || !data.draft));
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getTwin(p: Post) {
  const other: Lang = p.data.lang === 'es' ? 'en' : 'es';
  const all = await getPosts(other);
  return all.find((x) => x.data.key === p.data.key);
}

export function fmtDate(d: Date, lang: Lang) {
  return d.toLocaleDateString(t[lang].dateFmt, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

export function readingMinutes(body: string | undefined) {
  const words = (body ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

/** Image at a given width: Unsplash CDN, or a local cover shipped as <name>-800.webp and <name>-1600.webp. */
export function img(src: string, w: number) {
  if (src.startsWith('/')) return src.replace(/\.webp$/, `-${w <= 900 ? 800 : 1600}.webp`);
  return `${src}?auto=format&fit=crop&w=${w}&q=78`;
}
