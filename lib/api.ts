// Placeholder for the main API client
export const api = {
  get: async (url: string) => ({ data: [] }),
  post: async (url: string, body: any) => ({ data: {} }),
  put: async (url: string, body: any) => ({ data: {} }),
  delete: async (url: string) => ({ data: {} }),
  getClientEngagements: async (clientId: string) => {
    return [
      {
        id: 'eng-1',
        title: 'Project Alpha Consultation',
        expert_name: 'Dr. Jane Smith',
        status: 'in_progress',
        description: 'Ongoing strategic advisory for AI implementation.',
        rate: 250,
        duration: 10,
      },
      {
        id: 'eng-2',
        title: 'Blockchain Architecture Review',
        expert_name: 'Michael Chen',
        status: 'completed',
        description: 'Complete audit of the smart contract infrastructure.',
        rate: 180,
        duration: 5,
      }
    ];
  },
};
