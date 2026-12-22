export const SITE_CONFIG = {
  name: 'SakariJobs',
  tagline: 'Verified Government Exam & Recruitment Guidance',
  domain: 'sakarijobs.blog',
  url: 'https://sakarijobs.blog',
  email: 'editorial@sakarijobs.blog',
  grievanceEmail: 'compliance@sakarijobs.blog',
  language: 'en-IN',
  locale: 'en_IN',
  mission:
    'Independent, fact-checked recruitment analyses, cycle-over-cycle cutoff comparisons, and privacy-first exam utilities for Indian central and state government aspirants.',
  nonAffiliationNotice:
    'SakariJobs is an independent educational and career guidance portal. We are not affiliated with, endorsed by, or connected to any central or state government ministry, SSC, UPSC, IBPS, RRB, or state PSC. Always verify final dates and instructions on the official .gov.in / .nic.in portal.',
  // Set to true only after Google AdSense approval and publisher ID configuration
  adsenseEnabled: false,
  adsensePublisherId: 'ca-pub-0000000000000000',
  // Minimum posts required for a category/tag archive to be indexed
  minPostsForIndexableArchive: 3,
  // Minimum editorial words for an archived hub to remain indexed
  minWordsForIndexedArchive: 600,
} as const;

export const NAV_LINKS = [
  { label: 'Latest Jobs', href: '/jobs', sectionId: 'latest-jobs' },
  { label: 'Govt Jobs', href: '/government-jobs', sectionId: 'government-jobs' },
  { label: 'Private Jobs', href: '/private-jobs', sectionId: 'private-jobs' },
  { label: 'Internships', href: '/internships', sectionId: 'internships' },
  { label: 'Exam Guides', href: '/guides', sectionId: 'exam-guides' },
  { label: 'Results & Admit', href: '/results', sectionId: 'results-admit-cards' },
  { label: 'Student Tools', href: '/tools', sectionId: 'student-tools' },
  { label: 'About', href: '/about', sectionId: 'about' },
] as const;

export const FOOTER_TRUST_LINKS = [
  { label: 'About Us', href: '/about' },
  { label: 'Editorial Policy', href: '/editorial-policy' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Disclaimer', href: '/disclaimer' },
  { label: 'Terms of Use', href: '/terms' },
] as const;
