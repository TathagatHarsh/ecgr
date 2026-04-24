'use client';

import useSWR from 'swr';
import { mockApi } from '@repo/mock';
import { cn } from '@repo/utils';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { FileText, Users, Zap, DollarSign } from 'lucide-react';

export function DashboardOverview() {
  const { data, isLoading } = useSWR('/api/dashboard/metrics', async () => {
    const response = await mockApi.getDashboardMetrics();
    return response.data;
  });

  const metrics = [
    {
      label: 'Total Requests',
      value: data?.overview.totalRequests || 0,
      icon: FileText,
      color: 'bg-blue-100 text-blue-600',
    },
    {
      label: 'Active Engagements',
      value: data?.overview.activeEngagements || 0,
      icon: Zap,
      color: 'bg-yellow-100 text-yellow-600',
    },
    {
      label: 'Expert Network',
      value: data?.overview.totalExperts || 0,
      icon: Users,
      color: 'bg-green-100 text-green-600',
    },
    {
      label: 'Total Spent',
      value: `$${(data?.overview.totalRevenue || 0).toLocaleString()}`,
      icon: DollarSign,
      color: 'bg-purple-100 text-purple-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-slide-up">
      {metrics.map((metric) => {
        const Icon = metric.icon;
        return (
          <Card key={metric.label} className="p-6 relative overflow-hidden card-hover border-white/20">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-12 -mt-12 transition-transform group-hover:scale-150"></div>
            <div className="relative z-10 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">{metric.label}</p>
                {isLoading ? (
                  <Skeleton className="w-16 h-10 mt-1" />
                ) : (
                  <p className="text-4xl font-extrabold text-foreground tracking-tight">{metric.value}</p>
                )}
              </div>
              <div className={cn(
                "p-4 rounded-2xl shadow-inner",
                metric.color
              )}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <span className="text-[10px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded font-bold">+12%</span>
              <span className="text-[10px] text-muted-foreground font-medium">vs last month</span>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
