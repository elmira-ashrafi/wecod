/**
 * Dropbox brand opening yeet offsets.
 * Uses max(viewport) so tiles fully clear the screen on portrait mobile.
 * @see brand.dropbox.com — transform at scroll 0
 */
export const getInitialOffsets = (index: number, extent: number) => {
  const m = extent;
  const eighth = m / 8;
  const threeQuarter = m * 0.75;
  const oneAndHalf = m * 1.5;

  const offsets = [
    { x: -m, y: -oneAndHalf },
    { x: m, y: -oneAndHalf },
    { x: -eighth, y: -threeQuarter },
    { x: threeQuarter, y: -eighth },
    { x: -threeQuarter, y: eighth },
    { x: eighth, y: threeQuarter },
    { x: -m, y: oneAndHalf },
    { x: m, y: oneAndHalf },
  ];

  return offsets[index % 8];
};

/** Match Dropbox: max(vw, vh) - 90px */
export function getYeetExtent(width = window.innerWidth, height = window.innerHeight) {
  return Math.max(width, height) - 90;
}
