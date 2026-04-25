import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const PHASES = [
  {
    phase: 1,
    title: 'Project Setup & Authentication',
    status: 'Shipped',
    note: 'Monorepo, Postgres schema, NestJS auth, NextAuth credentials, RBAC.',
  },
  {
    phase: 2,
    title: 'Data Ingestion & Inventory Dashboard',
    status: 'Planned',
    note: 'Shopify adapter (stubbed), historical sales, current inventory levels.',
  },
  {
    phase: 3,
    title: 'AI Forecasting Engine',
    status: 'Planned',
    note: 'Python/FastAPI microservice, 30-day demand forecasts.',
  },
  {
    phase: 4,
    title: 'Agentic Supplier Negotiator',
    status: 'Planned',
    note: 'Claude 3.5 Sonnet drafts, simulated RFQ/bid flow.',
  },
  {
    phase: 5,
    title: 'Logistics, Finance, Returns & Polish',
    status: 'Planned',
    note: 'EasyPost/Shippo rate shopping, cashflow optimizer, returns portal.',
  },
];

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Welcome back
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">
          {session?.user?.name ?? session?.user?.email}
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          NexusFlow AI is the autonomous supply chain brain for small and medium e-commerce
          businesses. Phase 1 is live; subsequent phases ship per the roadmap below.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard label="Signed-in role" value={session?.user?.role ?? 'VIEWER'} hint="RBAC active" />
        <MetricCard label="Active modules" value="1 / 5" hint="Phase 1 shipped" />
        <MetricCard label="Integrations" value="Stubbed" hint="Shopify / Shippo / QBO / SendGrid" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Development roadmap</CardTitle>
          <CardDescription>
            Build plan from the NexusFlow AI spec. Each phase must be fully functional before
            advancing.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {PHASES.map((p) => (
            <div
              key={p.phase}
              className="flex items-start justify-between gap-4 rounded-lg border bg-secondary/40 px-4 py-3"
            >
              <div>
                <p className="text-sm font-semibold">
                  Phase {p.phase}: {p.title}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{p.note}</p>
              </div>
              <span
                className={
                  p.status === 'Shipped'
                    ? 'rounded-full bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground'
                    : 'rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground'
                }
              >
                {p.status}
              </span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function MetricCard({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardDescription>{label}</CardDescription>
        <CardTitle className="text-2xl">{value}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-xs text-muted-foreground">{hint}</p>
      </CardContent>
    </Card>
  );
}
