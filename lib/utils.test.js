import { describe, expect, it } from 'vitest';
import { formatDate, makeId } from './utils';
describe('utility functions', () => {
  it('formats an ISO date for display', () => { expect(formatDate('2026-12-26')).toMatch(/Dec 26, 2026/); });
  it('shows a fallback when date is missing', () => { expect(formatDate('')).toBe('No due date'); });
  it('creates a non-empty identifier', () => { expect(makeId()).toBeTruthy(); });
});
