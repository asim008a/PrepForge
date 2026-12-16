import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export function WelcomeSection({ isSampleData = true }) {
  return (
    <Card padding="lg">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-2xl space-y-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="text-xl font-semibold tracking-[-0.02em] text-ink sm:text-2xl">
              Your interview preparation starts here.
            </h2>
            {isSampleData && (
              <Badge tone="neutral" size="sm">
                Illustrative sample data
              </Badge>
            )}
          </div>
          <p className="text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
            Track your progress, identify areas to improve, and prepare for your next opportunity.
          </p>
        </div>

        <div className="shrink-0">
          <Button
            as={Link}
            to="/setup"
            variant="primary"
            size="lg"
            leftIcon={<Plus className="h-4 w-4" />}
          >
            Start new interview
          </Button>
        </div>
      </div>
    </Card>
  );
}
