import { SITE_CONFIG } from '@/config/site';

/**
 * Counts words in plain text or markdown by stripping tags/punctuation.
 */
export function countWords(text: string): number {
  const cleaned = text
    .replace(/[#*_`>\[\]()!-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!cleaned) return 0;
  return cleaned.split(' ').length;
}

/**
 * Validates that an external link belongs to an official government domain
 * (.gov.in, .nic.in) or a verified statutory/public recruitment board.
 */
const VERIFIED_BOARD_DOMAINS = [
  'ibps.in',
  'sbi.co.in',
  'upsc.gov.in',
  'ssc.gov.in',
  'rbi.org.in',
  'nabard.org',
  'sebi.gov.in',
  'nta.ac.in',
  'ecil.co.in',
  'pgimer.edu.in',
  'cup.edu.in',
  'samarth.edu.in',
  'nplindia.in',
  'bankofmaharashtra.bank.in',
  'ippbonline.bank.in',
  'bhel.in',
  'bhel.com',
  'uiic.co.in',
  'orientalinsurance.org.in',
  'rrc-wr.com',
  'rrcer.org',
  'upprpb.in',
  'mahatransco.in',
  'cbri.res.in',
  'neist.res.in',
  'optcl.co.in',
  'nlcindia.in',
  'cpcl.co.in',
  'rcfltd.com',
  'sugamyatra.up.in',
  'pspcl.in',
  'icsil.in',
  'techmahindra.com',
  'hcltech.com',
  'accenture.com',
  'tcs.com',
  'tcsion.com',
  'tcsapps.com',
  'edcil.co.in',
  'girhfwt.org',
  'bankurachristiancollege.in',
  'onlineadmissionbcc.in',
  'flipkartacademy.com',
  'flipkartcareers.com',
  'naukri.com',
];

export function isVerifiedOfficialUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return false;
    }
    const host = parsed.hostname.toLowerCase();
    if (host.endsWith('.gov.in') || host.endsWith('.nic.in') || host.endsWith('.ac.in')) {
      return true;
    }
    return VERIFIED_BOARD_DOMAINS.some(
      (domain) => host === domain || host.endsWith(`.${domain}`)
    );
  } catch {
    return false;
  }
}

export interface JobIndexCandidate {
  data: {
    status: 'upcoming' | 'active' | 'admit_card' | 'answer_key' | 'result' | 'archived';
    editorialSummary: string;
    previousCycleComparison: {
      summary: string;
    };
    applicationMistakesToAvoid: Array<{ title: string; detail: string }>;
  };
  body?: string;
}

/**
 * Computes total original editorial word count for a Recruitment Hub entry.
 */
export function getJobEditorialWordCount(job: JobIndexCandidate): number {
  const mistakesText = job.data.applicationMistakesToAvoid
    .map((m) => `${m.title} ${m.detail}`)
    .join(' ');
  const combined = [
    job.data.editorialSummary,
    job.data.previousCycleComparison.summary,
    mistakesText,
    job.body ?? '',
  ].join(' ');
  return countWords(combined);
}

/**
 * Automated Index Hygiene:
 * Injects `noindex, follow` on any hub where status === 'archived' AND editorialWordCount < 600.
 */
export function shouldNoIndexJob(job: JobIndexCandidate): boolean {
  if (job.data.status !== 'archived') return false;
  return getJobEditorialWordCount(job) < SITE_CONFIG.minWordsForIndexedArchive;
}

/**
 * Automated Index Hygiene for category/tag archives:
 * Injects `noindex, follow` when fewer than 3 published posts exist.
 */
export function shouldNoIndexArchive(postCount: number): boolean {
  return postCount < SITE_CONFIG.minPostsForIndexableArchive;
}

export function formatDisplayDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export const STATUS_META: Record<
  'upcoming' | 'active' | 'admit_card' | 'answer_key' | 'result' | 'archived',
  { label: string; badgeClass: string; description: string }
> = {
  upcoming: {
    label: 'Upcoming Notice',
    badgeClass: 'bg-slate-100 text-slate-800 border-slate-300',
    description: 'Official calendar announced; detailed notification awaited.',
  },
  active: {
    label: 'Applications Open',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-300',
    description: 'Online registration window is currently open.',
  },
  admit_card: {
    label: 'Admit Card Out',
    badgeClass: 'bg-blue-50 text-blue-800 border-blue-300',
    description: 'Hall tickets / exam city slips are available on the official portal.',
  },
  answer_key: {
    label: 'Answer Key Released',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-300',
    description: 'Provisional answer key and objection window active.',
  },
  result: {
    label: 'Result Declared',
    badgeClass: 'bg-purple-50 text-purple-800 border-purple-300',
    description: 'Merit list / scorecard / cutoff marks published.',
  },
  archived: {
    label: 'Cycle Concluded',
    badgeClass: 'bg-zinc-100 text-zinc-700 border-zinc-300',
    description: 'This recruitment cycle has concluded; kept for historical cutoff reference.',
  },
};
