'use client';

import { mockUser } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Check, ExternalLink, Upload } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-3xl">
      {/* 프로필 설정 */}
      <Card>
        <CardHeader>
          <CardTitle>프로필 설정</CardTitle>
          <CardDescription>개인 정보를 업데이트하세요.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-6">
            <Avatar className="h-20 w-20">
              <AvatarImage src={mockUser.avatarUrl} alt={mockUser.name} />
              <AvatarFallback className="text-lg">
                {mockUser.name[0]}
              </AvatarFallback>
            </Avatar>
            <Button variant="outline">
              <Upload className="mr-2 h-4 w-4" />
              사진 변경
            </Button>
          </div>

          <Separator />

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">이름</Label>
              <Input id="name" defaultValue={mockUser.name} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">이메일</Label>
              <Input id="email" type="email" defaultValue={mockUser.email} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">직업</Label>
              <Input id="role" defaultValue={mockUser.role} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="timezone">시간대</Label>
              <Input id="timezone" defaultValue="Asia/Seoul (KST)" disabled />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 캘린더 연동 */}
      <Card>
        <CardHeader>
          <CardTitle>캘린더 연동</CardTitle>
          <CardDescription>외부 캘린더 계정을 연결하세요.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <span className="text-red-600 font-bold">G</span>
              </div>
              <div>
                <p className="font-medium">Google Calendar</p>
                <p className="text-sm text-muted-foreground">
                  suji.kim@gmail.com
                </p>
              </div>
            </div>
            <Badge className="bg-green-100 text-green-800">
              <Check className="mr-1 h-3 w-3" />
              연결됨
            </Badge>
          </div>

          <div className="flex items-center justify-between p-4 border rounded-lg border-dashed">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="text-blue-600 font-bold">O</span>
              </div>
              <div>
                <p className="font-medium">Outlook Calendar</p>
                <p className="text-sm text-muted-foreground">연결되지 않음</p>
              </div>
            </div>
            <Button variant="outline" size="sm">
              <ExternalLink className="mr-2 h-4 w-4" />
              연결하기
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* 알림 설정 */}
      <Card>
        <CardHeader>
          <CardTitle>알림 설정</CardTitle>
          <CardDescription>알림 수신 방법을 설정하세요.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">이메일 알림</p>
              <p className="text-sm text-muted-foreground">
                미팅 리마인더 및 인보이스 알림
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">브라우저 알림</p>
              <p className="text-sm text-muted-foreground">
                실시간 알림 수신
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">주간 리포트</p>
              <p className="text-sm text-muted-foreground">
                매주 월요일 주간 요약 이메일
              </p>
            </div>
            <Switch />
          </div>
        </CardContent>
      </Card>

      {/* 저장 버튼 */}
      <div className="flex justify-end">
        <Button size="lg">변경사항 저장</Button>
      </div>
    </div>
  );
}

