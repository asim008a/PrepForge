import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useInterview } from '../../context/InterviewContext';
import {
  validateDocumentFile,
  validateInterviewSetup,
  validateOptionalGitHubUrl,
  validateTargetRole,
} from '../../utils/validators';
import { createPreparedSession } from '../../services/interviewSetupService';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { ResumeUpload } from '../../components/setup/ResumeUpload';
import {
  CUSTOM_ROLE_OPTION,
  TargetRoleSelector,
} from '../../components/setup/TargetRoleSelector';
import { JobDescriptionInput } from '../../components/setup/JobDescriptionInput';
import { GitHubInput } from '../../components/setup/GitHubInput';
import { SetupSummary } from '../../components/setup/SetupSummary';

export function InterviewSetupPage() {
  useDocumentTitle('Interview Setup');
  const navigate = useNavigate();
  const { startActiveSession } = useInterview();

  const customRoleInputRef = useRef(null);
  const githubInputRef = useRef(null);

  // Actual File objects remain in transient React state only
  const [resumeFile, setResumeFile] = useState(null);
  const [selectedRoleOption, setSelectedRoleOption] = useState('');
  const [customRole, setCustomRole] = useState('');

  const [jobDescriptionMode, setJobDescriptionMode] = useState('file');
  const [jobDescriptionFile, setJobDescriptionFile] = useState(null);
  const [jobDescriptionText, setJobDescriptionText] = useState('');

  const [companyName, setCompanyName] = useState('');
  const [githubUrl, setGithubUrl] = useState('');

  const [errors, setErrors] = useState({
    resumeFile: '',
    targetRole: '',
    jobDescription: '',
    githubUrl: '',
  });
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const resolvedTargetRole =
    selectedRoleOption === CUSTOM_ROLE_OPTION ? customRole : selectedRoleOption;

  const hasValidResume = Boolean(resumeFile) && !validateDocumentFile(resumeFile);
  const hasValidRole = !validateTargetRole(resolvedTargetRole);
  const canContinue = hasValidResume && hasValidRole;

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
      githubUrl,
      jobDescriptionMode,
      jobDescriptionFile,
    });

    if (!validation.valid) {
      setErrors({
        resumeFile: validation.errors.resumeFile || '',
        targetRole: validation.errors.targetRole || '',
        jobDescription: validation.errors.jobDescription || '',
        githubUrl: validation.errors.githubUrl || '',
      });

      if (validation.errors.targetRole && selectedRoleOption === CUSTOM_ROLE_OPTION) {
        customRoleInputRef.current?.focus();
      } else if (validation.errors.githubUrl) {
        githubInputRef.current?.focus();
      }
      return;
    }

    setErrors({
      resumeFile: '',
      targetRole: '',
      jobDescription: '',
      githubUrl: '',
    });
    setSubmitError('');
    setIsSubmitting(true);

    try {
      const { sessionId, session } = await createPreparedSession({
        resumeFile,
        targetRole: resolvedTargetRole,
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
          Give PrepForge the context it needs to build a preparation experience around your skills
          and target role.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        <div className="space-y-6 lg:col-span-8">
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

          <JobDescriptionInput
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

          <Card padding="md">
            <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
              <div>
                <h2 className="text-base font-semibold text-ink">
                  Company &amp; repository context
                </h2>
                <p className="mt-1 text-sm text-ink-secondary">
                  Add target company details or a GitHub project repository for tailored technical
                  follow-ups.
                </p>
              </div>
              <Badge tone="neutral" size="sm">
                Optional
              </Badge>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Input
                id="setup-company-name"
                label="Target company"
                placeholder="e.g. Google, Microsoft, or a startup"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                hint="Optional · Adds company framing to your brief."
              />

              <GitHubInput
                ref={githubInputRef}
                value={githubUrl}
                onChange={handleGithubChange}
                error={errors.githubUrl}
              />
            </div>
          </Card>
        </div>

        <div className="lg:col-span-4">
          <SetupSummary
            resumeFile={resumeFile}
            resolvedTargetRole={resolvedTargetRole}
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
