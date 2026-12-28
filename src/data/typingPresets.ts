export type BackspaceMode = 'allowed' | 'word' | 'disabled';
export type PassageCategory =
  | 'Government Office & Circulars'
  | 'Judiciary & Court Passages'
  | 'Banking, Insurance & PSU Briefs'
  | 'BPO Chat & Email Scenarios'
  | 'General Essays & Economics';

export interface TypingPreset {
  id: string;
  label: string;
  shortLabel: string;
  examTitle: string;
  advtRef?: string;
  category: 'govt' | 'court' | 'police' | 'bpo' | 'general' | 'custom';
  defaultCategory: PassageCategory;
  targetWpm: number;
  minAccuracy: number;
  durationMinutes: number;
  backspaceMode: BackspaceMode;
  wordHighlighting: boolean;
  strictExam: boolean;
  editableNote?: string;
  languageNote?: string;
  articleHref?: string;
  articleLabel?: string;
  summaryText: string;
}

export const TYPING_PRESETS: TypingPreset[] = [
  {
    id: 'pspcl-clerk',
    label: 'PSPCL Clerk (30 WPM)',
    shortLabel: 'PSPCL Clerk',
    examTitle: 'PSPCL Clerk (CRA 319/2026)',
    advtRef: 'CRA 319/2026',
    category: 'govt',
    defaultCategory: 'Government Office & Circulars',
    targetWpm: 30,
    minAccuracy: 90,
    durationMinutes: 10,
    backspaceMode: 'allowed',
    wordHighlighting: true,
    strictExam: true,
    editableNote: '90% accuracy & 10 min are practice targets; verify exact test software parameters on pspcl.in.',
    languageNote:
      'PSPCL also mandates a qualifying Punjabi typing test at 30 WPM during the 3-year probation period. Switch to Custom Mode to paste and practice Gurmukhi (Unicode) passages.',
    articleHref: '/jobs/pspcl-clerk-recruitment-2026-27-cra-319-450-posts',
    articleLabel: 'PSPCL Clerk CRA 319/2026 Guide',
    summaryText: '30 WPM English · 10 min · Punjabi 30 WPM in probation',
  },
  {
    id: 'madras-hc-jt',
    label: 'Madras HC Jr. Transcriptor (45 WPM)',
    shortLabel: 'Madras HC',
    examTitle: 'Madras High Court Jr. Transcriptor (No. 212/2026)',
    advtRef: '212/2026',
    category: 'court',
    defaultCategory: 'Judiciary & Court Passages',
    targetWpm: 45,
    minAccuracy: 90,
    durationMinutes: 10,
    backspaceMode: 'allowed',
    wordHighlighting: false,
    strictExam: true,
    editableNote: 'Qualifying mark guidance: 45/100 in 10 min. 90% accuracy is set as a safe practice target.',
    languageNote:
      'Official Tamil typing (45 WPM, 10 min, 100 marks) runs strictly on Windows desktops using the MCL BHARATHI font. This browser simulator does not emulate MCL BHARATHI—use Custom Mode only for Unicode Tamil reading/typing practice.',
    articleHref: '/jobs/madras-high-court-recruitment-2026-27-notification-212-143-posts',
    articleLabel: 'Madras HC 212/2026 Guide',
    summaryText: '45 WPM English · 10 min · Min. 45/100 marks guidance',
  },
  {
    id: 'jkssb-ja',
    label: 'JKSSB Jr. Assistant (35 WPM)',
    shortLabel: 'JKSSB JA',
    examTitle: 'JKSSB Junior Assistant (Advt. 13/2026)',
    advtRef: '13/2026',
    category: 'govt',
    defaultCategory: 'Government Office & Circulars',
    targetWpm: 35,
    minAccuracy: 90,
    durationMinutes: 10,
    backspaceMode: 'allowed',
    wordHighlighting: true,
    strictExam: true,
    editableNote: 'Speed (35 WPM) and accuracy (≥90%) are confirmed in Advt. 13/2026 Annexure-A. Duration (10 min) is an editable practice default.',
    articleHref: '/jobs/jkssb-junior-assistant-recruitment-2026-27-advt-13-409-posts',
    articleLabel: 'JKSSB JA Advt. 13/2026 Guide',
    summaryText: '35 WPM English · ≥90% accuracy · 10 min practice',
  },
  {
    id: 'up-police-min',
    label: 'UP Police SI/ASI Ministerial (30 WPM)',
    shortLabel: 'UP Police Min.',
    examTitle: 'UP Police SI (Conf.) & ASI Clerk (Advt. 01/2026)',
    advtRef: '01/2026',
    category: 'police',
    defaultCategory: 'Government Office & Circulars',
    targetWpm: 30,
    minAccuracy: 85,
    durationMinutes: 10,
    backspaceMode: 'allowed',
    wordHighlighting: false,
    strictExam: true,
    editableNote: 'English 30 WPM & 85% accuracy are confirmed in Advt. 01/2026. Test duration (10 min) is an editable practice default.',
    languageNote:
      'SI (Confidential) & ASI (Clerk) also require Hindi 25 WPM (Inscript Unicode); ASI (Accounts) requires Hindi 15 WPM only (no English). Paste Devanagari text in Custom Mode for Unicode practice.',
    articleHref: '/jobs/up-police-si-confidential-asi-clerk-accounts-recruitment-2026',
    articleLabel: 'UP Police Ministerial 01/2026 Guide',
    summaryText: '30 WPM English · ≥85% accuracy · Hindi 25/15 WPM Unicode',
  },
  {
    id: 'bpo-25',
    label: 'BPO / Chat Support (25 WPM)',
    shortLabel: 'BPO 25 WPM',
    examTitle: 'BPO Blended / Chat Support (25 WPM)',
    category: 'bpo',
    defaultCategory: 'BPO Chat & Email Scenarios',
    targetWpm: 25,
    minAccuracy: 90,
    durationMinutes: 5,
    backspaceMode: 'allowed',
    wordHighlighting: true,
    strictExam: true,
    articleHref: '/jobs/tech-mahindra-kolkata-bpo-walk-in-recruitment-2026-27',
    articleLabel: 'Tech Mahindra Kolkata BPO Guide',
    summaryText: '25 WPM English · ≥90% accuracy · 5 min',
  },
  {
    id: 'bpo-30',
    label: 'BPO / Chat Support (30 WPM)',
    shortLabel: 'BPO 30 WPM',
    examTitle: 'BPO Blended / Chat Support (30 WPM)',
    category: 'bpo',
    defaultCategory: 'BPO Chat & Email Scenarios',
    targetWpm: 30,
    minAccuracy: 90,
    durationMinutes: 5,
    backspaceMode: 'allowed',
    wordHighlighting: true,
    strictExam: true,
    articleHref: '/jobs/tech-mahindra-kolkata-bpo-walk-in-recruitment-2026-27',
    articleLabel: 'Tech Mahindra Kolkata BPO Guide',
    summaryText: '30 WPM English · ≥90% accuracy · 5 min',
  },
  {
    id: 'general-govt',
    label: 'General Govt. Practice (35 WPM)',
    shortLabel: 'General Practice',
    examTitle: 'General Govt. Exam Practice (Editable)',
    category: 'general',
    defaultCategory: 'General Essays & Economics',
    targetWpm: 35,
    minAccuracy: 90,
    durationMinutes: 10,
    backspaceMode: 'allowed',
    wordHighlighting: true,
    strictExam: false,
    editableNote: 'Adjustable practice profile for SSC, RRB, State PSC, and clerical skill tests (switch duration 5 / 10 / 15 min).',
    summaryText: '35 WPM (or 30 WPM) · 5 / 10 / 15 min editable',
  },
  {
    id: 'custom',
    label: 'Custom Mode (Unicode)',
    shortLabel: 'Custom Mode',
    examTitle: 'Custom Typing Configuration',
    category: 'custom',
    defaultCategory: 'Government Office & Circulars',
    targetWpm: 30,
    minAccuracy: 90,
    durationMinutes: 5,
    backspaceMode: 'allowed',
    wordHighlighting: true,
    strictExam: false,
    languageNote:
      'Supports Unicode pasted text including English, Hindi (Devanagari), Punjabi (Gurmukhi), and Tamil using grapheme-safe counting.',
    summaryText: 'Full controls · Paste custom Unicode passage',
  },
];

export const PASSAGE_CATEGORIES: PassageCategory[] = [
  'Government Office & Circulars',
  'Judiciary & Court Passages',
  'Banking, Insurance & PSU Briefs',
  'BPO Chat & Email Scenarios',
  'General Essays & Economics',
];

export const DURATION_OPTIONS = [1, 2, 5, 10, 15] as const;

export const BACKSPACE_MODE_LABELS: Record<BackspaceMode, string> = {
  allowed: 'Allowed',
  word: 'Current Word Only',
  disabled: 'Disabled (Strict)',
};
