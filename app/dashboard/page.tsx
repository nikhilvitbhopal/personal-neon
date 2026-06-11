import { ChartSection } from '@/components/Dashboard/ChartSection';
import { ProductivityStats } from '@/components/Dashboard/ProductivityStats';
import { UpcomingDeadlines } from '@/components/Dashboard/UpcomingDeadlines';
import { DailyMission } from '@/components/MissionPanel/DailyMission';

export default function DashboardPage() {
  return (
    <div className="max-w-[1600px] mx-auto w-full px-8 py-12 space-y-12">
      <ProductivityStats />
      <ChartSection />
      <div className="grid gap-12 xl:grid-cols-[minmax(0,1fr)_420px]">
        <UpcomingDeadlines />
        <DailyMission />
      </div>
    </div>
  );
}
