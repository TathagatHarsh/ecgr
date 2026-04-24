'use client';

import { Header } from './header';
import { Sidebar } from './sidebar';

interface LayoutPageProps {
  sidebarOpen: boolean;
  onSidebarChange: (open: boolean) => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function LayoutPage({
  sidebarOpen,
  onSidebarChange,
  title,
  subtitle,
  children,
}: LayoutPageProps) {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar open={sidebarOpen} onOpenChange={onSidebarChange} userRole="client" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onMenuClick={() => onSidebarChange(!sidebarOpen)} />
        <main className="flex-1 overflow-auto">
          <div className="p-6 space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-foreground">{title}</h1>
              {subtitle && <p className="text-secondary mt-2">{subtitle}</p>}
            </div>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

export const PageLayout = LayoutPage;
export const PageHeader = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div>
    <h1 className="text-4xl font-bold text-foreground">{title}</h1>
    {subtitle && <p className="text-secondary mt-2">{subtitle}</p>}
  </div>
);

export default LayoutPage;
