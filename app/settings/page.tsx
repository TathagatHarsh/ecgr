'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import PageLayout from '@/components/layout/page';
import { Mail, Bell, Lock, User, LogOut } from 'lucide-react';

export default function SettingsPage() {
  const [showNotifications, setShowNotifications] = useState(true);
  const [emailUpdates, setEmailUpdates] = useState(true);

  return (
    <PageLayout title="Settings">
      <div className="max-w-2xl">
        {/* Profile Settings */}
        <Card className="border-0 shadow-sm mb-6">
          <div className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-2xl">
                AC
              </div>
              <div>
                <h3 className="text-lg font-semibold">Account Holder</h3>
                <p className="text-sm text-gray-600">client@expertnetwork.io</p>
              </div>
            </div>
            <Button variant="outline" className="w-full">
              <User className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
          </div>
        </Card>

        {/* Notification Settings */}
        <Card className="border-0 shadow-sm mb-6">
          <div className="p-6">
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Notifications
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">Expert Responses</p>
                  <p className="text-sm text-gray-600">Get notified when experts respond to your requests</p>
                </div>
                <input
                  type="checkbox"
                  checked={showNotifications}
                  onChange={(e) => setShowNotifications(e.target.checked)}
                  className="w-5 h-5"
                />
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">Email Updates</p>
                  <p className="text-sm text-gray-600">Receive periodic email updates</p>
                </div>
                <input
                  type="checkbox"
                  checked={emailUpdates}
                  onChange={(e) => setEmailUpdates(e.target.checked)}
                  className="w-5 h-5"
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Security Settings */}
        <Card className="border-0 shadow-sm mb-6">
          <div className="p-6">
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <Lock className="w-5 h-5" />
              Security
            </h3>
            <Button variant="outline" className="w-full">
              <Lock className="w-4 h-4 mr-2" />
              Change Password
            </Button>
          </div>
        </Card>

        {/* Logout */}
        <Button variant="outline" className="w-full text-red-600 hover:text-red-700">
          <LogOut className="w-4 h-4 mr-2" />
          Log Out
        </Button>
      </div>
    </PageLayout>
  );
}
