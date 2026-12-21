import fs from 'fs';
import path from 'path';
import en from './locales/en';
import es from './locales/es';
import fr from './locales/fr';
import ja from './locales/ja';
import ru from './locales/ru';

// The locale types already make the five files share one shape; this catches keys the code uses that none of them
// define (i18next would show the raw key, or the English fallback), and placeholders left by `npm run i18n:sync`.
const LOCALES = { en, es, fr, ja, ru } as Record<string, object>;

const has = (tree: object, key: string) =>
  key.split('.').reduce<unknown>((node, part) => (node as Record<string, unknown> | undefined)?.[part], tree) !== undefined;

const sourceFiles = (dir: string): string[] =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === 'locales' ? [] : sourceFiles(full);
    return /\.(ts|tsx)$/.test(entry.name) && !/\.test\./.test(entry.name) ? [full] : [];
  });

describe('translations', () => {
  const src = path.join(__dirname, '..');
  const used = new Set(
    sourceFiles(src).flatMap((file) =>
      [...fs.readFileSync(file, 'utf8').matchAll(/\bt\(\s*['"]([a-zA-Z0-9_.]+)['"]/g)].map((match) => match[1]),
    ),
  );

  it('defines every key the app uses, in every language', () => {
    expect(used.size).toBeGreaterThan(100);
    for (const [lang, tree] of Object.entries(LOCALES)) {
      expect([lang, [...used].filter((key) => !has(tree, key))]).toEqual([lang, []]);
    }
  });

  it('has no untranslated sync placeholders', () => {
    for (const [lang, tree] of Object.entries(LOCALES)) {
      expect([lang, JSON.stringify(tree).includes('TODO:')]).toEqual([lang, false]);
    }
  });
});
