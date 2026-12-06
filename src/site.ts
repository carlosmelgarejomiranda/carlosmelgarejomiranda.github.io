import { getCollection, type CollectionEntry } from 'astro:content';

export type Lang = 'es' | 'en';
export type Post = CollectionEntry<'posts'>;
export type Topic = Post['data']['topic'];

export const SITE = {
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
    rss: '/rss.xml',
    nav: { archive: 'Análisis', topics: 'Temas', cv: 'CV', contact: 'Contacto' },
    tagline: 'Finanzas, comercio internacional e IA aplicada al negocio',
    role: 'Ex director financiero. Análisis de finanzas, comercio internacional e IA aplicada al negocio para dueños y directores.',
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
    archiveText: 'Lecturas de la coyuntura desde la mirada de un directorio: finanzas, comercio internacional, política económica e inteligencia artificial.',
    all: 'Todos',
    empty: 'Todavía no hay análisis en este tema.',
    topicsTitle: 'Temas',
    posts: (n: number) => (n === 1 ? '1 análisis' : `${n} análisis`),
    aboutTitle: 'Sobre el autor',
    about: [
      'Escribo para quienes toman decisiones: dueños, directores y gerentes que necesitan entender qué significa la noticia de hoy para su empresa mañana.',
      'Mi mirada es la de un director financiero. Llevo siete años en finanzas corporativas, tres al frente de la función financiera: fideicomisos de garantía, financiamiento de la cadena de suministro, relación con bancos y equipos grandes.',
      'Hoy me dedico a la IA aplicada al negocio: automatización de operaciones, administración y reportes. Acá comparto mi lectura de la coyuntura, siempre con una conclusión práctica.',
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
    rss: '/en/rss.xml',
    nav: { archive: 'Analysis', topics: 'Topics', cv: 'Résumé', contact: 'Contact' },
    tagline: 'Finance, international trade and AI applied to business',
    role: 'Former CFO. Analysis of finance, international trade and AI applied to business for owners and boards.',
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
    archiveText: 'Readings of current affairs from a boardroom: finance, international trade, economic policy and artificial intelligence.',
    all: 'All',
    empty: 'No analysis on this topic yet.',
    topicsTitle: 'Topics',
    posts: (n: number) => (n === 1 ? '1 analysis' : `${n} analyses`),
    aboutTitle: 'About the author',
    about: [
      'I write for decision-makers: owners, directors and managers who need to know what today’s news means for their company tomorrow.',
      'I look at the world as a CFO. Seven years in corporate finance, three of them leading the finance function: guarantee trusts, supply-chain finance, banking relationships and large teams.',
      'Today I work on AI applied to business: automating operations, administration and reporting. Here I share my reading of current affairs, always with a practical takeaway.',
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

/** Unsplash CDN image at a given width. */
export function img(src: string, w: number) {
  return `${src}?auto=format&fit=crop&w=${w}&q=78`;
}
