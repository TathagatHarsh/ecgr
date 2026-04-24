'use client';

import { useState } from 'react';
import useSWR from 'swr';
import { mockApi } from '@repo/mock';
import { cn, getTierColor, getTierBgColor, getRatingColor } from '@repo/utils';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar } from '@/components/ui/avatar';
import { LayoutPage } from '@/components/layout/page';
import { Header } from '@/components/layout/header';
import { Sidebar } from '@/components/layout/sidebar';
import { Star, MessageSquare, ExternalLink, Zap } from 'lucide-react';
import { MatchingEngine } from '@/lib/ai/matching-logic';
import { Expert } from '@/lib/types';

export default function ExpertsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTier, setSelectedTier] = useState<string>('');
  const [aiMatching, setAiMatching] = useState(false);
  const [matchResults, setMatchResults] = useState<any[]>([]);

  const { data, isLoading } = useSWR('/api/experts/search', async () => {
    const response = await mockApi.searchExperts({}, 1, 20);
    // Transform mock response to Expert[]
    return (response.data?.data || []).map((r: any) => r.expert) as Expert[];
  });

  const handleAiMatch = async () => {
    if (!searchQuery || !data) return;
    setAiMatching(true);
    try {
      const results = await MatchingEngine.findBestMatches(searchQuery, data);
      setMatchResults(results);
    } catch (error) {
      console.error('AI Match failed:', error);
    } finally {
      setAiMatching(false);
    }
  };

  const filteredExperts = matchResults.length > 0 
    ? matchResults.map(r => r.expert)
    : (data?.filter((expert) => {
        const matchesSearch = expert.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              expert.expertise.some((e) => e.toLowerCase().includes(searchQuery.toLowerCase()));
        const matchesTier = !selectedTier || expert.tier === selectedTier;
        return matchesSearch && matchesTier;
      }) || []);

  return (
    <div className="flex h-screen bg-background">
      <Sidebar open={sidebarOpen} onOpenChange={setSidebarOpen} userRole="client" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <main className="flex-1 overflow-auto">
          <div className="p-6 space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-foreground">Find Experts</h1>
              <p className="text-secondary mt-2">Browse our network of verified experts</p>
            </div>

            {/* Filters */}
            <Card className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-foreground mb-2">Search with AI Assistant</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Describe your project needs (e.g., 'Need a blockchain expert for smart contract audit')"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <Button 
                      onClick={handleAiMatch} 
                      disabled={aiMatching || !searchQuery}
                      className="bg-purple-600 hover:bg-purple-700 text-white gap-2"
                    >
                      <Zap className="w-4 h-4 fill-white" />
                      {aiMatching ? 'Analyzing...' : 'AI Match'}
                    </Button>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Tier Filter</label>
                  <select
                    value={selectedTier}
                    onChange={(e) => {
                      setSelectedTier(e.target.value);
                      setMatchResults([]); // Clear AI results when manually filtering
                    }}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">All Tiers</option>
                    <option value="bronze">Bronze</option>
                    <option value="silver">Silver</option>
                    <option value="gold">Gold</option>
                    <option value="platinum">Platinum</option>
                  </select>
                </div>
              </div>
            </Card>

            {/* Experts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {isLoading ? (
                [...Array(6)].map((_, i) => (
                  <Card key={i} className="p-6">
                    <Skeleton className="h-12 w-12 rounded-full mb-4" />
                    <Skeleton className="h-6 w-3/4 mb-2" />
                    <Skeleton className="h-4 w-full mb-4" />
                    <Skeleton className="h-10 w-full" />
                  </Card>
                ))
              ) : filteredExperts.length > 0 ? (
                filteredExperts.map((expert) => {
                  if (!expert) return null;
                  return (
                    <Card key={expert.id} className="p-6 flex flex-col card-hover border-white/20 animate-fade-in">
                      <div className="flex items-start justify-between mb-4">
                        <Avatar className="w-12 h-12 text-lg border border-white/20 bg-muted">{expert.avatar}</Avatar>
                        <div className="flex flex-col items-end gap-2">
                          <span className={cn(
                            'px-3 py-1 rounded-full text-xs font-semibold',
                            getTierBgColor(expert.tier),
                            getTierColor(expert.tier)
                          )}>
                            {expert.tier.toUpperCase()}
                          </span>
                          {matchResults.length > 0 && (
                            <span className="text-[10px] bg-purple-100 text-purple-700 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                              Match: {(matchResults.find(m => m.expert.id === expert.id)?.score * 100).toFixed(0)}%
                            </span>
                          )}
                        </div>
                      </div>

                      <h3 className="font-semibold text-lg text-foreground">{expert.name}</h3>
                      <div className="flex items-center gap-1 mb-3">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className={cn('font-semibold', getRatingColor(expert.averageRating))}>
                          {expert.averageRating.toFixed(1)}
                        </span>
                        <span className="text-sm text-secondary">({expert.totalEngagements} reviews)</span>
                      </div>

                      <p className="text-sm text-secondary mb-4 flex-1">
                        {expert.expertise.join(', ')}
                      </p>

                      <div className="space-y-2 mb-4 text-sm">
                        <div className="flex justify-between">
                          <span className="text-secondary">Rate:</span>
                          <span className="font-semibold">${expert.hourlyRate}/hr</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-secondary">Experience:</span>
                          <span className="font-semibold">{expert.yearsOfExperience} years</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-secondary">Response:</span>
                          <span className="font-semibold">{expert.responseTime}m avg</span>
                        </div>
                      </div>

                      <Button className="w-full gap-2">
                        <MessageSquare className="w-4 h-4" />
                        Contact Expert
                      </Button>
                    </Card>
                  );
                })
              ) : (
                <Card className="p-12 text-center col-span-full">
                  <p className="text-secondary">No experts found matching your criteria</p>
                </Card>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
