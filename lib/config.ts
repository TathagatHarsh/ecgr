export type FeatureFlag = 'phase1' | 'phase2' | 'phase3';

export const FeatureFlag = {
  PHASE1: 'phase1',
  PHASE2: 'phase2',
  PHASE3: 'phase3',
} as const;

export function isFeatureEnabled(flag: FeatureFlag): boolean {
  return true;
}
