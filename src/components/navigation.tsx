
'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInput,
  SidebarSeparator,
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
  Search,
} from 'lucide-react';
import { Landmark as LandmarkIcon } from '@/components/icons';
import { Button } from '@/components/ui/button';

const mainMenuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/upi', label: 'UPI Transfer', icon: Send },
  { href: '/insights', label: 'Spending Insights', icon: Bot },
  { href: '/services', label: 'Service Requests', icon: BookOpenCheck },
  { href: '/insurance', label: 'Insurance', icon: Shield },
];

const secondaryMenuItems = [
  { href: '/kyc', label: 'KYC Verification', icon: ShieldCheck },
  { href: '/card-controls', label: 'Card Controls', icon: Settings },
  { href: '/npci', label: 'NPCI Services', icon: Network },
  { href: '/calculators', label: 'Calculators', icon: Calculator },
];

const quickTasksItems = [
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
]

const profileMenuItems = [
  { href: '/profile', label: 'Profile', icon: User },
  { href: '/help', label: 'Help & Support', icon: HelpCircle },
];

const allMenuItems = [...mainMenuItems, ...secondaryMenuItems, ...quickTasksItems, ...profileMenuItems];

export function AppNavigation() {
  const pathname = usePathname();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMenuItems = allMenuItems.filter((item) =>
    item.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderMenu = (items: typeof allMenuItems) => items.map((item) => (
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
  ));
  
  const searchMode = searchQuery.length > 0;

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
        <div className="relative mt-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-sidebar-foreground/50" />
          <SidebarInput 
            placeholder="Search" 
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            />
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {searchMode ? (
            renderMenu(filteredMenuItems)
          ) : (
            <>
              {renderMenu(mainMenuItems)}
              <SidebarSeparator />
              {renderMenu(secondaryMenuItems)}
              <SidebarSeparator />
              {renderMenu(quickTasksItems)}
            </>
          )}
        </SidebarMenu>
      </SidebarContent>
       {!searchMode && (
        <SidebarFooter className="p-2 border-t border-sidebar-border">
          <SidebarMenu>
            {renderMenu(profileMenuItems)}
          </SidebarMenu>
        </SidebarFooter>
      )}
    </div>
  );
}
