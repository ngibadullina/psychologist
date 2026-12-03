import type { APIRoute } from 'astro';

import { blogFeed } from '~/utils/rss';

/** RSS-лента английского блога */
export const GET: APIRoute = ({ site }) => blogFeed('en', site);
