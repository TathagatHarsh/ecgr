'use client';

import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@repo/utils';
import { Request } from '@repo/types';

interface RequestCardProps {
  request: Request;
  onViewDetails?: (id: string) => void;
  onDelete?: (id: string) => void;
  showActions?: boolean;
}

export function RequestCard({
  request,
  onViewDetails,
  onDelete,
  showActions = true,
}: RequestCardProps) {
  const [timeAgo, setTimeAgo] = useState<string>('');

  const statusColors: Record<string, string> = {
    open: 'bg-blue-100 text-blue-800',
    in_progress: 'bg-yellow-100 text-yellow-800',
    completed: 'bg-green-100 text-green-800',
    closed: 'bg-gray-100 text-gray-800',
  };

  useEffect(() => {
    const getTimeago = (date: Date) => {
      const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
      if (seconds < 60) return 'just now';
      if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
      if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
      return `${Math.floor(seconds / 86400)}d ago`;
    };
    setTimeAgo(getTimeago(request.createdAt));
  }, [request.createdAt]);

  return (
    <Card className="p-6 card-hover border-white/20 animate-fade-in group">
      <div className="flex justify-between items-start mb-5">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">{request.title}</h3>
          </div>
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{timeAgo}</p>
        </div>
        <Badge className={cn("px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm", statusColors[request.status] || 'bg-muted text-muted-foreground')}>
          {request.status.replace('_', ' ')}
        </Badge>
      </div>

      <p className="text-sm text-muted-foreground mb-6 line-clamp-2 leading-relaxed">
        {request.description}
      </p>

      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-muted/50 p-3 rounded-2xl border border-white/10">
          <p className="text-[10px] font-bold text-muted-foreground uppercase mb-1">Expertise</p>
          <p className="font-bold text-sm text-foreground truncate">{request.expertise}</p>
        </div>
        <div className="bg-muted/50 p-3 rounded-2xl border border-white/10">
          <p className="text-[10px] font-bold text-muted-foreground uppercase mb-1">Budget</p>
          <p className="font-bold text-sm text-foreground">${request.budget?.toLocaleString() || 'TBD'}</p>
        </div>
        <div className="bg-muted/50 p-3 rounded-2xl border border-white/10">
          <p className="text-[10px] font-bold text-muted-foreground uppercase mb-1">Proposals</p>
          <p className="font-bold text-sm text-foreground">{request.proposalCount || 0}</p>
        </div>
      </div>

      {showActions && (
        <div className="flex gap-3">
          <Button
            variant="default"
            size="sm"
            onClick={() => onViewDetails?.(request.id)}
            className="flex-1 btn-premium bg-primary hover:bg-primary/90 font-bold text-xs"
          >
            Manage Engagement
          </Button>
          {onDelete && request.status === 'open' && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => onDelete(request.id)}
              className="text-destructive hover:bg-destructive/10 border-destructive/20 font-bold text-xs px-4"
            >
              Delete
            </Button>
          )}
        </div>
      )}
    </Card>
  );
}
