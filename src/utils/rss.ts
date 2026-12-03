import rss from '@astrojs/rss';

import { ui, type Lang } from '~/config/i18n';
import { getPublishedPosts, postUrl } from '~/utils/blog';
import { withBase } from '~/utils/url';

/** RSS-лента блога на языке lang: заголовок, описание и ссылка на каждую статью. */
export async function blogFeed(lang: Lang, site: URL | undefined): Promise<Response> {
  const t = ui(lang);
  const posts = await getPublishedPosts(lang);

  return rss({
    title: `${t.blogLabel} — ${t.site.author}`,
    description: t.blogLead,
    site: new URL(withBase(t.homeHref), site),
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.publishDate,
      link: postUrl(post),
      categories: [post.data.category],
    })),
    customData: `<language>${t.site.lang}</language>`,
  });
}
