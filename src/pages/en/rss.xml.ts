import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts, postUrl, SITE, t } from '../../site';
export async function GET(context: APIContext) {
  const posts = await getPosts('en');
  return rss({
    title: SITE.brand,
    description: t.en.tagline,
    site: context.site!,
    items: posts.map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: postUrl(p) })),
    customData: '<language>en</language>',
  });
}
