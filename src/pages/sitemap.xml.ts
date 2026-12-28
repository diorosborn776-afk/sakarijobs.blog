import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_CONFIG } from '@/config/site';
import { shouldNoIndexArchive, shouldNoIndexJob } from '@/utils/seo';

export const GET: APIRoute = async () => {
  const [jobs, guides, authors] = await Promise.all([
    getCollection('jobs'),
    getCollection('guides'),
    getCollection('authors'),
  ]);

  const staticRoutes = [
    { path: '/', priority: '1.0' },
    { path: '/jobs', priority: '0.9' },
    { path: '/government-jobs', priority: '0.9' },
    { path: '/private-jobs', priority: '0.8' },
    { path: '/internships', priority: '0.8' },
    { path: '/guides', priority: '0.9' },
    { path: '/tools', priority: '0.8' },
    { path: '/tools/age-calculator', priority: '0.8' },
    { path: '/tools/photo-resizer', priority: '0.8' },
    { path: '/tools/typing-test', priority: '0.9' },
    { path: '/about', priority: '0.6' },
    { path: '/editorial-policy', priority: '0.5' },
    { path: '/contact', priority: '0.5' },
    { path: '/privacy-policy', priority: '0.4' },
    { path: '/disclaimer', priority: '0.4' },
    { path: '/terms', priority: '0.4' },
  ];

  // Exclude noindex archived jobs automatically
  const indexableJobs = jobs.filter((job) => !shouldNoIndexJob(job));

  // Exclude thin category archives (< 3 posts)
  const categoryCounts = new Map<string, number>();
  for (const job of jobs) {
    const slug = job.data.category.toLowerCase().replace(/\s+/g, '-');
    categoryCounts.set(slug, (categoryCounts.get(slug) ?? 0) + 1);
  }
  const indexableCategories = Array.from(categoryCounts.entries())
    .filter(([, count]) => !shouldNoIndexArchive(count))
    .map(([slug]) => `/jobs/category/${slug}`);

  const urls: Array<{ loc: string; lastmod?: string; priority: string }> = [
    ...staticRoutes.map((r) => ({
      loc: new URL(r.path, SITE_CONFIG.url).toString(),
      priority: r.priority,
    })),
    ...indexableCategories.map((path) => ({
      loc: new URL(path, SITE_CONFIG.url).toString(),
      priority: '0.7',
    })),
    ...indexableJobs.map((job) => ({
      loc: new URL(`/jobs/${job.id}`, SITE_CONFIG.url).toString(),
      lastmod: job.data.verifiedAt,
      priority: '0.9',
    })),
    ...guides.map((guide) => ({
      loc: new URL(`/guides/${guide.id}`, SITE_CONFIG.url).toString(),
      lastmod: guide.data.updatedAt,
      priority: '0.8',
    })),
    ...authors.map((author) => ({
      loc: new URL(`/author/${author.id}`, SITE_CONFIG.url).toString(),
      priority: '0.6',
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>${u.lastmod ? `\n    <lastmod>${u.lastmod}</lastmod>` : ''}
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
