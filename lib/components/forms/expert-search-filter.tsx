'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export interface SearchFilters {
  expertise: string;
  minRating: number;
  availability: string;
  priceRange: {
    min: number;
    max: number;
  };
}

interface ExpertSearchFilterProps {
  onFilter: (filters: SearchFilters) => void;
}

export function ExpertSearchFilter({ onFilter }: ExpertSearchFilterProps) {
  const [expertise, setExpertise] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [availability, setAvailability] = useState('');
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(10000);

  const handleApplyFilters = () => {
    onFilter({
      expertise,
      minRating,
      availability,
      priceRange: { min: minPrice, max: maxPrice },
    });
  };

  const handleReset = () => {
    setExpertise('');
    setMinRating(0);
    setAvailability('');
    setMinPrice(0);
    setMaxPrice(10000);
    onFilter({
      expertise: '',
      minRating: 0,
      availability: '',
      priceRange: { min: 0, max: 10000 },
    });
  };

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Filter Experts</h3>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Expertise Area</label>
          <select
            value={expertise}
            onChange={(e) => setExpertise(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Expertise</option>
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

        <div>
          <label className="block text-sm font-medium mb-2">
            Minimum Rating: {minRating}
          </label>
          <input
            type="range"
            min="0"
            max="5"
            step="0.5"
            value={minRating}
            onChange={(e) => setMinRating(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Availability</label>
          <select
            value={availability}
            onChange={(e) => setAvailability(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Any Availability</option>
            <option value="immediate">Immediate (0-7 days)</option>
            <option value="soon">Soon (1-2 weeks)</option>
            <option value="flexible">Flexible</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            Price Range: ${minPrice} - ${maxPrice}/hour
          </label>
          <div className="space-y-2">
            <input
              type="range"
              min="0"
              max="1000"
              value={minPrice}
              onChange={(e) => setMinPrice(Math.min(parseInt(e.target.value), maxPrice))}
              className="w-full"
            />
            <input
              type="range"
              min="0"
              max="10000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Math.max(parseInt(e.target.value), minPrice))}
              className="w-full"
            />
          </div>
        </div>

        <div className="flex gap-2 pt-4">
          <Button onClick={handleApplyFilters} className="flex-1">
            Apply Filters
          </Button>
          <Button onClick={handleReset} variant="outline" className="flex-1">
            Reset
          </Button>
        </div>
      </div>
    </Card>
  );
}
