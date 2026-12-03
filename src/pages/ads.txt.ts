import type { APIRoute } from 'astro';

import { ADSENSE_PUBLISHER_ID, ADS_ENABLED } from '~/config/ads';

/**
 * ads.txt — список тех, кому разрешено продавать рекламу на сайте.
 * AdSense проверяет его по адресу /ads.txt. Строка собирается из
 * идентификатора издателя в src/config/ads.ts; пока реклама выключена,
 * в файле только комментарий.
 */
export const GET: APIRoute = () => {
  const body = ADS_ENABLED
    ? `google.com, ${ADSENSE_PUBLISHER_ID}, DIRECT, f08c47fec0942fa0\n`
    : '# No advertising partners yet\n';

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
