'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { createRequest } from '@repo/mock';

export function RequestForm() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [expertise, setExpertise] = useState('');
  const [budget, setBudget] = useState('');
  const [deadline, setDeadline] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !expertise) {
      alert('Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      await createRequest({
        title,
        description,
        expertise,
        budget: budget ? parseInt(budget) : undefined,
        deadline: deadline ? new Date(deadline) : undefined,
      });
      setSuccess(true);
      setTitle('');
      setDescription('');
      setExpertise('');
      setBudget('');
      setDeadline('');
      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      console.error('Error creating request:', error);
      alert('Failed to create request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-6">
      <h2 className="text-2xl font-bold mb-6">Create New Request</h2>

      {success && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-800">Request created successfully!</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">Title *</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="What do you need help with?"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Description *</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-32"
            placeholder="Provide detailed information about your request..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Expertise Required *</label>
          <select
            value={expertise}
            onChange={(e) => setExpertise(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select expertise area</option>
            <option value="strategy">Strategy & Planning</option>
            <option value="marketing">Marketing & Growth</option>
            <option value="finance">Finance & Operations</option>
            <option value="technology">Technology & Engineering</option>
            <option value="product">Product Management</option>
            <option value="sales">Sales & Business Development</option>
            <option value="legal">Legal & Compliance</option>
            <option value="hr">HR & Organization</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Budget ($)</label>
            <input
              type="number"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Deadline</label>
            <input
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="flex gap-2">
          <Button 
            type="submit" 
            disabled={loading}
            className="flex-1"
          >
            {loading ? 'Creating...' : 'Create Request'}
          </Button>
          <Button 
            type="button" 
            variant="outline"
            onClick={() => {
              setTitle('');
              setDescription('');
              setExpertise('');
              setBudget('');
              setDeadline('');
            }}
          >
            Clear
          </Button>
        </div>
      </form>
    </Card>
  );
}
