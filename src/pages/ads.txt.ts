import type { APIRoute } from 'astro';
import { SITE_CONFIG } from '@/config/site';

export const GET: APIRoute = () => {
  const content = SITE_CONFIG.adsenseEnabled
    ? `google.com, ${SITE_CONFIG.adsensePublisherId}, DIRECT, f08c47fec0942fa0\n`
    : `# ads.txt placeholder — replace ca-pub-0000000000000000 with your approved Google AdSense Publisher ID\n# google.com, ${SITE_CONFIG.adsensePublisherId}, DIRECT, f08c47fec0942fa0\n`;

  return new Response(content, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
