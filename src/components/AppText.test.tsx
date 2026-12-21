import fs from 'fs';
import path from 'path';
import React from 'react';
import { StyleSheet } from 'react-native';
import { render, screen } from '@testing-library/react-native';
import { Fonts } from '@constants/theme';
import { Text, TextInput } from './AppText';

const fontOf = (node: { props: Record<string, unknown> }) => StyleSheet.flatten(node.props.style as object)?.fontFamily;

describe('AppText', () => {
  it('sets IBM Plex Sans on text and inputs, and lets a caller choose another family', async () => {
    await render(<>
      <Text>Body</Text>
      <Text style={{ fontFamily: Fonts.mono }}>42</Text>
      <TextInput placeholder="Name" />
    </>);
    expect(fontOf(screen.getByText('Body'))).toBe(Fonts.sans);
    expect(fontOf(screen.getByText('42'))).toBe(Fonts.mono);
    expect(fontOf(screen.getByPlaceholderText('Name'))).toBe(Fonts.sans);
  });

  it('is the only place that imports Text or TextInput from react-native', () => {
    const src = path.join(__dirname, '..');
    const files = (dir: string): string[] =>
      fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const full = path.join(dir, entry.name);
        return entry.isDirectory() ? files(full) : /\.tsx?$/.test(entry.name) && !/\.test\./.test(entry.name) ? [full] : [];
      });
    const offenders = files(src)
      .filter((file) => !file.endsWith('AppText.tsx'))
      .filter((file) => {
        const imports = fs.readFileSync(file, 'utf8').match(/import\s*\{([^}]*)\}\s*from\s*'react-native'/g) ?? [];
        return imports.some((line) => /\b(Text|TextInput)\b(?!\w)/.test(line.replace(/\bTextInputProps\b|\bTextProps\b/g, '')));
      })
      .map((file) => path.relative(src, file));
    expect(offenders).toEqual([]);
  });
});
