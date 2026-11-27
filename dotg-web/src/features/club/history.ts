export type ClubHistoryEntry = {
  id: string;
  year: number;
  month?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
  title: string;
  description?: string;
};

export function groupHistoryByYear(entries: readonly ClubHistoryEntry[]) {
  const groups = new Map<number, ClubHistoryEntry[]>();
  const sorted = [...entries].sort(
    (a, b) => b.year - a.year || (b.month ?? 0) - (a.month ?? 0),
  );

  for (const entry of sorted) {
    const group = groups.get(entry.year);
    if (group) {
      group.push(entry);
    } else {
      groups.set(entry.year, [entry]);
    }
  }

  return Array.from(groups, ([year, events]) => ({ year, events }));
}
