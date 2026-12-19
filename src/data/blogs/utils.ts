/**
 * Calculates estimated reading time from an array of plain-text strings.
 */
export function calculateReadTime(textBlocks: string[], wordsPerMinute = 200): string {
  const totalWords = textBlocks
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(totalWords / wordsPerMinute));
  return `${minutes} min read`;
}
