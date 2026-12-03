import type { APIRoute } from 'astro';

import { blogFeed } from '~/utils/rss';

/** RSS-лента украинского блога */
export const GET: APIRoute = ({ site }) => blogFeed('uk', site);
