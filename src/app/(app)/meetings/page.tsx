import Link from 'next/link';
import { mockMeetingSummaries } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { ChevronRight, PlusCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export default function MeetingsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground">
          미팅 일정을 관리하고 AI 요약을 확인하세요.
        </p>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          새 미팅
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>미팅 목록</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>제목</TableHead>
                <TableHead>날짜</TableHead>
                <TableHead>참석자</TableHead>
                <TableHead>상태</TableHead>
                <TableHead className="text-right">상세</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockMeetingSummaries.map((meeting) => (
                <TableRow key={meeting.id}>
                  <TableCell className="font-medium">{meeting.title}</TableCell>
                  <TableCell>{meeting.date}</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {meeting.attendees.map((attendee, i) => (
                        <span
                          key={i}
                          className="text-xs text-muted-foreground"
                        >
                          {attendee}
                          {i < meeting.attendees.length - 1 && ', '}
                        </span>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="secondary"
                      className={cn(
                        meeting.status === '완료' &&
                          'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
                        meeting.status === '예정' &&
                          'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300'
                      )}
                    >
                      {meeting.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button asChild variant="ghost" size="icon">
                      <Link href={`/meetings/${meeting.id}`}>
                        <ChevronRight className="h-4 w-4" />
                      </Link>
                    </Button>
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

