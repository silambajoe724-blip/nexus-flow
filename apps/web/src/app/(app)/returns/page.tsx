import { PhasePlaceholder } from '@/components/phase-placeholder';

export default function ReturnsPage() {
  return (
    <PhasePlaceholder
      phase={5}
      title="Returns Management Portal"
      description="Process returns, generate return labels, and route returned goods efficiently."
      bullets={[
        'Customer-facing return request flow',
        'Return label generation via Shippo / EasyPost',
        'Inbound routing rules (resell, refurbish, dispose)',
      ]}
    />
  );
}
