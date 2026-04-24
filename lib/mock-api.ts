export const getRequests = async () => [
  {
    id: '1',
    title: 'Strategy Consulting for Fintech',
    status: 'open',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Market Entry Analysis',
    status: 'in_progress',
    createdAt: new Date().toISOString(),
  }
];

export const deleteRequest = async (id: string) => {
  return { success: true };
};

export const mockApi = {
  searchExperts: async (filters: any, page: number, limit: number) => {
    return {
      data: {
        data: [
          {
            expert: {
              id: '1',
              name: 'Dr. Jane Smith',
              avatar: 'JS',
              tier: 'platinum',
              averageRating: 4.9,
              totalEngagements: 124,
              expertise: ['Artificial Intelligence', 'Machine Learning'],
              hourlyRate: 250,
              yearsOfExperience: 15,
              responseTime: 10,
            }
          }
        ]
      }
    };
  },
  getRequests,
  deleteRequest,
  getDashboardMetrics: async () => {
    return {
      data: {
        overview: {
          totalRequests: 12,
          activeEngagements: 5,
          totalExperts: 1450,
          totalRevenue: 45000,
        }
      }
    };
  },
};
