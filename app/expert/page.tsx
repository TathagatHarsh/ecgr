'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Header } from '@/components/layout/header';
import { Sidebar } from '@/components/layout/sidebar';
import { StatCard } from '@/components/cards/stat-card';
import { FileText, Users, Zap, DollarSign, MessageSquare } from 'lucide-react';

export default function ExpertDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-background selection:bg-primary/20">
      <Sidebar open={sidebarOpen} onOpenChange={setSidebarOpen} userRole="expert" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <main className="flex-1 overflow-auto bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-500/5 via-background to-background">
          <div className="p-8 space-y-8 animate-fade-in max-w-7xl mx-auto w-full">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h1 className="text-5xl font-extrabold text-foreground tracking-tight">
                  Expert <span className="text-indigo-600">Portal</span>
                </h1>
                <p className="text-muted-foreground mt-2 text-lg font-medium">Manage your consultations and track your earnings.</p>
              </div>
              <div className="flex gap-3">
                <Button className="btn-premium bg-indigo-600 text-white shadow-lg shadow-indigo-600/25 h-12 px-6 font-bold">Update Availability</Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard label="Total Earnings" value="$12,450" icon={<DollarSign className="w-6 h-6" />} trend={{ value: 15, isPositive: true }} />
              <StatCard label="Active Projects" value="4" icon={<Zap className="w-6 h-6" />} trend={{ value: 2, isPositive: true }} />
              <StatCard label="Response Rate" value="98%" icon={<MessageSquare className="w-6 h-6" />} />
              <StatCard label="Average Rating" value="4.9" icon={<Users className="w-6 h-6" />} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                <Card className="p-8 border-white/20">
                  <h2 className="text-2xl font-bold mb-6">Upcoming Consultations</h2>
                  <div className="space-y-4">
                    {[1, 2].map((i) => (
                      <div key={i} className="flex items-center justify-between p-4 bg-muted/30 rounded-2xl border border-white/10 hover:border-primary/30 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center font-bold text-primary shadow-sm border border-white/20">
                            JD
                          </div>
                          <div>
                            <p className="font-bold text-foreground">Technical Strategy Session</p>
                            <p className="text-xs text-muted-foreground">Client: Global Tech Corp • 45 mins</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-sm">Today, 2:00 PM</p>
                          <Button variant="link" className="text-xs h-auto p-0 text-primary font-bold">Join Call</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className="p-8 border-white/20">
                  <h2 className="text-2xl font-bold mb-6">Open Requests</h2>
                  <div className="flex flex-col items-center justify-center py-8 text-center bg-muted/10 rounded-2xl border border-dashed border-white/20">
                    <p className="text-muted-foreground font-medium mb-4">New matching requests from clients will appear here.</p>
                    <Link href="/expert/requests">
                      <Button variant="outline" className="btn-premium font-bold border-2">Explore All Requests</Button>
                    </Link>
                  </div>
                </Card>
              </div>

              <div className="space-y-8">
                <Card className="p-8 border-white/20 bg-indigo-600 text-white shadow-xl shadow-indigo-600/20">
                  <h3 className="text-xl font-bold mb-2">Profile Strength</h3>
                  <p className="text-indigo-100 text-sm mb-4">Complete your profile to increase your visibility by 40%.</p>
                  <div className="w-full bg-white/20 rounded-full h-2 mb-6">
                    <div className="bg-white h-2 rounded-full w-[75%] shadow-[0_0_8px_rgba(255,255,255,0.8)]"></div>
                  </div>
                  <Button variant="secondary" className="w-full font-bold text-indigo-600 hover:bg-white transition-colors">Edit Profile</Button>
                </Card>

                <Card className="p-8 border-white/20">
                  <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full justify-start gap-3 h-12 px-4 font-bold border-2"><MessageSquare className="w-4 h-4 text-indigo-600" /> View Messages</Button>
                    <Button variant="outline" className="w-full justify-start gap-3 h-12 px-4 font-bold border-2"><DollarSign className="w-4 h-4 text-green-600" /> Payout Settings</Button>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
