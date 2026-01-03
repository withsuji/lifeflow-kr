import { WeeklyCalendar } from '@/components/calendar/weekly-calendar';
import { mockEvents } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { PlusCircle, Shield } from 'lucide-react';

export default function CalendarPage() {
  return (
    <div className="flex flex-col h-full space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">2025년 1월 6일 - 12일</h2>
        <div className="flex gap-2">
          <Button variant="outline">
            <Shield className="mr-2 h-4 w-4" />
            집중 시간 확보
          </Button>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            새 일정
          </Button>
        </div>
      </div>
      <div className="flex-1 min-h-[600px]">
        <WeeklyCalendar events={mockEvents} />
      </div>
    </div>
  );
}

