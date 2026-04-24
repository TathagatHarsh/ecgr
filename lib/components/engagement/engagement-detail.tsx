'use client';

import { useEffect, useState } from 'react';
import { Engagement } from '@repo/types';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface EngagementDetailProps {
  engagement: Engagement;
}

export function EngagementDetail({ engagement }: EngagementDetailProps) {
  const [daysRemaining, setDaysRemaining] = useState<number>(0);
  const [progressPercent, setProgressPercent] = useState<number>(0);

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  useEffect(() => {
    const end = new Date(engagement.endDate).getTime();
    const start = new Date(engagement.startDate).getTime();
    const now = Date.now();
    
    const days = Math.ceil((end - now) / (1000 * 60 * 60 * 24));
    setDaysRemaining(days > 0 ? days : 0);

    const progress = Math.round(((now - start) / (end - start)) * 100);
    setProgressPercent(Math.min(Math.max(progress, 0), 100));
  }, [engagement.startDate, engagement.endDate]);

  const getTotalBudgetUsed = () => {
    return engagement.totalHours
      ? Math.min((engagement.totalHours / ((new Date(engagement.endDate).getTime() - new Date(engagement.startDate).getTime()) / (1000 * 60 * 60))) * engagement.hourlyRate, engagement.budget)
      : 0;
  };

  return (
    <div className="space-y-6">
      <Card className="p-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-4xl font-bold">{engagement.title}</h1>
            <p className="text-gray-600 mt-2">Engagement ID: {engagement.id}</p>
          </div>
          <Badge className="text-lg px-4 py-2">{engagement.status}</Badge>
        </div>

        {engagement.description && (
          <p className="text-gray-700 mb-6">{engagement.description}</p>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <p className="text-sm text-gray-600">Status</p>
            <p className="text-xl font-semibold">{engagement.status}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Budget</p>
            <p className="text-xl font-semibold">${engagement.budget.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Hourly Rate</p>
            <p className="text-xl font-semibold">${engagement.hourlyRate}/hr</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Days Remaining</p>
            <p className="text-xl font-semibold">{daysRemaining} days</p>
          </div>
        </div>
      </Card>

      <Card className="p-8">
        <h2 className="text-2xl font-bold mb-6">Timeline</h2>
        <div className="space-y-4">
          <div className="flex gap-4">
            <div>
              <p className="text-sm text-gray-600">Start Date</p>
              <p className="font-semibold">{formatDate(engagement.startDate)}</p>
            </div>
            <div className="flex-1" />
            <div>
              <p className="text-sm text-gray-600">End Date</p>
              <p className="font-semibold">{formatDate(engagement.endDate)}</p>
            </div>
          </div>

          <div className="mt-8">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">Progress</span>
              <span className="font-medium">
                {progressPercent}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-blue-600 h-3 rounded-full transition-all"
                style={{
                  width: `${progressPercent}%`,
                }}
              />
            </div>
          </div>
        </div>
      </Card>

      <Card className="p-8">
        <h2 className="text-2xl font-bold mb-6">Budget Breakdown</h2>
        <div className="space-y-4">
          <div className="flex justify-between">
            <span className="text-gray-600">Total Budget</span>
            <span className="font-semibold">${engagement.budget.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Amount Used</span>
            <span className="font-semibold">${getTotalBudgetUsed().toLocaleString()}</span>
          </div>
          <div className="border-t pt-4 flex justify-between">
            <span className="text-gray-600">Remaining</span>
            <span className="font-semibold text-green-600">
              ${(engagement.budget - getTotalBudgetUsed()).toLocaleString()}
            </span>
          </div>

          <div className="mt-6">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">Budget Utilization</span>
              <span className="font-medium">
                {Math.round((getTotalBudgetUsed() / engagement.budget) * 100)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-green-600 h-2 rounded-full transition-all"
                style={{
                  width: `${Math.min(100, Math.round((getTotalBudgetUsed() / engagement.budget) * 100))}%`,
                }}
              />
            </div>
          </div>
        </div>
      </Card>

      <Card className="p-8">
        <h2 className="text-2xl font-bold mb-6">Actions</h2>
        <div className="flex gap-4 flex-wrap">
          {engagement.status === 'active' && (
            <>
              <Button>Log Hours</Button>
              <Button variant="outline">Pause Engagement</Button>
              <Button variant="outline" className="text-red-600">
                Cancel
              </Button>
            </>
          )}
          {engagement.status === 'paused' && (
            <>
              <Button>Resume</Button>
              <Button variant="outline" className="text-red-600">
                Cancel
              </Button>
            </>
          )}
          {engagement.status === 'completed' && (
            <Button variant="outline">Leave Review</Button>
          )}
          <Button variant="outline">Contact Expert</Button>
        </div>
      </Card>
    </div>
  );
}
