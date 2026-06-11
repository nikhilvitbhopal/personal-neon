import { ChartSection } from '@/components/Dashboard/ChartSection';
import { ProductivityStats } from '@/components/Dashboard/ProductivityStats';

export default function AnalyticsPage() {
  return (
    <div className="max-w-[1600px] mx-auto w-full px-8 py-20 space-y-20">
      <div className="border-l-4 border-neon-magenta pl-8">
         <p className="font-mono text-xs uppercase tracking-[0.4em] text-neon-magenta mb-2">Neural Efficiency Data</p>
         <h1 className="holographic-text font-display text-5xl uppercase tracking-tighter">System Analytics</h1>
      </div>
      <ProductivityStats />
      <ChartSection />
    </div>
  );
}
