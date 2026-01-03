import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { CheckCircle, Calendar, Clock, Send } from 'lucide-react';
import { mockRecentActivity } from '@/lib/mock-data';

const iconMap: { [key: string]: React.ReactNode } = {
  'check-circle': <CheckCircle className="h-4 w-4 text-green-500" />,
  calendar: <Calendar className="h-4 w-4 text-blue-500" />,
  clock: <Clock className="h-4 w-4 text-orange-500" />,
  send: <Send className="h-4 w-4 text-purple-500" />,
};

export function RecentActivity() {
  return (
    <Card className="h-full animate-fade-in" style={{ animationDelay: '0.3s' }}>
      <CardHeader>
        <CardTitle>최근 활동</CardTitle>
        <CardDescription>최근 업무 활동 내역</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[260px] pr-4">
          <div className="space-y-4">
            {mockRecentActivity.map((activity, index) => (
              <div
                key={activity.id}
                className="flex items-start gap-3 animate-slide-in"
                style={{ animationDelay: `${0.1 * index}s` }}
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted">
                  {iconMap[activity.icon]}
                </div>
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium leading-none">
                    {activity.title}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {activity.description}
                  </p>
                  <p className="text-xs text-muted-foreground/70">
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}

