'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@repo/utils';
import { FileText, Users, MessageSquare, CreditCard, Settings, ChevronRight } from 'lucide-react';
import { isFeatureEnabled, FeatureFlag } from '@repo/config';

interface SidebarProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  userRole: 'client' | 'expert' | 'admin';
}

const CLIENT_NAVIGATION = [
  { href: '/', label: 'Dashboard', icon: FileText },
  { href: '/requests', label: 'My Requests', icon: FileText, feature: FeatureFlag.REQUEST_SUBMISSION },
  { href: '/experts', label: 'Find Experts', icon: Users, feature: FeatureFlag.EXPERT_SEARCH },
  { href: '/engagements', label: 'Engagements', icon: MessageSquare, feature: FeatureFlag.ENGAGEMENT_TRACKING },
  { href: '/payments', label: 'Payments', icon: CreditCard, feature: FeatureFlag.BASIC_PAYMENTS },
  { href: '/settings', label: 'Settings', icon: Settings },
];

const EXPERT_NAVIGATION = [
  { href: '/expert', label: 'Expert Dashboard', icon: FileText },
  { href: '/expert/profile', label: 'My Profile', icon: Users },
  { href: '/expert/engagements', label: 'Active Projects', icon: MessageSquare },
  { href: '/expert/earnings', label: 'Earnings', icon: CreditCard },
  { href: '/settings', label: 'Settings', icon: Settings },
];

const OPS_NAVIGATION = [
  { href: '/ops', label: 'Admin Dashboard', icon: FileText },
  { href: '/ops/experts', label: 'Manage Experts', icon: Users },
  { href: '/ops/requests', label: 'Monitor Requests', icon: MessageSquare },
  { href: '/ops/compliance', label: 'Compliance Hub', icon: CreditCard },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export function Sidebar({ open, onOpenChange, userRole }: SidebarProps) {
  const pathname = usePathname();

  const getNavigation = () => {
    switch (userRole) {
      case 'expert': return EXPERT_NAVIGATION;
      case 'admin': return OPS_NAVIGATION;
      default: return CLIENT_NAVIGATION;
    }
  };

  const navigation = getNavigation().filter((item: any) => !item.feature || isFeatureEnabled(item.feature));

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => onOpenChange(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed md:static inset-y-0 left-0 z-30 w-72 glass border-r border-white/20 transition-transform duration-300 md:translate-x-0 flex flex-col',
          open ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="p-8 flex items-center justify-between border-b border-white/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
              <span className="text-white font-bold text-xl">EN</span>
            </div>
            <div>
              <p className="text-sm font-bold text-foreground">Expert Network</p>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">Enterprise</p>
            </div>
          </div>
          <button
            onClick={() => onOpenChange(false)}
            className="md:hidden text-muted-foreground hover:text-foreground transition-colors"
          >
            ✕
          </button>
        </div>

        <nav className="p-6 flex-1 space-y-1.5 overflow-y-auto">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link key={item.href} href={item.href}>
                <div
                  className={cn(
                    'group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 cursor-pointer',
                    isActive
                      ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25'
                      : 'text-muted-foreground hover:bg-primary/10 hover:text-primary'
                  )}
                >
                  <Icon className={cn(
                    "w-5 h-5 transition-transform duration-200 group-hover:scale-110",
                    isActive ? "text-white" : "text-muted-foreground group-hover:text-primary"
                  )} />
                  <span className="flex-1 font-semibold text-sm">{item.label}</span>
                  {isActive && <ChevronRight className="w-4 h-4 animate-fade-in" />}
                </div>
              </Link>
            );
          })}
        </nav>

        <div className="p-6 border-t border-white/20">
          <div className="bg-gradient-to-br from-primary/10 to-indigo-500/10 rounded-2xl p-4 border border-primary/10">
            <p className="text-xs font-bold text-primary mb-1 uppercase tracking-wider">Storage Plan</p>
            <div className="flex justify-between items-center text-[10px] text-muted-foreground mb-2">
              <span>Enterprise Tier</span>
              <span>Unlimited</span>
            </div>
            <div className="w-full bg-primary/20 rounded-full h-1.5">
              <div className="bg-primary h-1.5 rounded-full w-[85%]"></div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-white/20 bg-muted/30">
          <p className="text-[10px] text-muted-foreground text-center font-medium">Expert Network Platform v2.4.0</p>
        </div>
      </aside>
    </>
  );
}
