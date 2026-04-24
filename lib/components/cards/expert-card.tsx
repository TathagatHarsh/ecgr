'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Expert } from '@repo/types';

interface ExpertCardProps {
  expert: Expert;
  onEngage?: (id: string) => void;
}

export function ExpertCard({ expert, onEngage }: ExpertCardProps) {
  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className={i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}>
            ★
          </span>
        ))}
        <span className="text-sm text-gray-600">({expert.reviewCount})</span>
      </div>
    );
  };

  return (
    <Card className="p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
            {expert.name.charAt(0)}
          </div>
          <div>
            <h3 className="text-lg font-semibold">{expert.name}</h3>
            <p className="text-sm text-gray-600">{expert.title}</p>
          </div>
        </div>
        <Badge variant="outline">{expert.expertise}</Badge>
      </div>

      <div className="mb-4">
        {renderStars(expert.rating)}
      </div>

      {expert.bio && (
        <p className="text-sm text-gray-700 mb-4 line-clamp-2">{expert.bio}</p>
      )}

      <div className="grid grid-cols-2 gap-4 text-sm mb-4">
        <div className="bg-gray-50 p-3 rounded">
          <p className="text-gray-600">Rate</p>
          <p className="font-semibold">${expert.hourlyRate}/hour</p>
        </div>
        <div className="bg-gray-50 p-3 rounded">
          <p className="text-gray-600">Experience</p>
          <p className="font-semibold">{expert.yearsOfExperience} years</p>
        </div>
      </div>

      {expert.skills && expert.skills.length > 0 && (
        <div className="mb-4">
          <p className="text-xs font-semibold text-gray-600 mb-2">Skills</p>
          <div className="flex flex-wrap gap-1">
            {expert.skills.slice(0, 3).map((skill, idx) => (
              <Badge key={idx} variant="secondary" className="text-xs">
                {skill}
              </Badge>
            ))}
            {expert.skills.length > 3 && (
              <Badge variant="secondary" className="text-xs">
                +{expert.skills.length - 3}
              </Badge>
            )}
          </div>
        </div>
      )}

      <Button
        onClick={() => onEngage?.(expert.id)}
        className="w-full"
      >
        Engage Expert
      </Button>
    </Card>
  );
}
