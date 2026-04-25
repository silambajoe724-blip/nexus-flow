import { PhasePlaceholder } from '@/components/phase-placeholder';

export default function LogisticsPage() {
  return (
    <PhasePlaceholder
      phase={5}
      title="Automated Logistics & Compliance Engine"
      description="Generate commercial invoices and packing lists from POs, and multi-carrier rate shop for the cheapest / fastest ship option."
      bullets={[
        'EasyPost / Shippo multi-carrier rate shopping',
        'Commercial invoice + packing list generation',
        'Customs paperwork automation',
      ]}
    />
  );
}
