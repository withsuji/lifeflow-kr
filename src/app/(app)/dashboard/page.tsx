import { Activity, CreditCard, DollarSign, Percent, Clock } from 'lucide-react';
import { StatsCard } from '@/components/dashboard/stats-card';
import { RevenueChart } from '@/components/dashboard/revenue-chart';
import { RecentActivity } from '@/components/dashboard/recent-activity';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* 주요 지표 카드 */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="예상 수익"
          value="₩12,345,000"
          icon={DollarSign}
          change="지난 달 대비 +5.2%"
          color="bg-primary"
        />
        <StatsCard
          title="집중 시간 비율"
          value="68%"
          icon={Percent}
          change="지난 주 대비 +12%"
          color="bg-accent"
        />
        <StatsCard
          title="미결제 인보이스"
          value="3건"
          icon={CreditCard}
          change="총 ₩7,200,000"
          color="bg-orange-500"
        />
        <StatsCard
          title="이번 주 기록 시간"
          value="32.5시간"
          icon={Clock}
          change="지난 주 대비 -2시간"
          color="bg-purple-500"
        />
      </div>

      {/* 차트 및 활동 피드 */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>
        <div className="lg:col-span-1">
          <RecentActivity />
        </div>
      </div>
    </div>
  );
}

