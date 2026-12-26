import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export interface SearchItem {
  title: string;
  subtitle: string;
  meta: string;
  type: 'Job' | 'Guide';
  url: string;
  keywords: string;
}

export const GET: APIRoute = async () => {
  const [jobs, guides] = await Promise.all([
    getCollection('jobs'),
    getCollection('guides'),
  ]);

  const items: SearchItem[] = [
    ...jobs
      .sort((a, b) => b.data.verifiedAt.localeCompare(a.data.verifiedAt))
      .map((job) => ({
        title: job.data.shortTitle || job.data.title,
        subtitle: job.data.conductingBody,
        meta: [job.data.stateName || job.data.level, job.data.category]
          .filter(Boolean)
          .join(' • '),
        type: 'Job' as const,
        url: `/jobs/${job.id}`,
        keywords: [
          job.data.title,
          job.data.shortTitle,
          job.data.conductingBody,
          job.data.category,
          job.data.level,
          job.data.stateName ?? '',
          ...job.data.qualification,
        ]
          .join(' ')
          .toLowerCase(),
      })),
    ...guides
      .sort((a, b) => b.data.updatedAt.localeCompare(a.data.updatedAt))
      .map((guide) => ({
        title: guide.data.title,
        subtitle: guide.data.examCycle,
        meta: guide.data.category,
        type: 'Guide' as const,
        url: `/guides/${guide.id}`,
        keywords: [
          guide.data.title,
          guide.data.seoTitle ?? '',
          guide.data.examCycle,
          guide.data.category,
          guide.data.metaDescription,
        ]
          .join(' ')
          .toLowerCase(),
      })),
  ];

  return new Response(JSON.stringify(items), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
