/**
 * Pure, client-side, Unicode-safe typing evaluation & utility engine.
 * Designed for zero external dependencies and accurate exam-style scoring.
 */

export type BackspaceMode = 'allowed' | 'word' | 'disabled';

export interface TypingMetrics {
  totalCharsTyped: number;
  correctChars: number;
  uncorrectedErrorChars: number;
  uncorrectedErrorWords: number;
  correctWords: number;
  wrongWords: number;
  skippedWords: number;
  extraWords: number;
  liveErrors: number;
  elapsedSeconds: number;
  minutesElapsed: number;
  grossWpm: number;
  netWpm: number;
  accuracy: number;
  projectedKdph: number;
}

export type WordDiffStatus = 'correct' | 'wrong' | 'skipped' | 'extra';

export interface WordDiffItem {
  index: number;
  expected: string;
  typed: string;
  status: WordDiffStatus;
}

export interface TimelineSample {
  second: number;
  grossWpm: number;
  netWpm: number;
  accuracy: number;
}

export interface HistorySession {
  id: string;
  timestamp: string;
  presetId: string;
  presetLabel: string;
  mode: 'exam' | 'practice' | 'drill';
  durationMinutes: number;
  elapsedSeconds: number;
  targetWpm: number;
  minAccuracy: number;
  grossWpm: number;
  netWpm: number;
  accuracy: number;
  projectedKdph: number;
  correctWords: number;
  wrongWords: number;
  skippedWords: number;
  extraWords: number;
  backspacesUsed: number;
  passed: boolean;
}

export const HISTORY_STORAGE_KEY = 'sakarijobs_typing_history_v1';
export const MAX_HISTORY_ENTRIES = 25;

// Cached Intl.Segmenter instance for Unicode-safe grapheme counting
const segmenter: Intl.Segmenter | null =
  typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function'
    ? new Intl.Segmenter(undefined, { granularity: 'grapheme' })
    : null;

/**
 * Splits any Unicode string (English, Devanagari, Gurmukhi, Tamil, etc.)
 * into user-perceived grapheme clusters so Indic combining marks do not
 * inflate character counts.
 */
export function splitGraphemes(text: string): string[] {
  if (!text) return [];
  if (segmenter) {
    const out: string[] = [];
    for (const seg of segmenter.segment(text)) {
      out.push(seg.segment);
    }
    return out;
  }
  return Array.from(text);
}

export function graphemeLength(text: string): number {
  return splitGraphemes(text).length;
}

/**
 * Normalizes whitespace in passages so comparison stays fair and predictable.
 */
export function normalizePassage(text: string): string {
  return text
    .replace(/\r\n/g, '\n')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

export function tokenizeWords(text: string): string[] {
  const normalized = normalizePassage(text);
  if (!normalized) return [];
  return normalized.split(' ').filter(Boolean);
}

/**
 * Computes word-by-word comparison plus live/final Unicode-safe metrics.
 */
export function evaluateTypingSession(
  expectedText: string,
  typedText: string,
  elapsedMs: number,
  options?: { includeTrailingCurrentWord?: boolean }
): {
  metrics: TypingMetrics;
  wordDiffs: WordDiffItem[];
  missedChars: Record<string, number>;
} {
  const expectedWords = tokenizeWords(expectedText);
  const rawTyped = typedText.replace(/\r\n/g, '\n').replace(/\s+/g, ' ');
  const endsWithSpace = rawTyped.endsWith(' ');
  const typedTrimmed = rawTyped.trim();
  const typedWords = typedTrimmed ? typedTrimmed.split(' ') : [];

  const totalCharsTyped = graphemeLength(rawTyped);
  const includeCurrent = options?.includeTrailingCurrentWord ?? true;

  let correctChars = 0;
  let uncorrectedErrorChars = 0;
  let correctWords = 0;
  let wrongWords = 0;
  let skippedWords = 0;
  let extraWords = 0;
  let liveErrors = 0;
  const missedChars: Record<string, number> = {};
  const wordDiffs: WordDiffItem[] = [];

  const recordMissed = (ch: string) => {
    const key = ch === ' ' ? 'Space' : ch;
    missedChars[key] = (missedChars[key] ?? 0) + 1;
  };

  const countToEvaluate = Math.max(typedWords.length, 0);
  const finalizedTypedCount = endsWithSpace ? typedWords.length : Math.max(0, typedWords.length - 1);

  for (let i = 0; i < countToEvaluate; i++) {
    const tWord = typedWords[i];
    const eWord = expectedWords[i];
    const isFinalized = i < finalizedTypedCount || includeCurrent;

    if (eWord === undefined) {
      // Extra word typed beyond passage length
      const tG = splitGraphemes(tWord);
      uncorrectedErrorChars += tG.length;
      if (isFinalized) {
        extraWords++;
        liveErrors++;
        wordDiffs.push({
          index: i,
          expected: '',
          typed: tWord,
          status: 'extra',
        });
      }
      continue;
    }

    const eG = splitGraphemes(eWord);
    const tG = splitGraphemes(tWord);
    const minLen = Math.min(eG.length, tG.length);

    let wordMatchesAll = eG.length === tG.length;
    for (let j = 0; j < minLen; j++) {
      if (eG[j] === tG[j]) {
        correctChars++;
      } else {
        wordMatchesAll = false;
        uncorrectedErrorChars++;
        recordMissed(eG[j]);
      }
    }

    if (tG.length > eG.length) {
      wordMatchesAll = false;
      uncorrectedErrorChars += tG.length - eG.length;
    } else if (eG.length > tG.length) {
      if (i < finalizedTypedCount || includeCurrent) {
        wordMatchesAll = false;
        const remaining = eG.slice(tG.length);
        // Only penalize missing chars once the word is completed/submitted
        if (i < finalizedTypedCount || includeCurrent) {
          uncorrectedErrorChars += remaining.length;
          for (const ch of remaining) {
            recordMissed(ch);
          }
        }
      }
    }

    // Count trailing space character between completed words as correct if present
    if (i < finalizedTypedCount || (i === typedWords.length - 1 && endsWithSpace)) {
      correctChars++;
    }

    if (isFinalized) {
      if (wordMatchesAll) {
        correctWords++;
        wordDiffs.push({ index: i, expected: eWord, typed: tWord, status: 'correct' });
      } else if (tWord.length === 0) {
        skippedWords++;
        liveErrors++;
        wordDiffs.push({ index: i, expected: eWord, typed: '', status: 'skipped' });
      } else {
        wrongWords++;
        liveErrors++;
        wordDiffs.push({ index: i, expected: eWord, typed: tWord, status: 'wrong' });
      }
    } else if (!wordMatchesAll) {
      liveErrors++;
    }
  }

  // On final evaluation, mark remaining untyped words only if explicitly skipped
  // (we do not count untyped words past user position as errors on timed cutoffs)
  const elapsedSeconds = Math.max(0, elapsedMs / 1000);
  const minutesElapsed = elapsedSeconds / 60;
  const safeMinutes = minutesElapsed > 0 ? minutesElapsed : 0;

  const grossWpm =
    safeMinutes > 0 ? totalCharsTyped / 5 / safeMinutes : 0;

  const uncorrectedErrorWords = wrongWords + skippedWords + extraWords;
  const netWpm =
    safeMinutes > 0
      ? Math.max(0, (totalCharsTyped / 5 - uncorrectedErrorWords) / safeMinutes)
      : 0;

  const rawAccuracy =
    totalCharsTyped > 0 ? (correctChars / totalCharsTyped) * 100 : 100;
  const accuracy = Math.max(0, Math.min(100, rawAccuracy));

  const projectedKdph =
    safeMinutes > 0 ? (totalCharsTyped / safeMinutes) * 60 : 0;

  return {
    metrics: {
      totalCharsTyped,
      correctChars,
      uncorrectedErrorChars,
      uncorrectedErrorWords,
      correctWords,
      wrongWords,
      skippedWords,
      extraWords,
      liveErrors,
      elapsedSeconds,
      minutesElapsed,
      grossWpm: round1(grossWpm),
      netWpm: round1(netWpm),
      accuracy: round1(accuracy),
      projectedKdph: Math.round(projectedKdph),
    },
    wordDiffs,
    missedChars,
  };
}

export function round1(val: number): number {
  return Math.round(val * 10) / 10;
}

/**
 * Strict pass/fail threshold check without premature rounding bugs.
 */
export function evaluatePassStatus(
  netWpm: number,
  accuracy: number,
  targetWpm: number,
  minAccuracy: number
): boolean {
  return netWpm >= targetWpm && accuracy >= minAccuracy;
}

/**
 * Builds a dynamic 60-second weak-key drill string from the top 5 mistyped characters.
 */
export function generateWeakKeyDrill(missedChars: Record<string, number>): {
  keys: string[];
  text: string;
} {
  const entries = Object.entries(missedChars)
    .filter(([k, count]) => k !== 'Space' && count > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const keys = entries.length > 0 ? entries.map(([k]) => k) : ['a', 's', 'd', 'f', 'j'];
  const chunks: string[] = [];

  for (let i = 0; i < 40; i++) {
    const k1 = keys[i % keys.length];
    const k2 = keys[(i + 1) % keys.length];
    const k3 = keys[(i + 2) % keys.length];
    const pattern = i % 3 === 0 ? `${k1}${k2}${k1}${k3}` : i % 3 === 1 ? `${k2}${k1}${k3}${k2}` : `${k3}${k1}${k2}${k1}${k3}`;
    chunks.push(pattern);
  }

  return { keys, text: chunks.join(' ') };
}

export function formatTimeMMSS(totalSeconds: number): string {
  const s = Math.max(0, Math.ceil(totalSeconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * LocalStorage session history helpers (max 25 entries).
 */
export function loadHistory(): HistorySession[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, MAX_HISTORY_ENTRIES) : [];
  } catch {
    return [];
  }
}

export function saveHistorySession(session: HistorySession): HistorySession[] {
  const current = loadHistory();
  const next = [session, ...current].slice(0, MAX_HISTORY_ENTRIES);
  try {
    window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore quota/storage errors gracefully
  }
  return next;
}

export function clearHistory(): void {
  try {
    window.localStorage.removeItem(HISTORY_STORAGE_KEY);
  } catch {
    // Ignore
  }
}

export function exportHistoryToCsv(sessions: HistorySession[]): string {
  const headers = [
    'Date',
    'Preset',
    'Mode',
    'Duration (min)',
    'Elapsed (sec)',
    'Target WPM',
    'Min Accuracy (%)',
    'Net WPM',
    'Gross WPM',
    'Accuracy (%)',
    'Projected KDPH',
    'Correct Words',
    'Wrong Words',
    'Skipped Words',
    'Extra Words',
    'Backspaces',
    'Verdict',
  ];
  const escapeCsv = (val: string | number | boolean) => {
    const s = String(val);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const rows = sessions.map((s) =>
    [
      s.timestamp,
      s.presetLabel,
      s.mode,
      s.durationMinutes,
      Math.round(s.elapsedSeconds),
      s.targetWpm,
      s.minAccuracy,
      s.netWpm,
      s.grossWpm,
      s.accuracy,
      s.projectedKdph,
      s.correctWords,
      s.wrongWords,
      s.skippedWords,
      s.extraWords,
      s.backspacesUsed,
      s.passed ? 'Pass' : 'Needs Practice',
    ]
      .map(escapeCsv)
      .join(',')
  );
  return [headers.join(','), ...rows].join('\n');
}

/**
 * Generates a lightweight branded PNG Result Card via HTML5 Canvas.
 */
export function generateResultCardDataUrl(params: {
  presetTitle: string;
  netWpm: number;
  grossWpm: number;
  accuracy: number;
  kdph: number;
  correctWords: number;
  wrongWords: number;
  backspaces: number;
  elapsedSeconds: number;
  passed: boolean;
  targetWpm: number;
  minAccuracy: number;
  dateLabel: string;
}): string {
  const canvas = document.createElement('canvas');
  canvas.width = 1000;
  canvas.height = 560;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Navy background gradient
  const grad = ctx.createLinearGradient(0, 0, 1000, 560);
  grad.addColorStop(0, '#0f172a');
  grad.addColorStop(1, '#1e3a8a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1000, 560);

  // Subtle gold accent bar at top
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(0, 0, 1000, 10);

  // Outer crisp card frame
  ctx.strokeStyle = 'rgba(245, 158, 11, 0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(32, 34, 936, 492);

  // Brand header
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 28px system-ui, -apple-system, sans-serif';
  ctx.fillText('SakariJobs.blog', 64, 92);

  ctx.fillStyle = '#fbbf24';
  ctx.font = '600 16px system-ui, -apple-system, sans-serif';
  ctx.fillText('TYPING TEST SCORECARD', 64, 120);

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '500 16px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(params.dateLabel, 936, 92);
  ctx.textAlign = 'left';

  // Exam title
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 30px system-ui, -apple-system, sans-serif';
  ctx.fillText(params.presetTitle.slice(0, 52), 64, 180);

  // Verdict badge
  const badgeText = params.passed ? 'TARGET MET · PASS' : 'NEEDS PRACTICE';
  ctx.fillStyle = params.passed ? '#059669' : '#d97706';
  ctx.beginPath();
  ctx.roundRect(64, 200, params.passed ? 210 : 185, 38, 19);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 15px system-ui, -apple-system, sans-serif';
  ctx.fillText(badgeText, 84, 225);

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '500 15px system-ui, -apple-system, sans-serif';
  ctx.fillText(
    `Target: ${params.targetWpm} WPM · Min. ${params.minAccuracy}% Accuracy`,
    params.passed ? 294 : 268,
    225
  );

  // Big primary metric cards
  const metrics = [
    { label: 'NET WPM', value: `${params.netWpm}`, accent: '#fbbf24' },
    { label: 'GROSS WPM', value: `${params.grossWpm}`, accent: '#f8fafc' },
    { label: 'ACCURACY', value: `${params.accuracy}%`, accent: '#34d399' },
    { label: 'PROJ. KDPH', value: params.kdph.toLocaleString('en-IN'), accent: '#93c5fd' },
  ];

  metrics.forEach((m, idx) => {
    const x = 64 + idx * 222;
    const y = 276;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.beginPath();
    ctx.roundRect(x, y, 204, 128, 14);
    ctx.fill();

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 14px system-ui, -apple-system, sans-serif';
    ctx.fillText(m.label, x + 22, y + 36);

    ctx.fillStyle = m.accent;
    ctx.font = 'bold 44px system-ui, -apple-system, sans-serif';
    ctx.fillText(m.value, x + 22, y + 96);
  });

  // Secondary stats footer line
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '500 17px system-ui, -apple-system, sans-serif';
  ctx.fillText(
    `Correct Words: ${params.correctWords}   |   Wrong/Missed: ${params.wrongWords}   |   Backspaces: ${params.backspaces}   |   Time: ${formatTimeMMSS(params.elapsedSeconds)}`,
    64,
    452
  );

  // Disclaimer
  ctx.fillStyle = '#94a3b8';
  ctx.font = '400 13px system-ui, -apple-system, sans-serif';
  ctx.fillText(
    'Practice simulation only — official evaluation rules and exam software vary by recruitment board.',
    64,
    494
  );

  return canvas.toDataURL('image/png');
}

/**
 * Optional synthesized keystroke click sound using Web Audio API (zero external audio).
 */
let audioCtx: AudioContext | null = null;
export function playKeyClick(isError = false): void {
  try {
    if (!audioCtx) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      audioCtx = new AC();
    }
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume();
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(isError ? 190 : 540, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(isError ? 110 : 180, audioCtx.currentTime + 0.025);
    gain.gain.setValueAtTime(0.035, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.028);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.03);
  } catch {
    // Ignore audio errors silently
  }
}
