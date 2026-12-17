import { describe, expect, it } from 'vitest';
import { metadataServiceNames } from '#lib/seo.ts';

const changes = (...names: string[]) => names.map((serviceName) => ({ serviceName }));

describe('metadata service names', () => {
  it('lists no more than three distinct services and ranks them by changes', () => {
    const items = changes('Delta', 'Beta', 'Alpha', 'Beta', 'Gamma', 'Beta', 'Alpha', 'Gamma');
    expect(metadataServiceNames(items)).toBe('Beta, Alpha, Gamma and 1 more');
    expect(items[0].serviceName).toBe('Delta');
  });

  it('counts remaining services, including those with no recorded changes when supplied', () => {
    const names = ['One', 'Two', 'Three', 'Four', 'Five', 'One'];
    expect(metadataServiceNames(changes('Four', 'Four', 'Two'), names)).toBe(
      'Four, Two, One and 2 more'
    );
  });

  it('uses normal punctuation when all names fit', () => {
    expect(metadataServiceNames([])).toBe('');
    expect(metadataServiceNames(changes('Alpha', 'Alpha'))).toBe('Alpha');
    expect(metadataServiceNames(changes('Alpha', 'Beta'))).toBe('Alpha and Beta');
    expect(metadataServiceNames(changes('Alpha', 'Beta', 'Gamma'))).toBe('Alpha, Beta and Gamma');
  });
});
