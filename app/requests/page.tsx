'use client';

import { useEffect, useState } from 'react';
import { Header } from '@/components/layout/header';
import { Sidebar } from '@/components/layout/sidebar';
import { StatCard } from '@/components/cards/stat-card';
import { RequestCard } from '@/components/cards/request-card';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Request } from '@/types';
import { getRequests, deleteRequest } from '@repo/mock';

export default function RequestsPage() {
  const [requests, setRequests] = useState<Request[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    open: 0,
    inProgress: 0,
    completed: 0,
  });

  useEffect(() => {
    const loadRequests = async () => {
      try {
        const data = await getRequests();
        setRequests(data);

        // Calculate stats
        setStats({
          total: data.length,
          open: data.filter((r) => r.status === 'open').length,
          inProgress: data.filter((r) => r.status === 'in_progress').length,
          completed: data.filter((r) => r.status === 'completed').length,
        });
      } catch (error) {
        console.error('Error loading requests:', error);
      } finally {
        setLoading(false);
      }
    };

    loadRequests();
  }, []);

  const handleViewDetails = (id: string) => {
    // Navigate to details page
    window.location.href = `/requests/${id}`;
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this request?')) return;
    try {
      await deleteRequest(id);
      setRequests((prev) => prev.filter((r) => r.id !== id));
    } catch (error) {
      console.error('Error deleting request:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-7xl">
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-4xl font-bold">My Requests</h1>
              <Button
                onClick={() => {
                  // Scroll to top and navigate
                  window.location.href = '/requests/new';
                }}
              >
                Create New Request
              </Button>
            </div>

            {/* Stats */}
            {!loading && (
              <div className="grid grid-cols-4 gap-4 mb-8">
                <StatCard label="Total Requests" value={stats.total} />
                <StatCard label="Open" value={stats.open} />
                <StatCard label="In Progress" value={stats.inProgress} />
                <StatCard label="Completed" value={stats.completed} />
              </div>
            )}

            {/* Requests List */}
            {loading ? (
              <Card className="p-8">
                <p className="text-center text-gray-600">Loading requests...</p>
              </Card>
            ) : requests.length === 0 ? (
              <Card className="p-8">
                <p className="text-center text-gray-600">
                  No requests yet. Create one to get started!
                </p>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {requests.map((request) => (
                  <RequestCard
                    key={request.id}
                    request={request}
                    onViewDetails={handleViewDetails}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
