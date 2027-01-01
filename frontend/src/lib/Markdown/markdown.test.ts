import { expect, test } from 'vite-plus/test';

import { getMarkdownData } from './markdown';

test('About page headings have ids that match the in-page links', async () => {
  const { contentHtml } = await getMarkdownData('README_ja');

  const headingIds = new Set(
    Array.from(contentHtml.matchAll(/<h[1-6][^>]*\sid="([^"]+)"/g), (match) => match[1]),
  );
  const inPageLinks = Array.from(
    contentHtml.matchAll(/<a[^>]*\shref="#([^"]+)"/g),
    (match) => match[1],
  );

  expect(headingIds.size).toBeGreaterThan(0);
  expect(inPageLinks.length).toBeGreaterThan(0);
  for (const link of inPageLinks) {
    expect(headingIds).toContain(decodeURIComponent(link));
  }
});
