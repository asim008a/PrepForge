/**
 * Client-side validation helpers for auth, interview setup inputs, URLs, and PDF/DOCX uploads.
 */

export const MAX_DOCUMENT_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
export const MAX_ADDITIONAL_INSTRUCTIONS_LENGTH = 300;
export const VALID_DIFFICULTIES = ['easy', 'medium', 'hard'];

const ACCEPTED_MIME_TYPES = new Set([
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]);

const ACCEPTED_EXTENSIONS = ['.pdf', '.docx'];

/**
 * Validates a candidate's full name for registration.
 * @param {string} name
 * @returns {string}
 */
export function validateFullName(name) {
  const trimmed = (name || '').trim();
  if (!trimmed) return 'Full name is required.';
  if (trimmed.length < 2) return 'Please enter a valid full name.';
  return '';
}

/**
 * Validates password confirmation matches the password.
 * @param {string} password
 * @param {string} confirmPassword
 * @returns {string}
 */
export function validateConfirmPassword(password, confirmPassword) {
  if (!confirmPassword) return 'Please confirm your password.';
  if (confirmPassword !== password) return 'Passwords do not match.';
  return '';
}

/**
 * Validates an email address format.
 * @param {string} email
 * @returns {string} Empty string if valid, or descriptive error message.
 */
export function validateEmail(email) {
  const trimmed = (email || '').trim();
  if (!trimmed) return 'Email address is required.';
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(trimmed)) return 'Enter a valid email address.';
  return '';
}

/**
 * Validates a password for login or registration.
 * @param {string} password
 * @param {{ minLength?: number }} [options]
 * @returns {string}
 */
export function validatePassword(password, options = {}) {
  const minLength = options.minLength ?? 8;
  if (!password) return 'Password is required.';
  if (password.length < minLength) {
    return `Password must be at least ${minLength} characters.`;
  }
  return '';
}

/**
 * Validates an uploaded Resume or Job Description file (PDF or DOCX, <= 5 MB).
 * @param {File | { name?: string, type?: string, size?: number } | null} file
 * @returns {string} Empty string if valid, or descriptive error message.
 */
export function validateDocumentFile(file) {
  if (!file) return 'Select a PDF or DOCX file.';

  const fileName = (file.name || '').toLowerCase();
  const mimeType = (file.type || '').toLowerCase();
  const hasValidExtension = ACCEPTED_EXTENSIONS.some((ext) => fileName.endsWith(ext));
  const hasValidMime = mimeType ? ACCEPTED_MIME_TYPES.has(mimeType) : false;

  if (!hasValidExtension && !hasValidMime) {
    return 'Unsupported file format. Upload a PDF or DOCX file.';
  }

  if (typeof file.size === 'number') {
    if (file.size <= 0) {
      return 'Selected file is empty.';
    }
    if (file.size > MAX_DOCUMENT_SIZE_BYTES) {
      return 'File exceeds the 5 MB size limit.';
    }
  }

  return '';
}

/**
 * Validates an optional GitHub repository or project URL.
 * Empty values are valid because this field is optional.
 * @param {string} url
 * @returns {string}
 */
export function validateOptionalGitHubUrl(url) {
  const trimmed = (url || '').trim();
  if (!trimmed) return '';

  try {
    const parsed = new URL(trimmed);
    const validProtocol = parsed.protocol === 'https:' || parsed.protocol === 'http:';
    const isGitHubHost =
      parsed.hostname === 'github.com' || parsed.hostname === 'www.github.com';
    const pathSegments = parsed.pathname.split('/').filter(Boolean);

    if (!validProtocol || !isGitHubHost || pathSegments.length < 2) {
      return 'Enter a valid GitHub repository URL (e.g., https://github.com/owner/repo).';
    }
    return '';
  } catch {
    return 'Enter a valid GitHub repository URL (e.g., https://github.com/owner/repo).';
  }
}

/**
 * Validates the mandatory target role selection or custom role entry.
 * @param {string} role
 * @returns {string}
 */
export function validateTargetRole(role) {
  const trimmed = (role || '').trim();
  if (!trimmed) return 'Select or enter a target role.';
  if (trimmed.length < 2) return 'Target role must be at least 2 characters.';
  return '';
}

/**
 * Validates selected interview rounds and optional custom round label.
 * At least one round must be chosen, and 'Custom' requires a non-empty custom name.
 * @param {string[]} selectedRounds
 * @param {string} [customRoundName]
 * @returns {string}
 */
export function validateRoundTypes(selectedRounds, customRoundName = '') {
  if (!Array.isArray(selectedRounds) || selectedRounds.length === 0) {
    return 'Select at least one interview round.';
  }

  const nonEmptyRounds = selectedRounds.filter(
    (item) => typeof item === 'string' && item.trim().length > 0
  );
  if (nonEmptyRounds.length === 0) {
    return 'Select at least one interview round.';
  }

  if (nonEmptyRounds.includes('Custom')) {
    const trimmedCustom = (customRoundName || '').trim();
    if (!trimmedCustom) return 'Enter a name for the custom interview round.';
    if (trimmedCustom.length < 2) {
      return 'Custom round name must be at least 2 characters.';
    }
  }

  return '';
}

/**
 * Resolves UI round selections (replacing 'Custom' with the user-entered label)
 * into a deduplicated array of round type strings suitable for backend APIs.
 * @param {string[]} selectedRounds
 * @param {string} [customRoundName]
 * @returns {string[]}
 */
export function resolveRoundTypes(selectedRounds = [], customRoundName = '') {
  if (!Array.isArray(selectedRounds)) return [];
  const resolved = [];
  const seen = new Set();

  for (const rawItem of selectedRounds) {
    if (typeof rawItem !== 'string') continue;
    const item = rawItem.trim();
    if (!item) continue;
    const finalLabel = item === 'Custom' ? (customRoundName || '').trim() : item;
    if (!finalLabel) continue;
    const key = finalLabel.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    resolved.push(finalLabel);
  }

  return resolved;
}

/**
 * Validates interview difficulty level ('easy' | 'medium' | 'hard').
 * @param {string} difficulty
 * @returns {string}
 */
export function validateDifficulty(difficulty) {
  if (!VALID_DIFFICULTIES.includes(difficulty)) {
    return 'Select a valid difficulty level.';
  }
  return '';
}

/**
 * Validates optional additional preparation instructions (max 300 chars).
 * Empty strings are always valid.
 * @param {string} text
 * @returns {string}
 */
export function validateAdditionalInstructions(text) {
  if (!text) return '';
  if (typeof text !== 'string') return 'Preparation instructions must be text.';
  if (text.length > MAX_ADDITIONAL_INSTRUCTIONS_LENGTH) {
    return `Preparation instructions cannot exceed ${MAX_ADDITIONAL_INSTRUCTIONS_LENGTH} characters.`;
  }
  return '';
}

/**
 * Validates the Interview Setup configuration.
 * Mandatory: Resume, Target Role, Round Types (>= 1), Difficulty.
 * Optional: Job Description, Company Name, GitHub URL, Additional Instructions.
 */
export function validateInterviewSetup(config = {}) {
  const errors = {};
  const missingRequirements = [];

  if (!config.resumeFile) {
    errors.resumeFile = 'Upload your resume (PDF or DOCX) to continue.';
    missingRequirements.push('Resume (PDF/DOCX)');
  } else {
    const resumeError = validateDocumentFile(config.resumeFile);
    if (resumeError) {
      errors.resumeFile = resumeError;
      missingRequirements.push('Valid resume file');
    }
  }

  const roleError = validateTargetRole(config.targetRole);
  if (roleError) {
    errors.targetRole = roleError;
    missingRequirements.push('Target role');
  }

  const roundsToValidate =
    config.selectedRounds !== undefined ? config.selectedRounds : config.roundTypes;
  const roundsError = validateRoundTypes(roundsToValidate, config.customRoundName);
  if (roundsError) {
    errors.roundTypes = roundsError;
    missingRequirements.push('Interview round');
  }

  const difficultyToValidate = config.difficulty !== undefined ? config.difficulty : 'medium';
  const difficultyError = validateDifficulty(difficultyToValidate);
  if (difficultyError) {
    errors.difficulty = difficultyError;
  }

  const instructionsError = validateAdditionalInstructions(config.additionalInstructions || '');
  if (instructionsError) {
    errors.additionalInstructions = instructionsError;
  }

  if (config.jobDescriptionMode === 'file' && config.jobDescriptionFile) {
    const jdError = validateDocumentFile(config.jobDescriptionFile);
    if (jdError) errors.jobDescription = jdError;
  }

  const githubError = validateOptionalGitHubUrl(config.githubUrl);
  if (githubError) {
    errors.githubUrl = githubError;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    missingRequirements,
  };
}
