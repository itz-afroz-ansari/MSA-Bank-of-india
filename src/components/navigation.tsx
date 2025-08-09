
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
  Shield,
  Settings,
  Network,
  Calculator,
  Smartphone,
  Tv2,
  Repeat,
  Landmark,
  LineChart,
  CreditCard,
  TrainFront,
  QrCode,
  Car,
  ShieldAlert,
} from 'lucide-react';
import { Landmark as LandmarkIcon } from '@/components/icons';
import { Button } from '@/components/ui/button';

const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/upi', label: 'UPI Transfer', icon: Send },
  { href: '/insights', label: 'Spending Insights', icon: Bot },
  { href: '/services', label: 'Service Requests', icon: BookOpenCheck },
  { href: '/insurance', label: 'Insurance', icon: Shield },
  { href: '/kyc', label: 'KYC Verification', icon: ShieldCheck },
  { href: '/card-controls', label: 'Card Controls', icon: Settings },
  { href: '/npci', label: 'NPCI Services', icon: Network },
  { href: '/calculators', label: 'Calculators', icon: Calculator },
  { href: '/recharge', label: 'Recharge', icon: Smartphone },
  { href: '/dth-recharge', label: 'DTH Recharge', icon: Tv2 },
  { href: '/subscriptions', label: 'Subscriptions', icon: Repeat },
  { href: '/gov-schemes', label: 'Gov. Schemes', icon: Landmark },
  { href: '/stock-investment', label: 'Stock Investment', icon: LineChart },
  { href: '/ncmc-card', label: 'NCMC Card', icon: CreditCard },
  { href: '/metro-card', label: 'Metro Card', icon: TrainFront },
  { href: '/metro-qr', label: 'Metro QR', icon: QrCode },
  { href: '/fastag', label: 'FASTag', icon: Car },
  { href: '/raise-complaint', label: 'Raise Complaint', icon: ShieldAlert },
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
            <LandmarkIcon className="h-6 w-6 text-primary-foreground" />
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
    </div>
  );
}
