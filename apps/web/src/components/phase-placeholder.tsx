import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface PhasePlaceholderProps {
  phase: number;
  title: string;
  description: string;
  bullets: string[];
}

export function PhasePlaceholder({ phase, title, description, bullets }: PhasePlaceholderProps) {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Phase {phase}
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">{description}</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Coming in Phase {phase}</CardTitle>
          <CardDescription>
            This module is reserved. Phase 1 only ships authentication and RBAC — subsequent phases
            will land here per the roadmap.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="list-inside list-disc space-y-2 text-sm text-muted-foreground">
            {bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
