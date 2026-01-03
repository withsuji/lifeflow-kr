'use client';

import { useState } from 'react';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';
import { mockTimeEntries } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { PlusCircle, Play, Pause } from 'lucide-react';

export default function TimeTrackingPage() {
  const [isTracking, setIsTracking] = useState(false);

  const totalHours = mockTimeEntries.reduce((sum, entry) => sum + entry.hours, 0);
  const billableHours = mockTimeEntries
    .filter((e) => e.billable)
    .reduce((sum, entry) => sum + entry.hours, 0);
  const totalRevenue = mockTimeEntries
    .filter((e) => e.billable)
    .reduce((sum, entry) => sum + entry.hours * entry.hourlyRate, 0);

  return (
    <div className="space-y-6">
      {/* 타이머 카드 */}
      <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-none">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium">현재 작업</h3>
              <p className="text-3xl font-bold mt-2 font-mono">00:00:00</p>
              <p className="text-muted-foreground mt-1">
                {isTracking ? '작업 중...' : '타이머를 시작하세요'}
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                size="lg"
                onClick={() => setIsTracking(!isTracking)}
                className={isTracking ? 'bg-orange-500 hover:bg-orange-600' : ''}
              >
                {isTracking ? (
                  <>
                    <Pause className="mr-2 h-4 w-4" />
                    일시정지
                  </>
                ) : (
                  <>
                    <Play className="mr-2 h-4 w-4" />
                    시작하기
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 요약 카드 */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              총 기록 시간
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{totalHours}시간</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              청구 가능 시간
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{billableHours}시간</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              예상 수익
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">₩{totalRevenue.toLocaleString()}</p>
          </CardContent>
        </Card>
      </div>

      {/* 시간 기록 테이블 */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>시간 기록</CardTitle>
            <CardDescription>최근 시간 기록 내역</CardDescription>
          </div>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            수동 추가
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>날짜</TableHead>
                <TableHead>프로젝트</TableHead>
                <TableHead>설명</TableHead>
                <TableHead className="text-center">시간</TableHead>
                <TableHead className="text-center">청구 가능</TableHead>
                <TableHead className="text-right">금액</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockTimeEntries.map((entry) => (
                <TableRow key={entry.id}>
                  <TableCell>
                    {format(entry.date, 'M월 d일 (EEE)', { locale: ko })}
                  </TableCell>
                  <TableCell className="font-medium">{entry.project}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {entry.description}
                  </TableCell>
                  <TableCell className="text-center">{entry.hours}시간</TableCell>
                  <TableCell className="text-center">
                    <Switch checked={entry.billable} disabled />
                  </TableCell>
                  <TableCell className="text-right">
                    {entry.billable ? (
                      `₩${(entry.hours * entry.hourlyRate).toLocaleString()}`
                    ) : (
                      <span className="text-muted-foreground">-</span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

