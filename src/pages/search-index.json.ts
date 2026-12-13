import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async () => {
  const [jobs, guides] = await Promise.all([getCollection('jobs'), getCollection('guides')]);

  const items = [
    ...jobs.map((job) => ({
      type: 'Recruitment Hub',
      title: job.data.title,
      shortTitle: job.data.shortTitle,
      conductingBody: job.data.conductingBody,
      qualification: job.data.qualification,
      category: job.data.category,
      status: job.data.status,
      level: job.data.level,
      url: `/jobs/${job.id}`,
    })),
    ...guides.map((guide) => ({
      type: 'Exam Guide',
      title: guide.data.title,
      shortTitle: guide.data.title,
      conductingBody: guide.data.examCycle,
      qualification: [],
      category: guide.data.category,
      status: 'guide',
      level: 'Central',
      url: `/guides/${guide.id}`,
    })),
  ];

  return new Response(JSON.stringify(items), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
