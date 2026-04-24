import { EngagementStateMachine } from './state-machine';

describe('EngagementStateMachine', () => {
  test('should transition from DRAFT to SUBMITTED on SUBMIT event', () => {
    const nextState = EngagementStateMachine.transition('DRAFT', 'SUBMIT');
    expect(nextState).toBe('SUBMITTED');
  });

  test('should transition from SUBMITTED to MATCHING on START_MATCHING event', () => {
    const nextState = EngagementStateMachine.transition('SUBMITTED', 'START_MATCHING');
    expect(nextState).toBe('MATCHING');
  });

  test('should throw error for invalid transition', () => {
    expect(() => {
      EngagementStateMachine.transition('DRAFT', 'START_CALL');
    }).toThrow('Invalid transition from DRAFT with event START_CALL');
  });

  test('canTransition should return true for valid transition', () => {
    expect(EngagementStateMachine.canTransition('DRAFT', 'SUBMIT')).toBe(true);
  });

  test('canTransition should return false for invalid transition', () => {
    expect(EngagementStateMachine.canTransition('DRAFT', 'START_CALL')).toBe(false);
  });

  test('should allow cancellation from multiple states', () => {
    expect(EngagementStateMachine.transition('MATCHING', 'CANCEL')).toBe('CANCELLED');
    expect(EngagementStateMachine.transition('SCHEDULED', 'CANCEL')).toBe('CANCELLED');
  });
});
