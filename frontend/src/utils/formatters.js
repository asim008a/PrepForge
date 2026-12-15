/**
 * Formatting helpers for durations, file sizes, dates, and readiness score bands.
 * Pure functions with zero React or side-effect dependencies.
 */

/**
 * Formats seconds into MM:SS with zero padding.
 * @param {number} totalSeconds
 * @returns {string}
 */
export function formatTimer(totalSeconds) {
  const safeSeconds = Math.max(0, Math.floor(Number(totalSeconds) || 0));
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

/**
 * Formats duration in minutes to a readable label (e.g., "30 min").
 * @param {number} minutes
 * @returns {string}
 */
export function formatDurationMinutes(minutes) {
  const safeMinutes = Math.max(1, Math.round(Number(minutes) || 0));
  return `${safeMinutes} min`;
}

/**
 * Formats byte count into human-readable B, KB, or MB string.
 * @param {number} bytes
 * @returns {string}
 */
export function formatFileSize(bytes) {
  const safeBytes = Math.max(0, Number(bytes) || 0);
  if (safeBytes < 1024) return `${safeBytes} B`;
  if (safeBytes < 1024 * 1024) return `${Math.round(safeBytes / 1024)} KB`;
  return `${(safeBytes / (1024 * 1024)).toFixed(1)} MB`;
}

/**
 * Normalizes a filename or MIME type into a concise document badge label.
 * @param {{ name?: string, type?: string }} file
 * @returns {'PDF' | 'DOCX' | 'FILE'}
 */
export function getDocumentTypeBadge(file) {
  const name = (file?.name || '').toLowerCase();
  const type = (file?.type || '').toLowerCase();
  if (name.endsWith('.pdf') || type === 'application/pdf') return 'PDF';
  if (
    name.endsWith('.docx') ||
    type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ) {
    return 'DOCX';
  }
  return 'FILE';
}

/**
 * Formats an ISO date string into a concise readable date (e.g., "Dec 14, 2026").
 * @param {string} isoDate
 * @returns {string}
 */
export function formatShortDate(isoDate) {
  if (!isoDate) return '—';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Maps a numeric readiness score (0–100) to a semantic band label and badge tone.
 * @param {number} score
 * @returns {{ label: string, tone: 'emerald' | 'cobalt' | 'amber' | 'crimson' }}
 */
export function getReadinessBand(score) {
  const numeric = Number(score) || 0;
  if (numeric >= 80) {
    return { label: 'Strong readiness', tone: 'emerald' };
  }
  if (numeric >= 65) {
    return { label: 'Solid foundation', tone: 'cobalt' };
  }
  if (numeric >= 50) {
    return { label: 'Needs calibration', tone: 'amber' };
  }
  return { label: 'Early practice', tone: 'crimson' };
}
