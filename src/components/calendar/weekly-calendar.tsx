'use client';

import { cn } from '@/lib/utils';
import { format, startOfWeek, addDays, isSameDay } from 'date-fns';
import { ko } from 'date-fns/locale';

interface Event {
  id: string;
  title: string;
  start: Date;
  end: Date;
  type: 'meeting' | 'focus';
  attendees?: string[];
}

interface WeeklyCalendarProps {
  events: Event[];
}

const hours = Array.from({ length: 12 }, (_, i) => i + 8); // 8 AM to 7 PM

export function WeeklyCalendar({ events }: WeeklyCalendarProps) {
  const today = new Date(2025, 0, 6); // 2025년 1월 6일 (월요일)
  const weekStart = startOfWeek(today, { weekStartsOn: 1 }); // 월요일 시작

  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const getEventsForDay = (day: Date) => {
    return events.filter((event) => isSameDay(event.start, day));
  };

  const getEventStyle = (event: Event) => {
    const startHour = event.start.getHours();
    const startMinute = event.start.getMinutes();
    const endHour = event.end.getHours();
    const endMinute = event.end.getMinutes();

    const top = ((startHour - 8) * 60 + startMinute) * (60 / 60);
    const height =
      ((endHour - startHour) * 60 + (endMinute - startMinute)) * (60 / 60);

    return {
      top: `${top}px`,
      height: `${height}px`,
    };
  };

  return (
    <div className="h-full border rounded-lg bg-card overflow-hidden">
      {/* 헤더 - 요일 */}
      <div className="grid grid-cols-8 border-b bg-muted/30">
        <div className="p-2 text-center text-sm text-muted-foreground border-r" />
        {days.map((day) => (
          <div
            key={day.toISOString()}
            className={cn(
              'p-2 text-center border-r last:border-r-0',
              isSameDay(day, today) && 'bg-primary/10'
            )}
          >
            <div className="text-xs text-muted-foreground">
              {format(day, 'EEE', { locale: ko })}
            </div>
            <div
              className={cn(
                'text-lg font-semibold',
                isSameDay(day, today) && 'text-primary'
              )}
            >
              {format(day, 'd')}
            </div>
          </div>
        ))}
      </div>

      {/* 캘린더 본문 */}
      <div className="grid grid-cols-8 overflow-auto max-h-[calc(100vh-300px)]">
        {/* 시간 축 */}
        <div className="border-r">
          {hours.map((hour) => (
            <div
              key={hour}
              className="h-[60px] border-b text-xs text-muted-foreground text-right pr-2 pt-1"
            >
              {hour}:00
            </div>
          ))}
        </div>

        {/* 각 요일 */}
        {days.map((day) => (
          <div
            key={day.toISOString()}
            className="border-r last:border-r-0 relative"
          >
            {hours.map((hour) => (
              <div key={hour} className="h-[60px] border-b" />
            ))}

            {/* 이벤트 렌더링 */}
            {getEventsForDay(day).map((event) => (
              <div
                key={event.id}
                className={cn(
                  'absolute left-1 right-1 rounded-md px-2 py-1 text-xs overflow-hidden cursor-pointer transition-transform hover:scale-[1.02]',
                  event.type === 'meeting'
                    ? 'bg-primary/90 text-primary-foreground'
                    : 'bg-accent/90 text-accent-foreground'
                )}
                style={getEventStyle(event)}
              >
                <div className="font-medium truncate">{event.title}</div>
                <div className="text-[10px] opacity-80">
                  {format(event.start, 'HH:mm')} - {format(event.end, 'HH:mm')}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

