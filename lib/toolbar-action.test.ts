import { describe, expect, test } from 'vitest';
import { resolveToolbarAction } from './toolbar-action';

describe('resolveToolbarAction', () => {
  test('utilise action quand le navigateur l’expose (Chrome / Firefox MV3)', () => {
    const action = { id: 'action' };
    const browserAction = { id: 'browserAction' };
    expect(resolveToolbarAction({ action, browserAction })).toBe(action);
  });

  test('utilise browserAction sur Firefox MV2, où action est absent', () => {
    const browserAction = { id: 'browserAction' };
    expect(resolveToolbarAction({ browserAction })).toBe(browserAction);
  });
});
