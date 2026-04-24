import { MatchingEngine } from './matching-logic';
import { Expert } from '../types';

describe('MatchingEngine', () => {
  const mockExperts: Expert[] = [
    {
      id: '1',
      name: 'Cloud Guru',
      expertise: ['Cloud Architecture', 'AWS'],
      averageRating: 5,
      yearsOfExperience: 15,
      hourlyRate: 300,
      responseTime: 10,
      totalEngagements: 100,
      avatar: 'CG',
      tier: 'platinum',
    },
    {
      id: '2',
      name: 'React Expert',
      expertise: ['React', 'Next.js'],
      averageRating: 4.5,
      yearsOfExperience: 5,
      hourlyRate: 150,
      responseTime: 20,
      totalEngagements: 50,
      avatar: 'RE',
      tier: 'gold',
    },
  ];

  test('should return higher score for matching expertise', async () => {
    const results = await MatchingEngine.findBestMatches('Need help with AWS Cloud Architecture', mockExperts);
    
    expect(results[0].expert.id).toBe('1');
    expect(results[0].score).toBeGreaterThan(results[1].score);
  });

  test('should respect the limit parameter', async () => {
    const results = await MatchingEngine.findBestMatches('test', mockExperts, 1);
    expect(results).toHaveLength(1);
  });

  test('should include factor breakdown in results', async () => {
    const results = await MatchingEngine.findBestMatches('React', mockExperts);
    expect(results[0].factors).toBeDefined();
    expect(results[0].factors.semantic).toBeGreaterThan(0);
  });
});
