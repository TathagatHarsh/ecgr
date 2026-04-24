export type EngagementState =
  | 'DRAFT'
  | 'SUBMITTED'
  | 'MATCHING'
  | 'OUTREACH'
  | 'SCHEDULED'
  | 'ACTIVE'
  | 'COMPLETED'
  | 'CANCELLED';

export type EngagementEvent =
  | 'SUBMIT'
  | 'START_MATCHING'
  | 'START_OUTREACH'
  | 'CONFIRM_SCHEDULE'
  | 'START_CALL'
  | 'COMPLETE_CALL'
  | 'CANCEL';

export interface EngagementStateContext {
  id: string;
  clientId: string;
  expertId?: string;
  status: EngagementState;
  updatedAt: Date;
}
