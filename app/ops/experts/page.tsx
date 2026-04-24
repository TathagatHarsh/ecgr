'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Header } from '@/components/layout/header';
import { Sidebar } from '@/components/layout/sidebar';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Search, Filter, ShieldCheck, ShieldAlert, Check, X, FileText } from 'lucide-react';

export default function OpsVettingPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const pendingExperts = [
    { id: '1', name: 'Alice Smith', expertise: 'Cloud Architecture', experience: '12 years', LinkedIn: 'linkedin.com/in/alice', status: 'Pending' },
    { id: '2', name: 'Bob King', expertise: 'FinTech Compliance', experience: '8 years', LinkedIn: 'linkedin.com/in/bob', status: 'Under Review' },
    { id: '3', name: 'Maria Lopez', expertise: 'AI Ethics', experience: '5 years', LinkedIn: 'linkedin.com/in/maria', status: 'Pending' },
  ];

  return (
    <div className="flex h-screen bg-background">
      <Sidebar open={sidebarOpen} onOpenChange={setSidebarOpen} userRole="admin" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <main className="flex-1 overflow-auto bg-muted/30">
          <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fade-in">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold text-foreground">Vetting Queue</h1>
                <p className="text-muted-foreground mt-1">Review and approve new expert applications.</p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" className="gap-2 border-2"><Filter className="w-4 h-4" /> Filters</Button>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input className="pl-10 pr-4 py-2 bg-white border border-muted rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Search applicants..." />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {pendingExperts.map((expert) => (
                <Card key={expert.id} className="p-6 card-hover border-white/20 group">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center gap-4 flex-1">
                      <Avatar className="w-14 h-14 text-xl border-2 border-white shadow-sm">{expert.name.split(' ').map(n => n[0]).join('')}</Avatar>
                      <div>
                        <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">{expert.name}</h3>
                        <div className="flex items-center gap-3 text-sm mt-1">
                          <span className="text-muted-foreground font-medium">{expert.expertise}</span>
                          <span className="w-1 h-1 bg-muted-foreground rounded-full"></span>
                          <span className="text-muted-foreground font-medium">{expert.experience} exp</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="text-right hidden lg:block">
                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">Status</p>
                        <Badge variant="outline" className={expert.status === 'Pending' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' : 'bg-blue-50 text-blue-700 border-blue-200'}>
                          {expert.status}
                        </Badge>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary transition-colors">
                          <FileText className="w-5 h-5" />
                        </Button>
                        <Button variant="ghost" size="icon" className="text-red-500 hover:bg-red-50 transition-colors">
                          <ShieldAlert className="w-5 h-5" />
                        </Button>
                        <Button size="icon" className="bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-600/20">
                          <Check className="w-5 h-5" />
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-muted/50 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Verification Source</p>
                      <p className="text-sm font-semibold flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-green-500" /> LinkedIn Profile Validated</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Conflict of Interest</p>
                      <p className="text-sm font-semibold flex items-center gap-2"><Check className="w-4 h-4 text-green-500" /> No active conflicts found</p>
                    </div>
                    <div className="flex items-end justify-end">
                      <Button variant="link" className="text-primary font-bold text-sm">Full Application Details →</Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
