import { PhasePlaceholder } from '@/components/phase-placeholder';

export default function InventoryPage() {
  return (
    <PhasePlaceholder
      phase={2}
      title="Predictive Inventory Dashboard"
      description="Ingest historical sales, forecast demand, compute dynamic reorder points and safety stock, and surface stockout / overstock alerts."
      bullets={[
        'Shopify adapter (stubbed in Phase 2) pulls catalog, historical sales, real-time orders',
        'Dynamic reorder points and safety stock levels per SKU',
        'Stockout / overstock alert feed',
      ]}
    />
  );
}
