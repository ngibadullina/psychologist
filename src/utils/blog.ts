import { getCollection, type CollectionEntry } from 'astro:content';

import { ui, type Alternate, type Lang } from '~/config/i18n';import { withBase } from '~/utils/url';

/** Статья на любом языке */
export type Post = CollectionEntry<'blog'> | CollectionEntry<'blogEn'>;

const COLLECTION = { uk: 'blog', en: 'blogEn' } as const;

/** Язык статьи — по коллекции, в которой она лежит */
export function postLang(post: Post): Lang {
  return post.collection === 'blogEn' ? 'en' : 'uk';
}

/**
 * Опубликованные статьи на языке lang, новые сверху.
 * Черновики видны только в режиме разработки — чтобы их можно было вычитать.
 */
export async function getPublishedPosts(lang: Lang = 'uk'): Promise<Post[]> {
  const posts: Post[] = await getCollection(
    COLLECTION[lang],
    ({ data }) => import.meta.env.DEV || !data.draft,
  );

  return posts.sort((a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf());
}

/** Адрес статьи: /blog/<slug>/ или /en/blog/<slug>/ */
export function postUrl(post: Post): string {
  return withBase(`${ui(postLang(post)).blogHref}${post.id}/`);
}

/**
 * Та же статья на другом языке, если перевод опубликован.
 * Связь хранится только у английской статьи — в поле translationOf.
 */
export async function getTranslation(post: Post): Promise<Post | undefined> {
  if (post.collection === 'blogEn') {
    const originalId = post.data.translationOf?.id;
    if (!originalId) return undefined;
    return (await getPublishedPosts('uk')).find((other) => other.id === originalId);
  }

  return (await getPublishedPosts('en')).find(
    (other) => other.collection === 'blogEn' && other.data.translationOf?.id === post.id,
  );
}

/**
 * Ссылка на перевод статьи для переключателя языка и hreflang.
 * Без перевода переключателя нет: вести на другую статью было бы обманом.
 */
export async function postAlternate(post: Post): Promise<Alternate | undefined> {
  const translation = await getTranslation(post);
  return translation && { lang: postLang(translation), href: postUrl(translation) };
}

/** 4 жовтня 2026 р. / 4 October 2026 */
export function formatDate(date: Date, lang: Lang = 'uk'): string {
  return new Intl.DateTimeFormat(ui(lang).dateLocale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

/** Для атрибута datetime: 2026-10-04 */
export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
