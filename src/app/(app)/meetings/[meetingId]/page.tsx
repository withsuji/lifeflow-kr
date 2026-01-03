import { mockMeetingSummaries } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Download, Share2 } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default function MeetingDetailPage({
  params,
}: {
  params: { meetingId: string };
}) {
  const meeting = mockMeetingSummaries.find((s) => s.id === params.meetingId);

  if (!meeting) {
    return notFound();
  }

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button asChild variant="ghost" size="icon">
            <Link href="/meetings">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <h2 className="text-xl font-semibold">{meeting.title}</h2>
            <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
              <span>{meeting.date}</span>
              <span>•</span>
              <span>{meeting.attendees.join(', ')}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Share2 className="mr-2 h-4 w-4" />
            공유
          </Button>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            내보내기
          </Button>
        </div>
      </div>

      {/* 탭 콘텐츠 */}
      <Tabs defaultValue="summary">
        <TabsList className="mb-4">
          <TabsTrigger value="summary">AI 요약</TabsTrigger>
          <TabsTrigger value="transcript">전체 녹취록</TabsTrigger>
        </TabsList>

        <TabsContent value="summary">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>미팅 요약</CardTitle>
              <Badge variant="secondary">AI 생성</Badge>
            </CardHeader>
            <CardContent>
              {meeting.summary ? (
                <div className="prose prose-sm dark:prose-invert max-w-none">
                  <div className="whitespace-pre-wrap leading-relaxed">
                    {meeting.summary}
                  </div>
                </div>
              ) : (
                <p className="text-muted-foreground">
                  미팅이 아직 진행되지 않았습니다. 미팅 후 AI 요약이 자동으로
                  생성됩니다.
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transcript">
          <Card>
            <CardHeader>
              <CardTitle>전체 녹취록</CardTitle>
            </CardHeader>
            <CardContent>
              {meeting.transcript ? (
                <div className="whitespace-pre-wrap leading-relaxed text-muted-foreground font-mono text-sm">
                  {meeting.transcript}
                </div>
              ) : (
                <p className="text-muted-foreground">
                  녹취록이 없습니다. 미팅 후 자동으로 생성됩니다.
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

