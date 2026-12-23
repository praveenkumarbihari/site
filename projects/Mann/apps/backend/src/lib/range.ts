export interface ByteRange {
  start: number;
  end: number;
}

export function parseRangeHeader(
  rangeHeader: string | undefined,
  totalSize: number,
): ByteRange | null {
  if (!rangeHeader || !rangeHeader.startsWith('bytes=')) return null;

  const parts = rangeHeader.replace(/bytes=/, '').split('-');
  const start = parseInt(parts[0], 10);
  const end = parts[1] ? parseInt(parts[1], 10) : totalSize - 1;

  if (Number.isNaN(start) || start >= totalSize) return null;

  return {
    start,
    end: Math.min(end, totalSize - 1),
  };
}
