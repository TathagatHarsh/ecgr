'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Header } from '@/components/layout/header';
import { Sidebar } from '@/components/layout/sidebar';
import { StatCard } from '@/components/cards/stat-card';
import { Users, FileText, Zap, DollarSign, ShieldCheck, AlertCircle } from 'lucide-react';

export default function OpsDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-background selection:bg-primary/20">
      <Sidebar open={sidebarOpen} onOpenChange={setSidebarOpen} userRole="admin" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <main className="flex-1 overflow-auto bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-red-500/5 via-background to-background">
          <div className="p-8 space-y-8 animate-fade-in max-w-7xl mx-auto w-full">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h1 className="text-5xl font-extrabold text-foreground tracking-tight">
                  Ops <span className="text-red-600">Dashboard</span>
                </h1>
                <p className="text-muted-foreground mt-2 text-lg font-medium">Platform monitoring, compliance, and user vetting.</p>
              </div>
              <div className="flex gap-3">
                <Button className="btn-premium bg-red-600 text-white shadow-lg shadow-red-600/25 h-12 px-6 font-bold">System Status: Healthy</Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard label="Platform Revenue" value="$420,500" icon={<DollarSign className="w-6 h-6" />} trend={{ value: 8, isPositive: true }} />
              <StatCard label="Active Requests" value="128" icon={<FileText className="w-6 h-6" />} trend={{ value: 12, isPositive: true }} />
              <StatCard label="Pending Vetting" value="14" icon={<ShieldCheck className="w-6 h-6" />} trend={{ value: 5, isPositive: false }} />
              <StatCard label="Live Calls" value="8" icon={<Zap className="w-6 h-6" />} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="p-8 border-white/20">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">Vetting Queue</h2>
                  <Button variant="ghost" size="sm" className="text-red-600 font-bold">View Queue</Button>
                </div>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-muted/30 rounded-2xl border border-white/10 hover:border-red-500/30 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center font-bold text-red-600 shadow-sm border border-white/20">
                          {i === 1 ? 'AS' : i === 2 ? 'BK' : 'ML'}
                        </div>
                        <div>
                          <p className="font-bold text-foreground">{i === 1 ? 'Alice Smith' : i === 2 ? 'Bob King' : 'Maria Lopez'}</p>
                          <p className="text-xs text-muted-foreground">Expert Applicant • {i === 1 ? 'Cloud Arch' : i === 2 ? 'FinTech' : 'AI Research'}</p>
                        </div>
                      </div>
                      <Button size="sm" className="bg-foreground text-background font-bold text-xs">Review</Button>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-8 border-white/20">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">Critical Compliance Alerts</h2>
                  <AlertCircle className="w-6 h-6 text-red-600 animate-pulse" />
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-red-50 dark:bg-red-950/20 rounded-2xl border border-red-100 dark:border-red-900/30">
                    <p className="text-sm font-bold text-red-600 mb-1">NDA Expiring Soon</p>
                    <p className="text-xs text-red-500/80">Project "Quantum Core" - Expert: Sarah Connor. NDA expires in 48 hours.</p>
                  </div>
                  <div className="p-4 bg-orange-50 dark:bg-orange-950/20 rounded-2xl border border-orange-100 dark:border-orange-900/30">
                    <p className="text-sm font-bold text-orange-600 mb-1">COI Check Required</p>
                    <p className="text-xs text-orange-500/80">New engagement between Goldman Sachs and former JP Morgan VP.</p>
                  </div>
                </div>
                <Button variant="outline" className="w-full mt-6 font-bold border-2 border-red-600/20 hover:bg-red-50 hover:text-red-600">Compliance Audit Hub</Button>
              </Card>
            </div>

            <Card className="p-8 border-white/20 bg-muted/30">
              <h2 className="text-2xl font-bold mb-6">Recent Platform Events</h2>
              <div className="space-y-4 text-sm">
                <div className="flex gap-4">
                  <div className="w-2 h-2 mt-1.5 bg-green-500 rounded-full"></div>
                  <div>
                    <p className="font-bold">Payout Processed</p>
                    <p className="text-muted-foreground text-xs">Expert Payout of $2,400 completed for Engagement #8421</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-2 h-2 mt-1.5 bg-blue-500 rounded-full"></div>
                  <div>
                    <p className="font-bold">New Client Organization</p>
                    <p className="text-muted-foreground text-xs">"Cyberdyne Systems" has successfully onboarded.</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
