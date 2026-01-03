'use client';

import { useState } from 'react';
import { format, addDays, startOfWeek, isSameDay } from 'date-fns';
import { ko } from 'date-fns/locale';
import { mockUser } from '@/lib/mock-data';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Logo } from '@/components/icons';
import { Clock, Globe, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

const availableSlots = [
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '14:00',
  '14:30',
  '15:00',
  '15:30',
  '16:00',
];

export default function SchedulePage() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [step, setStep] = useState<'date' | 'details' | 'confirmed'>('date');
  const [weekOffset, setWeekOffset] = useState(0);

  const today = new Date();
  const weekStart = startOfWeek(addDays(today, weekOffset * 7), {
    weekStartsOn: 1,
  });
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    setSelectedTime(null);
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
  };

  const handleConfirm = () => {
    setStep('details');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('confirmed');
  };

  if (step === 'confirmed') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center p-4">
        <Card className="w-full max-w-md text-center p-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="h-8 w-8 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold mb-2">예약이 확정되었습니다!</h1>
          <p className="text-muted-foreground mb-4">
            {selectedDate && format(selectedDate, 'M월 d일 (EEEE)', { locale: ko })}
            {' '}
            {selectedTime}
          </p>
          <p className="text-sm text-muted-foreground">
            확인 이메일이 발송되었습니다.
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center p-4">
      {/* 로고 */}
      <div className="fixed top-6 left-6 flex items-center gap-2">
        <Logo className="text-primary" />
        <span className="text-xl font-semibold">LifeFlow</span>
      </div>

      <Card className="w-full max-w-4xl shadow-2xl">
        <div className="grid md:grid-cols-5">
          {/* 좌측: 사용자 정보 */}
          <div className="p-8 border-r md:col-span-2">
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <Avatar className="h-20 w-20 mb-4">
                <AvatarImage src={mockUser.avatarUrl} alt={mockUser.name} />
                <AvatarFallback>{mockUser.name[0]}</AvatarFallback>
              </Avatar>
              <p className="text-muted-foreground">{mockUser.name}</p>
              <h1 className="text-2xl font-bold mt-1">30분 커피챗</h1>
              <p className="mt-4 text-muted-foreground">
                함께 이야기 나눠요! 프로젝트 협업이나 커리어 상담 등 편하게
                예약해 주세요.
              </p>
              <div className="mt-6 space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>30분</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  <span>한국 표준시 (KST)</span>
                </div>
              </div>
            </div>
          </div>

          {/* 우측: 날짜/시간 선택 */}
          <div className="p-8 md:col-span-3">
            {step === 'date' ? (
              <div className="space-y-6">
                <h2 className="font-semibold">날짜와 시간을 선택하세요</h2>

                {/* 주간 캘린더 */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setWeekOffset((prev) => prev - 1)}
                      disabled={weekOffset === 0}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <span className="font-medium">
                      {format(weekStart, 'yyyy년 M월', { locale: ko })}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setWeekOffset((prev) => prev + 1)}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-7 gap-1">
                    {days.map((day) => {
                      const isPast = day < today;
                      const isWeekend = day.getDay() === 0 || day.getDay() === 6;
                      const isSelected = selectedDate && isSameDay(day, selectedDate);

                      return (
                        <button
                          key={day.toISOString()}
                          onClick={() => !isPast && !isWeekend && handleDateSelect(day)}
                          disabled={isPast || isWeekend}
                          className={cn(
                            'p-3 rounded-lg text-center transition-colors',
                            isPast || isWeekend
                              ? 'opacity-40 cursor-not-allowed'
                              : 'hover:bg-muted cursor-pointer',
                            isSelected && 'bg-primary text-primary-foreground hover:bg-primary'
                          )}
                        >
                          <div className="text-xs text-muted-foreground">
                            {format(day, 'EEE', { locale: ko })}
                          </div>
                          <div className="text-lg font-semibold">{format(day, 'd')}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 시간 슬롯 */}
                {selectedDate && (
                  <div className="space-y-3">
                    <h3 className="text-sm font-medium">
                      {format(selectedDate, 'M월 d일 (EEEE)', { locale: ko })}
                    </h3>
                    <div className="grid grid-cols-3 gap-2">
                      {availableSlots.map((time) => (
                        <Button
                          key={time}
                          variant={selectedTime === time ? 'default' : 'outline'}
                          onClick={() => handleTimeSelect(time)}
                          className="w-full"
                        >
                          {time}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}

                {selectedDate && selectedTime && (
                  <Button className="w-full" onClick={handleConfirm}>
                    다음
                  </Button>
                )}
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setStep('date')}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <span>
                    {selectedDate &&
                      format(selectedDate, 'M월 d일 (EEEE)', { locale: ko })}{' '}
                    {selectedTime}
                  </span>
                </div>

                <h2 className="font-semibold">정보를 입력하세요</h2>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">이름 *</Label>
                    <Input id="name" required placeholder="홍길동" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">이메일 *</Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      placeholder="example@email.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="note">메모 (선택)</Label>
                    <Input
                      id="note"
                      placeholder="미팅에서 논의하고 싶은 내용"
                    />
                  </div>
                </div>

                <Button type="submit" className="w-full">
                  예약 확정
                </Button>
              </form>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}

