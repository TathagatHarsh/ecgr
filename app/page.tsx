'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Header } from '@/components/layout/header';
import { Sidebar } from '@/components/layout/sidebar';
import { DashboardOverview } from '@/components/dashboard/overview';
import { FileText, Users, Zap } from 'lucide-react';

export default function ClientHome() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-background selection:bg-primary/20">
      <Sidebar open={sidebarOpen} onOpenChange={setSidebarOpen} userRole="client" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <main className="flex-1 overflow-auto bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-background to-background">
          <div className="p-8 space-y-8 animate-fade-in max-w-7xl mx-auto w-full">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h1 className="text-5xl font-extrabold text-foreground tracking-tight">
                  Welcome back, <span className="text-primary">John</span>
                </h1>
                <p className="text-muted-foreground mt-2 text-lg font-medium">Your expert network is growing. Here's what's happening today.</p>
              </div>
              <div className="flex gap-3">
                <Link href="/requests/new">
                  <Button className="btn-premium bg-primary text-white shadow-lg shadow-primary/25 h-12 px-6 font-bold">Post New Request</Button>
                </Link>
              </div>
            </div>

            <DashboardOverview />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="p-8 card-hover border-white/20 bg-gradient-to-br from-card to-primary/5 group">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <FileText className="w-7 h-7 text-primary" />
                </div>
                <h2 className="text-2xl font-bold mb-3">Launch a Project</h2>
                <p className="text-muted-foreground mb-6 text-sm leading-relaxed">Describe your specific needs and our AI matching engine will connect you with the top 1% of industry experts within minutes.</p>
                <Link href="/requests/new">
                  <Button className="w-full h-11 btn-premium bg-foreground text-background font-bold">Initialize Workflow</Button>
                </Link>
              </Card>

              <Card className="p-8 card-hover border-white/20 bg-gradient-to-br from-card to-indigo-500/5 group">
                <div className="w-14 h-14 bg-indigo-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Users className="w-7 h-7 text-indigo-600" />
                </div>
                <h2 className="text-2xl font-bold mb-3">Explore the Network</h2>
                <p className="text-muted-foreground mb-6 text-sm leading-relaxed">Search through our global database of 10,000+ verified professionals across technology, finance, healthcare, and more.</p>
                <Link href="/experts">
                  <Button variant="outline" className="w-full h-11 btn-premium border-2 font-bold hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200">Browse Directory</Button>
                </Link>
              </Card>
            </div>

            <Card className="p-8 border-white/20 bg-muted/30">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Live Activity</h2>
                <Button variant="ghost" size="sm" className="text-primary font-bold">View History</Button>
              </div>
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                  <Zap className="w-8 h-8 text-muted-foreground/40" />
                </div>
                <p className="text-muted-foreground font-medium">Your recent requests and engagements will appear here in real-time.</p>
              </div>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
