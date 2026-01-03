'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
} from '@/components/ui/sidebar';
import {
  Bell,
  Calendar,
  LayoutDashboard,
  FileText,
  Settings,
  Briefcase,
  ChevronDown,
  Clock,
} from 'lucide-react';
import { Logo } from '@/components/icons';
import { mockUser } from '@/lib/mock-data';
import { ThemeToggle } from '@/components/theme-toggle';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: '대시보드' },
  { href: '/calendar', icon: Calendar, label: '캘린더' },
  { href: '/meetings', icon: Briefcase, label: '미팅' },
  { href: '/time-tracking', icon: Clock, label: '시간 기록' },
  { href: '/invoices', icon: FileText, label: '인보이스' },
  { href: '/settings', icon: Settings, label: '설정' },
];

const pageTitles: { [key: string]: string } = {
  '/dashboard': '대시보드',
  '/calendar': '캘린더',
  '/meetings': '미팅',
  '/time-tracking': '시간 기록',
  '/invoices': '인보이스',
  '/settings': '설정',
};

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const getPageTitle = () => {
    const basePath = '/' + pathname.split('/')[1];
    if (basePath === '/meetings' && pathname.split('/').length > 2) {
      return '미팅 상세';
    }
    return pageTitles[basePath] || 'LifeFlow';
  };

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-4">
          <div className="flex items-center gap-2">
            <Logo className="text-primary" />
            <span className="text-xl font-semibold text-foreground">
              LifeFlow
            </span>
          </div>
        </SidebarHeader>
        <SidebarContent className="px-2">
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href}>
                  <SidebarMenuButton
                    isActive={pathname.startsWith(item.href)}
                    tooltip={item.label}
                  >
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
          <div className="mt-auto">
            <Separator className="my-4" />
            <Card className="m-2 shadow-none border-dashed bg-muted/50">
              <CardHeader className="p-4 pb-2">
                <CardTitle className="text-sm font-medium">오늘의 요약</CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0 text-sm text-muted-foreground space-y-1">
                <p>📅 미팅 3건</p>
                <p>⏱️ 집중 시간 4시간</p>
                <p>💰 미결제 ₩3,600,000</p>
              </CardContent>
            </Card>
          </div>
        </SidebarContent>
        <SidebarFooter>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="justify-start w-full h-auto p-2">
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-2">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src={mockUser.avatarUrl} alt={mockUser.name} />
                      <AvatarFallback>
                        {mockUser.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="text-left">
                      <p className="text-sm font-medium">{mockUser.name}</p>
                      <p className="text-xs text-muted-foreground">{mockUser.role}</p>
                    </div>
                  </div>
                  <ChevronDown className="w-4 h-4 text-muted-foreground" />
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>내 계정</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>프로필</DropdownMenuItem>
              <DropdownMenuItem>로그아웃</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex items-center justify-between h-16 px-6 border-b bg-card">
          <h1 className="text-2xl font-bold text-foreground">
            {getPageTitle()}
          </h1>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center text-[10px]">
                3
              </Badge>
              <span className="sr-only">알림</span>
            </Button>
            <ThemeToggle />
          </div>
        </header>
        <main className="flex-1 p-6 overflow-auto bg-background/60">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

