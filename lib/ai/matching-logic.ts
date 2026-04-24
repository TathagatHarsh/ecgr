import { VectorService } from './vector-service';
import { Expert } from '../types';

interface MatchResult {
  expert: Expert;
  score: number;
  factors: {
    semantic: number;
    rating: number;
    experience: number;
  };
}

export class MatchingEngine {
  static async findBestMatches(
    requestDescription: string,
    experts: Expert[],
    limit: number = 5
  ): Promise<MatchResult[]> {
    const requestEmbedding = await VectorService.getEmbedding(requestDescription);

    const matches = await Promise.all(
      experts.map(async (expert) => {
        // In a real production scenario, expert embeddings would be pre-calculated and stored in pgvector
        const expertEmbedding = await VectorService.getEmbedding(expert.expertise.join(' '));
        
        const semanticScore = VectorService.cosineSimilarity(requestEmbedding, expertEmbedding);
        const ratingScore = expert.averageRating / 5;
        const experienceScore = Math.min(expert.yearsOfExperience / 20, 1);

        // Weighted scoring algorithm
        const totalScore = (semanticScore * 0.6) + (ratingScore * 0.25) + (experienceScore * 0.15);

        return {
          expert,
          score: totalScore,
          factors: {
            semantic: semanticScore,
            rating: ratingScore,
            experience: experienceScore,
          },
        };
      })
    );

    return matches
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);
  }
}
