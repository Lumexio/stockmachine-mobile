type LockedPackage = { version: string; dev?: boolean };

const packages: Record<string, LockedPackage> = require('./package-lock.json').packages;

function expectAtLeast(path: string, version: string, minimum: string) {
  expect({ path, version }).toEqual({ path, version: expect.stringMatching(/^\d+\.\d+\.\d+$/) });
  const actual = version.split('.').map(Number);
  const expected = minimum.split('.').map(Number);
  const firstDifference = actual.findIndex((part, index) => part !== expected[index]);

  expect({ path, version, meetsMinimum: firstDifference === -1 || actual[firstDifference] > expected[firstDifference] })
    .toEqual({ path, version, meetsMinimum: true });
}

function productionCopies(name: string) {
  return Object.entries(packages).filter(([path, entry]) =>
    !entry.dev && (path === `node_modules/${name}` || path.endsWith(`/node_modules/${name}`)),
  );
}

describe('production dependency resolutions', () => {
  // Keep the versions introduced by the dependency refresh as regression floors.
  // Newer releases and changes to npm's package hoisting can still satisfy them.
  it.each([
    ['expo', '57.0.34'],
    ['@expo/config', '57.0.12'],
    ['@expo/config-plugins', '57.0.13'],
    ['@expo/fingerprint', '0.20.17'],
    ['@react-navigation/core', '7.25.3'],
    ['postcss', '8.5.35'],
    ['qs', '6.17.2'],
  ])('keeps every production copy of %s at %s or newer', (name, minimum) => {
    const copies = productionCopies(name);

    expect(copies.length).toBeGreaterThan(0);
    for (const [path, { version }] of copies) {
      expectAtLeast(path, version, minimum);
    }
  });

  it('resolves the refreshed file system dependency from Expo', () => {
    const nested = 'node_modules/expo/node_modules/expo-file-system';
    const path = packages[nested] ? nested : 'node_modules/expo-file-system';

    expect(packages[path]).toBeDefined();
    expectAtLeast(path, packages[path].version, '57.0.7');
  });

  it('keeps nested production WebSocket copies updated on each release line', () => {
    const copies = productionCopies('ws');
    const minimumByMajor: Record<string, string | undefined> = {
      '6': '6.2.9',
      '7': '7.5.16',
      '8': '8.23.4',
    };

    expect(copies.length).toBeGreaterThan(0);
    for (const [path, { version }] of copies) {
      const [major] = version.split('.');
      const minimum = minimumByMajor[major] ?? '9.0.0';
      expectAtLeast(path, version, minimum);
    }
  });
});
