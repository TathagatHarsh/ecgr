import { EngagementState, EngagementEvent } from './types/engagement-state';

export class EngagementStateMachine {
  private static transitions: Record<EngagementState, Partial<Record<EngagementEvent, EngagementState>>> = {
    DRAFT: {
      SUBMIT: 'SUBMITTED',
      CANCEL: 'CANCELLED',
    },
    SUBMITTED: {
      START_MATCHING: 'MATCHING',
      CANCEL: 'CANCELLED',
    },
    MATCHING: {
      START_OUTREACH: 'OUTREACH',
      CANCEL: 'CANCELLED',
    },
    OUTREACH: {
      CONFIRM_SCHEDULE: 'SCHEDULED',
      CANCEL: 'CANCELLED',
    },
    SCHEDULED: {
      START_CALL: 'ACTIVE',
      CANCEL: 'CANCELLED',
    },
    ACTIVE: {
      COMPLETE_CALL: 'COMPLETED',
      CANCEL: 'CANCELLED',
    },
    COMPLETED: {},
    CANCELLED: {},
  };

  static transition(currentState: EngagementState, event: EngagementEvent): EngagementState {
    const nextState = this.transitions[currentState]?.[event];
    if (!nextState) {
      throw new Error(`Invalid transition from ${currentState} with event ${event}`);
    }
    return nextState;
  }

  static canTransition(currentState: EngagementState, event: EngagementEvent): boolean {
    return !!this.transitions[currentState]?.[event];
  }
}
