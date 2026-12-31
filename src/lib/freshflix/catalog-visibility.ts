/** All providers participate in browsing and saved lists. Availability is handled per stream. */
export function isVisibleMovieCard(_card: { id: number; kind: string }): boolean {
  return true;
}

export function visibleMovieSources<T>(archived: readonly T[], imported: readonly T[]): T[] {
  return [...archived, ...imported];
}
