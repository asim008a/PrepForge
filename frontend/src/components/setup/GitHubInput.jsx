import { forwardRef } from 'react';
import { Input } from '../ui/Input';

export const GitHubInput = forwardRef(function GitHubInput(
  { value = '', onChange, error = '' },
  ref
) {
  return (
    <Input
      ref={ref}
      id="setup-github-url"
      label="GitHub repository URL"
      type="url"
      placeholder="https://github.com/username/repository"
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      error={error}
      hint="Optional · Supply a public GitHub repository URL for technical project context."
    />
  );
});
