export interface Request {
  id: string;
  title: string;
  status: 'open' | 'in_progress' | 'completed' | 'closed';
  createdAt: string;
}

export interface Expert {
  id: string;
  name: string;
  avatar: string;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  averageRating: number;
  totalEngagements: number;
  expertise: string[];
  hourlyRate: number;
  yearsOfExperience: number;
  responseTime: number;
}

export interface Engagement {
  id: string;
  requestId: string;
  expertId: string;
  title: string;
  expert_name: string;
  description: string;
  rate: number;
  duration: number;
  status: 'active' | 'in_progress' | 'completed' | 'paused' | 'cancelled' | 'pending';
  startDate: string;
  endDate: string;
}
