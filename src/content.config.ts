import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import type { SchemaContext } from 'astro:content';

import { SITE, SITE_EN } from './config/site';

/**
 * Статьи блога — две коллекции, по одной на язык:
 *
 *   src/content/blog/<slug>/index.md     → /blog/<slug>/       (украинский)
 *   src/content/blog-en/<slug>/index.md  → /en/blog/<slug>/    (английский)
 *
 * Одна статья — одна папка. Имя папки становится адресом.
 * Обложка и картинки из текста лежат в той же папке и подключаются
 * относительным путём ('./cover.jpg') — Astro сам их сожмёт.
 *
 * Пошаговая инструкция — в AGENTS.md, раздел «Как добавить статью».
 *
 * У каждой статьи обязательны заголовок, описание, дата, рубрика и теги:
 * без них сборка остановится с ошибкой.
 */

/** Поля, общие для обоих языков. author по умолчанию — имя на языке статьи. */
const postFields = ({ image }: SchemaContext, defaultAuthor: string) => ({
  title: z.string(),
  /** Для meta description и карточки статьи, до ~160 символов */
  description: z.string(),
  publishDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  /** Обложка, рекомендуемый размер 1200×630 */
  image: image().optional(),
  imageAlt: z.string().optional(),
  category: z.string(),
  tags: z.array(z.string()).min(1, 'Нужен хотя бы один тег'),
  /** Черновик видно в npm run dev, в production-сборку он не попадает */
  draft: z.boolean().default(false),
  author: z.string().default(defaultAuthor),
});

const coverNeedsAlt = {
  check: (data: { image?: unknown; imageAlt?: string | undefined }) =>
    !data.image || Boolean(data.imageAlt),
  params: {
    message: 'Для обложки нужен imageAlt — текстовое описание картинки',
    path: ['imageAlt'],
  },
};

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: (context) =>
    z.object(postFields(context, SITE.author)).refine(coverNeedsAlt.check, coverNeedsAlt.params),
});

const blogEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog-en' }),
  schema: (context) =>
    z
      .object({
        ...postFields(context, SITE_EN.author),
        /**
         * Адрес (slug) украинского оригинала, если статья — его перевод.
         * Связывает версии: переключатель языка и hreflang.
         * Несуществующий адрес остановит сборку.
         */
        translationOf: reference('blog').optional(),
      })
      .refine(coverNeedsAlt.check, coverNeedsAlt.params),
});

export const collections = { blog, blogEn };
