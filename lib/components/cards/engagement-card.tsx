'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Engagement } from '@repo/types';

interface EngagementCardProps {
  engagement: Engagement;
  onViewDetails?: (id: string) => void;
}

export function EngagementCard({ engagement, onViewDetails }: EngagementCardProps) {
  const statusColors: Record<string, string> = {
    active: 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
    paused: 'bg-yellow-100 text-yellow-800',
    cancelled: 'bg-red-100 text-red-800',
  };

  const getProgressPercentage = () => {
    if (engagement.status === 'completed') return 100;
    const start = new Date(engagement.startDate).getTime();
    const end = new Date(engagement.endDate).getTime();
    const now = Date.now();
    return Math.min(100, Math.max(0, ((now - start) / (end - start)) * 100));
  };

  return (
    <Card className="p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold">{engagement.title}</h3>
          <p className="text-sm text-gray-600">{engagement.expertName}</p>
        </div>
        <Badge className={statusColors[engagement.status] || 'bg-gray-100 text-gray-800'}>
          {engagement.status}
        </Badge>
      </div>

      <div className="space-y-3">
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-600">Progress</span>
            <span className="font-medium">{Math.round(getProgressPercentage())}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all"
              style={{ width: `${getProgressPercentage()}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-600">Duration</p>
            <p className="font-medium">
              {Math.ceil((new Date(engagement.endDate).getTime() - new Date(engagement.startDate).getTime()) / (1000 * 60 * 60 * 24))} days
            </p>
          </div>
          <div>
            <p className="text-gray-600">Budget</p>
            <p className="font-medium">${engagement.budget.toLocaleString()}</p>
          </div>
        </div>

        {engagement.description && (
          <p className="text-sm text-gray-700 line-clamp-2">{engagement.description}</p>
        )}

        <Button
          variant="outline"
          onClick={() => onViewDetails?.(engagement.id)}
          className="w-full"
        >
          View Details
        </Button>
      </div>
    </Card>
  );
}
