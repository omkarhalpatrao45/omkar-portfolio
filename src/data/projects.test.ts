import { describe, expect, it } from 'vitest';
import { projects } from './projects';

describe('published project data', () => {
  it('contains the verified repositories exactly once', () => {
    const repositories = projects.map(({ githubUrl }) => githubUrl);

    expect(repositories).toEqual([
      'https://github.com/omkarhalpatrao45/Sales-Data-Analysis',
      'https://github.com/omkarhalpatrao45/supply-erp',
      'https://github.com/omkarhalpatrao45/THOMAS-COOK',
      'https://github.com/omkarhalpatrao45/YatraAI',
      'https://github.com/omkarhalpatrao45/SmartHire',
      'https://github.com/omkarhalpatrao45/civiclssuereportingsystem',
      'https://github.com/omkarhalpatrao45/Multiple-Disease-Prediction',
    ]);
    expect(new Set(repositories).size).toBe(projects.length);
    expect(projects).toHaveLength(7);
  });

  it('keeps featured and additional projects distinct and retains STAR case studies', () => {
    expect(projects.filter(({ featured }) => featured)).toHaveLength(5);
    expect(projects.filter(({ featured }) => !featured).map(({ id }) => id)).toEqual([
      'civic-issue-reporting-system',
      'multiple-disease-prediction',
    ]);

    for (const project of projects) {
      expect(project.star.situation.trim()).not.toBe('');
      expect(project.star.task.trim()).not.toBe('');
      expect(project.star.action.length).toBeGreaterThan(0);
      expect(project.star.result.length).toBeGreaterThan(0);
    }
  });

  it('preserves the requested project exclusions and hides the removed demo', () => {
    const titles = projects.map(({ title }) => title).join(' ');
    expect(titles).not.toMatch(/Doctor Appointment System|Fitness Exercise Tracker|Online Skating School|Hostel Management System/);
    expect(projects.find(({ id }) => id === 'fundsweb-erp')?.liveDemoUrl).toBeUndefined();
  });
});
