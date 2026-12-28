import { defineCollection, reference, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { countWords, isVerifiedOfficialUrl } from '@/utils/seo';

const authors = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/authors' }),
  schema: z.object({
    name: z.string().min(3),
    role: z.string().min(3),
    credentials: z.string().min(10),
    experienceYears: z.number().int().min(1),
    expertise: z.array(z.string().min(2)).min(2),
    bio: z.string().min(80),
    avatarInitials: z.string().min(2).max(3),
    avatarImage: z.string().optional(),
    location: z.string().min(2),
    verifiedReviewer: z.boolean().default(true),
    sameAs: z.array(z.string().url()).optional(),
  }),
});

const jobs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/jobs' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(15).max(140),
      seoTitle: z.string().min(15).max(140).optional(),
      shortTitle: z.string().min(5).max(80),
      metaDescription: z.string().min(80).max(250),
      heroImage: image().optional(),
      heroImageAlt: z.string().min(10).optional(),
      editorialHeading: z.string().min(10).optional(),
      conductingBody: z.string().min(2),
      category: z.enum([
        'SSC',
        'UPSC',
        'Banking',
        'Railways',
        'State PSC',
        'Defence',
        'Teaching',
        'Central Govt',
        'State Govt',
        'Private Jobs',
      ]),
    level: z.enum(['Central', 'State']),
    stateName: z.string().optional(),
    sections: z
      .array(z.enum(['government-jobs', 'private-jobs', 'internships']))
      .default(['government-jobs']),
    qualification: z.array(z.string().min(2)).min(1),
    totalVacancies: z.number().int().nonnegative(),
    applicationDeadline: z.string().min(4),
    status: z.enum(['upcoming', 'active', 'admit_card', 'answer_key', 'result', 'archived']),
    lifecycleTimeline: z
      .array(
        z.object({
          stage: z.string().min(3),
          dateLabel: z.string().min(3),
          state: z.enum(['completed', 'current', 'upcoming']),
        })
      )
      .min(4),

    // Mandatory Editorial Fields (Build-time validation)
    editorialSummary: z
      .string()
      .refine((val) => countWords(val) >= 250, {
        message:
          'editorialSummary must contain at least 250 words of original analysis to pass AdSense value standards.',
      }),
    previousCycleComparison: z.object({
      summary: z.string().min(120, 'previousCycleComparison.summary must be at least 120 characters.'),
      rows: z
        .array(
          z.object({
            metric: z.string().min(2),
            previousCycle: z.string().min(1),
            currentCycle: z.string().min(1),
            impact: z.string().min(3),
          })
        )
        .min(3),
    }),
    applicationMistakesToAvoid: z
      .array(
        z.object({
          title: z.string().min(5),
          detail: z.string().min(25),
        })
      )
      .min(3, 'Provide at least 3 specific application mistakes to avoid.')
      .max(5, 'Provide at most 5 application mistakes to avoid.'),
    officialSourceUrl: z
      .string()
      .url()
      .refine((val) => isVerifiedOfficialUrl(val), {
        message: 'officialSourceUrl must be an official .gov.in, .nic.in, or verified recruitment board URL.',
      }),
    verifiedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'verifiedAt must be ISO YYYY-MM-DD format'),
    publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'publishedAt must be ISO YYYY-MM-DD format'),
    authorId: reference('authors'),

    // Structured Recruitment Data Tables
    importantDates: z
      .array(
        z.object({
          event: z.string().min(3),
          date: z.string().min(3),
          note: z.string().optional(),
        })
      )
      .min(3),
    applicationFees: z
      .array(
        z.object({
          category: z.string().min(2),
          fee: z.string().min(1),
          paymentMode: z.string().min(2),
        })
      )
      .min(2),
    ageLimit: z.object({
      minAge: z.number().int().min(15),
      maxAge: z.number().int().max(65),
      cutoffDate: z.string().min(4),
      relaxations: z
        .array(
          z.object({
            category: z.string().min(2),
            relaxation: z.string().min(2),
          })
        )
        .min(2),
    }),
    vacancies: z
      .array(
        z.object({
          postName: z.string().min(3),
          department: z.string().min(2),
          total: z.union([z.number().int().nonnegative(), z.string()]),
          payLevel: z.string().min(2),
          eligibility: z.string().min(5),
        })
      )
      .min(1),
    applicationSteps: z
      .array(
        z.object({
          step: z.string().min(3),
          detail: z.string().min(15),
        })
      )
      .min(4),
    documentChecklist: z.array(z.string().min(5)).min(4),
    officialLinks: z
      .array(
        z.object({
          label: z.string().min(3),
          url: z
            .string()
            .url()
            .refine((val) => isVerifiedOfficialUrl(val), {
              message: 'Every link in officialLinks must be an official .gov.in / .nic.in / verified board URL.',
            }),
          note: z.string().optional(),
        })
      )
      .min(2),
    faqs: z
      .array(
        z.object({
          question: z.string().min(10),
          answer: z.string().min(25),
        })
      )
      .min(4)
      .max(6),
  }),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(15).max(120),
      seoTitle: z.string().min(15).max(140).optional(),
      editorialHeading: z.string().min(10).optional(),
      metaDescription: z.string().min(80).max(220),
      heroImage: image().optional(),
      heroImageAlt: z.string().min(10).optional(),
      category: z.enum(['SSC', 'UPSC', 'Banking', 'Railways', 'State PSC', 'Strategy & Cutoffs']),
      examCycle: z.string().min(4),
      readingTimeMinutes: z.number().int().min(3),
      publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      updatedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      authorId: reference('authors'),
      keyTakeaways: z.array(z.string().min(15)).min(3).max(6),
      faqs: z
        .array(
          z.object({
            question: z.string().min(10),
            answer: z.string().min(25),
          })
        )
        .min(3),
    }),
});

export const collections = { authors, jobs, guides };
