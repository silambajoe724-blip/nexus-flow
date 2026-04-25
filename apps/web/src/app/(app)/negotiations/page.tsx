import { PhasePlaceholder } from '@/components/phase-placeholder';

export default function NegotiationsPage() {
  return (
    <PhasePlaceholder
      phase={4}
      title="Autonomous Supplier Negotiator"
      description="Define a sourcing goal and let the agent draft RFQs, compare bids, and track supplier compliance."
      bullets={[
        'Claude 3.5 Sonnet drafts and refines supplier emails',
        'RFQ ↔ bid comparison with recommended counter-offers',
        'Supplier compliance scorecards',
      ]}
    />
  );
}
