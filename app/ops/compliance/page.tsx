'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Header } from '@/components/layout/header';
import { Sidebar } from '@/components/layout/sidebar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ShieldAlert, History, Lock, Eye, AlertTriangle, CheckCircle2, Search } from 'lucide-react';

export default function OpsComplianceHub() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const auditLogs = [
    { id: '1', action: 'NDA Signed', user: 'Expert: John Doe', entity: 'Engagement #1042', time: '10 mins ago', severity: 'low' },
    { id: '2', action: 'COI Alert Triggered', user: 'System', entity: 'Engagement #1045', time: '1 hour ago', severity: 'high' },
    { id: '3', action: 'Access Revoked', user: 'Admin: Sarah K.', entity: 'Client: TechCorp', time: '2 hours ago', severity: 'medium' },
    { id: '4', action: 'Recording Viewed', user: 'Client: Admin', entity: 'Engagement #1032', time: '4 hours ago', severity: 'low' },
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
                <h1 className="text-4xl font-bold flex items-center gap-3">
                  <Lock className="w-10 h-10 text-primary" />
                  Compliance Hub
                </h1>
                <p className="text-muted-foreground mt-1 font-medium">Monitoring platform integrity and sensitive data access.</p>
              </div>
              <Button className="btn-premium bg-foreground text-background font-bold gap-2">
                <ShieldAlert className="w-4 h-4" /> Export Audit Report
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Feed */}
              <div className="lg:col-span-2 space-y-8">
                <Card className="p-0 overflow-hidden border-white/20">
                  <div className="p-6 border-b border-muted bg-white flex items-center justify-between">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                      <History className="w-5 h-5 text-primary" />
                      Live Audit Log
                    </h3>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                      <input className="pl-9 pr-4 py-1.5 bg-muted/30 border-none rounded-full text-xs w-48 focus:ring-1 focus:ring-primary outline-none" placeholder="Search events..." />
                    </div>
                  </div>
                  <div className="divide-y divide-muted">
                    {auditLogs.map((log) => (
                      <div key={log.id} className="p-6 flex items-center justify-between hover:bg-muted/10 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className={`w-2 h-2 rounded-full ${
                            log.severity === 'high' ? 'bg-red-500 animate-pulse' : 
                            log.severity === 'medium' ? 'bg-orange-500' : 'bg-green-500'
                          }`}></div>
                          <div>
                            <p className="font-bold text-sm text-foreground">{log.action}</p>
                            <p className="text-xs text-muted-foreground">{log.user} • {log.entity}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-right">
                          <p className="text-[10px] font-bold text-muted-foreground uppercase">{log.time}</p>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-4 bg-muted/30 border-t border-muted text-center">
                    <Button variant="link" className="text-xs font-bold text-primary">Load Older Events</Button>
                  </div>
                </Card>
              </div>

              {/* Sidebar Alerts */}
              <div className="space-y-8">
                <Card className="p-8 border-white/20 bg-red-50 dark:bg-red-950/20">
                  <div className="flex items-center gap-2 mb-4">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                    <h3 className="font-bold text-red-600">Priority Alerts</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="p-4 bg-white rounded-xl border border-red-100 shadow-sm">
                      <p className="text-xs font-bold text-red-600 uppercase mb-1">Critical</p>
                      <p className="text-sm font-bold text-foreground">Multi-Login Detected</p>
                      <p className="text-[10px] text-muted-foreground mt-1">Expert ID #542 accessed from 3 unique IPs within 5 minutes.</p>
                      <Button className="w-full mt-3 h-8 text-[10px] font-bold bg-red-600 hover:bg-red-700 text-white">Investigate</Button>
                    </div>
                  </div>
                </Card>

                <Card className="p-8 border-white/20">
                  <h3 className="font-bold mb-4">Compliance Health</h3>
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-bold">
                        <span className="text-muted-foreground uppercase">NDA Coverage</span>
                        <span className="text-primary">94%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-1.5">
                        <div className="bg-primary h-1.5 rounded-full w-[94%] shadow-sm"></div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-bold">
                        <span className="text-muted-foreground uppercase">COI Validation</span>
                        <span className="text-green-600">100%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-1.5">
                        <div className="bg-green-600 h-1.5 rounded-full w-full shadow-sm"></div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-8 pt-6 border-t border-muted flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    <p className="text-xs font-semibold text-muted-foreground">All systems meet Tier-1 security standards.</p>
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
