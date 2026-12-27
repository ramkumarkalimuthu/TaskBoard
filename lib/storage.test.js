import { beforeEach, describe, expect, it } from 'vitest';
import { readData, STORAGE_KEY } from './storage';

describe('readData', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('filters null and unidentified records from saved data', () => {
    const project = { id: 'p2', name: 'Project' };
    const task = { id: 't2', title: 'Task' };
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      projects: [null, { name: 'No ID' }, project],
      tasks: [null, { title: 'No ID' }, task]
    }));

    expect(readData()).toEqual({ projects: [project], tasks: [task] });
  });
});
