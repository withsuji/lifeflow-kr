'use client';

import {
  Bar,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import { mockRevenueData } from '@/lib/mock-data';

const chartConfig = {
  수익: {
    label: '수익',
    color: 'hsl(var(--chart-1))',
  },
  목표: {
    label: '목표',
    color: 'hsl(var(--chart-2))',
  },
} satisfies ChartConfig;

export function RevenueChart() {
  return (
    <Card className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
      <CardHeader>
        <CardTitle>월간 수익 현황</CardTitle>
        <CardDescription>최근 6개월간 수익 및 목표 달성률</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <BarChart
            data={mockRevenueData}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              className="text-xs"
            />
            <YAxis
              tickFormatter={(value) => `₩${(value / 10000).toFixed(0)}만`}
              tickLine={false}
              axisLine={false}
              className="text-xs"
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  formatter={(value, name) => (
                    <span>
                      {name}: ₩{Number(value).toLocaleString()}
                    </span>
                  )}
                />
              }
            />
            <Bar
              dataKey="수익"
              fill="var(--color-수익)"
              radius={[4, 4, 0, 0]}
            />
            <Bar
              dataKey="목표"
              fill="var(--color-목표)"
              radius={[4, 4, 0, 0]}
              opacity={0.5}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

