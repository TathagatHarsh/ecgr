'use client';

import { useState, useEffect } from 'react';
import { PageHeader, PageLayout } from '@/components/layout/page';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { api } from '@/lib/api';
import { Engagement } from '@/types';
import { MessageSquare, Clock, CheckCircle, AlertCircle } from 'lucide-react';

export default function EngagementsPage() {
  const [engagements, setEngagements] = useState<Engagement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadEngagements = async () => {
      try {
        const data = await api.getClientEngagements('client-001');
        setEngagements(data);
      } catch (error) {
        console.error('Failed to load engagements:', error);
      } finally {
        setLoading(false);
      }
    };

    loadEngagements();
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'in_progress':
        return <Clock className="h-4 w-4 text-blue-600" />;
      case 'pending':
        return <AlertCircle className="h-4 w-4 text-yellow-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in_progress':
        return 'bg-blue-100 text-blue-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <PageLayout>
      <PageHeader>
        <h1 className="text-3xl font-bold">Engagements</h1>
        <p className="text-gray-600">Track your expert engagements and interactions</p>
      </PageHeader>

      <div className="grid gap-4">
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-64" />
                <Skeleton className="h-4 w-48 mt-2" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-4 w-full" />
              </CardContent>
            </Card>
          ))
        ) : engagements.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-gray-500">No engagements yet</p>
            </CardContent>
          </Card>
        ) : (
          engagements.map((engagement) => (
            <Card key={engagement.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle>{engagement.title}</CardTitle>
                    <CardDescription>{engagement.expert_name}</CardDescription>
                  </div>
                  <Badge className={getStatusColor(engagement.status)}>
                    {getStatusIcon(engagement.status)}
                    <span className="ml-2 capitalize">{engagement.status.replace('_', ' ')}</span>
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  <p className="text-sm text-gray-600">{engagement.description}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Rate: ${engagement.rate}/hour</span>
                    <span className="text-gray-600">Duration: {engagement.duration} hours</span>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Message
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      View Details
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </PageLayout>
  );
}
