'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  User,
  BookOpenCheck,
  Bot,
  HelpCircle,
  LogOut,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { Landmark } from '@/components/icons';
import { Button } from '@/components/ui/button';

const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/upi', label: 'UPI Transfer', icon: Send },
  { href: '/insights', label: 'Spending Insights', icon: Bot },
  { href: '/services', label: 'Service Requests', icon: BookOpenCheck },
  { href: '/kyc', label: 'KYC Verification', icon: ShieldCheck },
  { href: '/profile', label: 'Profile', icon: User },
  { href: '/help', label: 'Help & Support', icon: HelpCircle },
];

export function AppNavigation() {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col">
      <SidebarHeader className="p-4">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-foreground/10">
            <Landmark className="h-6 w-6 text-primary-foreground" />
          </div>
          <div className="flex flex-col">
            <h2 className="text-lg font-semibold text-primary-foreground">MSA Bank</h2>
            <p className="text-xs text-primary-foreground/80">of India</p>
          </div>
        </Link>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href)}
                className="w-full justify-start"
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4 mt-auto">
        <Button variant="ghost" className="w-full justify-start gap-2 text-primary-foreground/80 hover:bg-primary-foreground/10 hover:text-primary-foreground">
          <LogOut className="h-5 w-5" />
          <span>Logout</span>
        </Button>
      </SidebarFooter>
    </div>
  );
}
