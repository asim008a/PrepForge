import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useInterview } from '../../context/InterviewContext';
import {
  MAX_ADDITIONAL_INSTRUCTIONS_LENGTH,
  validateAdditionalInstructions,
  validateDifficulty,
  validateDocumentFile,
  validateInterviewSetup,
  validateOptionalGitHubUrl,
  validateRoundTypes,
  validateTargetRole,
} from '../../utils/validators';
import { createPreparedSession } from '../../services/interviewSetupService';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { Textarea } from '../../components/ui/Textarea';
import { AccordionItem } from '../../components/ui/AccordionItem';
import { ResumeUpload } from '../../components/setup/ResumeUpload';
import {
  CUSTOM_ROLE_OPTION,
  TargetRoleSelector,
} from '../../components/setup/TargetRoleSelector';
import { CUSTOM_ROUND_VALUE, RoundSelector } from '../../components/setup/RoundSelector';
import { DifficultySelector } from '../../components/setup/DifficultySelector';
import { JobDescriptionInput } from '../../components/setup/JobDescriptionInput';
import { GitHubInput } from '../../components/setup/GitHubInput';
import { SetupSummary } from '../../components/setup/SetupSummary';

export function InterviewSetupPage() {
  useDocumentTitle('Interview Setup');
  const navigate = useNavigate();
  const { startActiveSession } = useInterview();

  const customRoleInputRef = useRef(null);
  const customRoundInputRef = useRef(null);
  const githubInputRef = useRef(null);

  // Actual File objects remain in transient React state only
  const [resumeFile, setResumeFile] = useState(null);
  const [selectedRoleOption, setSelectedRoleOption] = useState('');
  const [customRole, setCustomRole] = useState('');

  const [selectedRounds, setSelectedRounds] = useState([]);
  const [customRoundName, setCustomRoundName] = useState('');
  const [difficulty, setDifficulty] = useState('medium');
  const [additionalInstructions, setAdditionalInstructions] = useState('');

  const [jobDescriptionMode, setJobDescriptionMode] = useState('file');
  const [jobDescriptionFile, setJobDescriptionFile] = useState(null);
  const [jobDescriptionText, setJobDescriptionText] = useState('');

  const [companyName, setCompanyName] = useState('');
  const [githubUrl, setGithubUrl] = useState('');

  // Progressive disclosure state for optional sections (collapsed by default)
  const [openOptional, setOpenOptional] = useState({
    roleContext: false,
    github: false,
    instructions: false,
  });

  const [errors, setErrors] = useState({
    resumeFile: '',
    targetRole: '',
    roundTypes: '',
    difficulty: '',
    additionalInstructions: '',
    jobDescription: '',
    githubUrl: '',
  });
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleOptionalSection = (key) => {
    setOpenOptional((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resolvedTargetRole =
    selectedRoleOption === CUSTOM_ROLE_OPTION ? customRole : selectedRoleOption;

  const hasValidResume = Boolean(resumeFile) && !validateDocumentFile(resumeFile);
  const hasValidRole = !validateTargetRole(resolvedTargetRole);
  const hasValidRounds = !validateRoundTypes(selectedRounds, customRoundName);
  const hasValidDifficulty = !validateDifficulty(difficulty);
  const hasValidInstructions = !validateAdditionalInstructions(additionalInstructions);
  const canContinue =
    hasValidResume &&
    hasValidRole &&
    hasValidRounds &&
    hasValidDifficulty &&
    hasValidInstructions;

  const hasRoleContext = Boolean(
    companyName.trim() ||
      (jobDescriptionMode === 'file' ? jobDescriptionFile : jobDescriptionText.trim())
  );
  const hasGithub = Boolean(githubUrl.trim());
  const trimmedInstructions = additionalInstructions.trim();

  const handleResumeSelect = (file) => {
    setResumeFile(file);
    setErrors((prev) => ({ ...prev, resumeFile: '' }));
    setSubmitError('');
  };

  const handleResumeRemove = () => {
    setResumeFile(null);
    setErrors((prev) => ({ ...prev, resumeFile: '' }));
  };

  const handleRoleOptionSelect = (option) => {
    setSelectedRoleOption(option);
    setErrors((prev) => ({ ...prev, targetRole: '' }));
    setSubmitError('');
    if (option === CUSTOM_ROLE_OPTION) {
      window.setTimeout(() => customRoleInputRef.current?.focus(), 10);
    }
  };

  const handleCustomRoleChange = (val) => {
    setCustomRole(val);
    if (errors.targetRole) {
      setErrors((prev) => ({ ...prev, targetRole: validateTargetRole(val) }));
    }
  };

  const handleToggleRound = (roundValue) => {
    setSelectedRounds((prev) => {
      const exists = prev.includes(roundValue);
      const next = exists ? prev.filter((item) => item !== roundValue) : [...prev, roundValue];
      setErrors((prevErr) => ({
        ...prevErr,
        roundTypes: next.length === 0 ? 'Select at least one interview round.' : '',
      }));
      if (!exists && roundValue === CUSTOM_ROUND_VALUE) {
        window.setTimeout(() => customRoundInputRef.current?.focus(), 10);
      }
      return next;
    });
    setSubmitError('');
  };

  const handleCustomRoundChange = (val) => {
    setCustomRoundName(val);
    if (errors.roundTypes) {
      setErrors((prev) => ({
        ...prev,
        roundTypes: validateRoundTypes(selectedRounds, val),
      }));
    }
  };

  const handleDifficultyChange = (nextDifficulty) => {
    setDifficulty(nextDifficulty);
    setErrors((prev) => ({ ...prev, difficulty: validateDifficulty(nextDifficulty) }));
    setSubmitError('');
  };

  const handleAdditionalInstructionsChange = (val) => {
    setAdditionalInstructions(val);
    setErrors((prev) => ({
      ...prev,
      additionalInstructions: validateAdditionalInstructions(val),
    }));
  };

  const handleJdModeChange = (mode) => {
    setJobDescriptionMode(mode);
    setErrors((prev) => ({ ...prev, jobDescription: '' }));
  };

  const handleJdFileSelect = (file) => {
    setJobDescriptionFile(file);
    setErrors((prev) => ({ ...prev, jobDescription: '' }));
  };

  const handleJdFileRemove = () => {
    setJobDescriptionFile(null);
    setErrors((prev) => ({ ...prev, jobDescription: '' }));
  };

  const handleGithubChange = (val) => {
    setGithubUrl(val);
    setErrors((prev) => ({
      ...prev,
      githubUrl: val.trim() ? validateOptionalGitHubUrl(val) : '',
    }));
  };

  const handleSubmit = async (event) => {
    if (event) event.preventDefault();
    if (isSubmitting) return;

    const validation = validateInterviewSetup({
      resumeFile,
      targetRole: resolvedTargetRole,
      selectedRounds,
      roundTypes: selectedRounds,
      customRoundName,
      difficulty,
      additionalInstructions,
      githubUrl,
      jobDescriptionMode,
      jobDescriptionFile,
    });

    if (!validation.valid) {
      setErrors({
        resumeFile: validation.errors.resumeFile || '',
        targetRole: validation.errors.targetRole || '',
        roundTypes: validation.errors.roundTypes || '',
        difficulty: validation.errors.difficulty || '',
        additionalInstructions: validation.errors.additionalInstructions || '',
        jobDescription: validation.errors.jobDescription || '',
        githubUrl: validation.errors.githubUrl || '',
      });

      if (validation.errors.jobDescription) {
        setOpenOptional((prev) => ({ ...prev, roleContext: true }));
      }
      if (validation.errors.githubUrl) {
        setOpenOptional((prev) => ({ ...prev, github: true }));
      }
      if (validation.errors.additionalInstructions) {
        setOpenOptional((prev) => ({ ...prev, instructions: true }));
      }

      if (validation.errors.targetRole && selectedRoleOption === CUSTOM_ROLE_OPTION) {
        customRoleInputRef.current?.focus();
      } else if (
        validation.errors.roundTypes &&
        selectedRounds.includes(CUSTOM_ROUND_VALUE)
      ) {
        customRoundInputRef.current?.focus();
      } else if (validation.errors.githubUrl) {
        window.setTimeout(() => githubInputRef.current?.focus(), 20);
      }
      return;
    }

    setErrors({
      resumeFile: '',
      targetRole: '',
      roundTypes: '',
      difficulty: '',
      additionalInstructions: '',
      jobDescription: '',
      githubUrl: '',
    });
    setSubmitError('');
    setIsSubmitting(true);

    try {
      const { sessionId, session } = await createPreparedSession({
        resumeFile,
        targetRole: resolvedTargetRole,
        roundTypes: selectedRounds,
        selectedRounds,
        customRoundName,
        difficulty,
        additionalInstructions,
        jobDescriptionMode,
        jobDescriptionFile,
        jobDescriptionText,
        companyName,
        githubUrl,
      });

      startActiveSession(session);
      navigate(`/interview/${sessionId}`);
    } catch (err) {
      setSubmitError(err?.message || 'Unable to prepare interview session. Please try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="border-b border-border pb-5">
        <p className="font-mono text-xs font-medium text-primary">
          Step 1 of 2 — Candidate profile
        </p>
        <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-ink">
          Configure your interview
        </h2>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-secondary">
          Complete the essential setup below, and expand optional sections only if you want to
          add extra context.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        <div className="space-y-5 lg:col-span-8">
          <ResumeUpload
            file={resumeFile}
            error={errors.resumeFile}
            onFileSelect={handleResumeSelect}
            onFileRemove={handleResumeRemove}
            onValidationError={(message) =>
              setErrors((prev) => ({ ...prev, resumeFile: message }))
            }
          />

          <TargetRoleSelector
            ref={customRoleInputRef}
            selectedOption={selectedRoleOption}
            customRole={customRole}
            onSelectOption={handleRoleOptionSelect}
            onCustomRoleChange={handleCustomRoleChange}
            error={errors.targetRole}
          />

          <Card padding="md">
            <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
              <div>
                <h2 className="text-base font-semibold text-ink">Interview format</h2>
                <p className="mt-0.5 text-xs text-ink-secondary">
                  Choose your target round types and calibrated difficulty.
                </p>
              </div>
              <Badge tone="cobalt" size="sm">
                Required
              </Badge>
            </div>

            <div className="space-y-5">
              <RoundSelector
                ref={customRoundInputRef}
                selectedRounds={selectedRounds}
                customRoundName={customRoundName}
                onToggleRound={handleToggleRound}
                onCustomRoundChange={handleCustomRoundChange}
                error={errors.roundTypes}
              />

              <div className="border-t border-border pt-5">
                <DifficultySelector
                  value={difficulty}
                  onChange={handleDifficultyChange}
                  error={errors.difficulty}
                />
              </div>
            </div>
          </Card>

          <section aria-labelledby="additional-config-heading" className="space-y-2.5 pt-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 id="additional-config-heading" className="text-sm font-semibold text-ink">
                  Additional configuration
                </h2>
                <p className="text-xs text-ink-secondary">
                  Optional context to further personalize questions without blocking setup.
                </p>
              </div>
              <Badge tone="neutral" size="sm">
                Optional
              </Badge>
            </div>

            <Card padding="none">
              <AccordionItem
                title="Job description & target company"
                meta={
                  <Badge tone={hasRoleContext ? 'cobalt' : 'neutral'} size="sm">
                    {hasRoleContext ? 'Added' : 'Optional'}
                  </Badge>
                }
                isOpen={openOptional.roleContext}
                onToggle={() => toggleOptionalSection('roleContext')}
              >
                <div className="space-y-5">
                  <Input
                    id="setup-company-name"
                    label="Target company"
                    placeholder="e.g. Google, Microsoft, or a startup"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    hint="Optional · Adds company framing to your interview brief."
                  />

                  <div className="border-t border-border/80 pt-4">
                    <JobDescriptionInput
                      embedded
                      mode={jobDescriptionMode}
                      onModeChange={handleJdModeChange}
                      file={jobDescriptionFile}
                      onFileSelect={handleJdFileSelect}
                      onFileRemove={handleJdFileRemove}
                      text={jobDescriptionText}
                      onTextChange={setJobDescriptionText}
                      error={errors.jobDescription}
                      onValidationError={(message) =>
                        setErrors((prev) => ({ ...prev, jobDescription: message }))
                      }
                    />
                  </div>
                </div>
              </AccordionItem>

              <AccordionItem
                title="GitHub Repository"
                meta={
                  <Badge tone={hasGithub ? 'cobalt' : 'neutral'} size="sm">
                    {hasGithub ? 'Added' : 'Optional'}
                  </Badge>
                }
                isOpen={openOptional.github}
                onToggle={() => toggleOptionalSection('github')}
              >
                <GitHubInput
                  ref={githubInputRef}
                  value={githubUrl}
                  onChange={handleGithubChange}
                  error={errors.githubUrl}
                />
              </AccordionItem>

              <AccordionItem
                title="Additional preparation instructions"
                meta={
                  <Badge tone={trimmedInstructions ? 'cobalt' : 'neutral'} size="sm">
                    {trimmedInstructions
                      ? `${trimmedInstructions.length} / ${MAX_ADDITIONAL_INSTRUCTIONS_LENGTH}`
                      : 'Optional'}
                  </Badge>
                }
                isOpen={openOptional.instructions}
                onToggle={() => toggleOptionalSection('instructions')}
              >
                <Textarea
                  id="setup-additional-instructions"
                  label="Anything specific you'd like to focus on?"
                  rows={3}
                  maxLength={MAX_ADDITIONAL_INSTRUCTIONS_LENGTH}
                  showCount
                  value={additionalInstructions}
                  onChange={(e) => handleAdditionalInstructionsChange(e.target.value)}
                  placeholder="Focus more on technical questions, especially JavaScript and React."
                  error={errors.additionalInstructions}
                  hint="Optional · Up to 300 characters."
                />
              </AccordionItem>
            </Card>
          </section>
        </div>

        <div className="lg:col-span-4">
          <SetupSummary
            resumeFile={resumeFile}
            resolvedTargetRole={resolvedTargetRole}
            roundTypes={selectedRounds}
            customRoundName={customRoundName}
            difficulty={difficulty}
            additionalInstructions={additionalInstructions}
            jobDescriptionMode={jobDescriptionMode}
            jobDescriptionFile={jobDescriptionFile}
            jobDescriptionText={jobDescriptionText}
            companyName={companyName}
            githubUrl={githubUrl}
            canContinue={canContinue}
            isSubmitting={isSubmitting}
            submitError={submitError}
            onSubmit={handleSubmit}
          />
        </div>
      </div>
    </form>
  );
}
