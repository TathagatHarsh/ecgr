'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Header } from '@/components/layout/header';
import { Sidebar } from '@/components/layout/sidebar';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Star, Save, Plus, X } from 'lucide-react';

export default function ExpertProfilePage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [expertise, setExpertise] = useState(['Cloud Architecture', 'React', 'Next.js', 'System Design']);
  const [newSkill, setNewSkill] = useState('');

  const addSkill = () => {
    if (newSkill && !expertise.includes(newSkill)) {
      setExpertise([...expertise, newSkill]);
      setNewSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    setExpertise(expertise.filter(s => s !== skill));
  };

  return (
    <div className="flex h-screen bg-background">
      <Sidebar open={sidebarOpen} onOpenChange={setSidebarOpen} userRole="expert" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <main className="flex-1 overflow-auto bg-muted/30">
          <div className="p-8 max-w-5xl mx-auto space-y-8 animate-fade-in">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold">Expert Profile</h1>
                <p className="text-muted-foreground mt-1">Manage your public identity and professional details.</p>
              </div>
              <Button className="btn-premium gap-2 bg-primary">
                <Save className="w-4 h-4" /> Save Changes
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Profile Card */}
              <Card className="p-8 flex flex-col items-center text-center space-y-4 border-white/20">
                <div className="relative group">
                  <Avatar className="w-32 h-32 text-4xl border-4 border-white shadow-xl">JS</Avatar>
                  <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                    <p className="text-white text-xs font-bold">Change Photo</p>
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold">John Smith</h3>
                  <div className="flex items-center justify-center gap-1 text-primary mt-1">
                    <Star className="w-4 h-4 fill-primary" />
                    <span className="font-bold">4.9</span>
                    <span className="text-muted-foreground text-sm font-medium">(128 reviews)</span>
                  </div>
                </div>
                <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 px-4 py-1">PLATINUM EXPERT</Badge>
                <div className="w-full pt-4 space-y-2 border-t border-muted">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Hourly Rate</span>
                    <span className="font-bold text-foreground">$250/hr</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Consultations</span>
                    <span className="font-bold text-foreground">342</span>
                  </div>
                </div>
              </Card>

              {/* Form Area */}
              <div className="md:col-span-2 space-y-8">
                <Card className="p-8 border-white/20">
                  <h3 className="text-xl font-bold mb-6">Professional Details</h3>
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Display Name</label>
                        <Input defaultValue="John Smith" className="bg-muted/30 h-12 border-white/10" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Hourly Rate ($)</label>
                        <Input type="number" defaultValue="250" className="bg-muted/30 h-12 border-white/10" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Professional Bio</label>
                      <Textarea 
                        defaultValue="Senior Solutions Architect with 15+ years of experience in distributed systems and cloud-native applications. Expert in React, Node.js, and high-scale PostgreSQL deployments."
                        className="bg-muted/30 min-h-[120px] border-white/10"
                      />
                    </div>
                  </div>
                </Card>

                <Card className="p-8 border-white/20">
                  <h3 className="text-xl font-bold mb-6">Expertise & Skills</h3>
                  <div className="space-y-6">
                    <div className="flex flex-wrap gap-2">
                      {expertise.map((skill) => (
                        <Badge key={skill} className="bg-muted text-foreground hover:bg-destructive hover:text-white px-3 py-1.5 transition-colors cursor-pointer flex gap-2 group" onClick={() => removeSkill(skill)}>
                          {skill} <X className="w-3 h-3 text-muted-foreground group-hover:text-white" />
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <Input 
                        placeholder="Add a skill (e.g. Docker, Python)..." 
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && addSkill()}
                        className="bg-muted/30 border-white/10"
                      />
                      <Button variant="outline" size="icon" onClick={addSkill} className="border-2">
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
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
