'use client';

import { Card } from '@/components/ui/card';
import { cn } from '@repo/utils';

interface StatCardProps {
  label: string;
  value: string | number;
  icon?: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  description?: string;
}

export function StatCard({ label, value, icon, trend, description }: StatCardProps) {
  return (
    <Card className="p-6 card-hover border-white/20 relative overflow-hidden animate-fade-in group">
      <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-full -mr-10 -mt-10 transition-transform group-hover:scale-150"></div>
      <div className="flex items-start justify-between relative z-10">
        <div className="flex-1">
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">{label}</p>
          <p className="text-3xl font-extrabold text-foreground tracking-tight">{value}</p>
          {description && (
            <p className="text-[10px] text-muted-foreground mt-1 font-medium italic">{description}</p>
          )}
          {trend && (
            <div className={cn(
              "text-[10px] mt-2 font-bold flex items-center gap-1",
              trend.isPositive ? 'text-green-600' : 'text-red-600'
            )}>
              <span className="bg-current/10 px-1.5 py-0.5 rounded flex items-center">
                {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
              </span>
              <span className="text-muted-foreground/60 font-medium">vs last month</span>
            </div>
          )}
        </div>
        {icon && (
          <div className="p-3 bg-muted rounded-xl text-primary/70 transition-colors group-hover:bg-primary/10 group-hover:text-primary">
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
}
