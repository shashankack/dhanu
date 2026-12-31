/** Repeatable "random" number from 0 to 1, so server and browser agree. */
export function scatter(index: number, seed: number) {
  const n = Math.sin(index * 12.9898 + seed * 78.233) * 43758.5453;
  return Math.round((n - Math.floor(n)) * 1000) / 1000;
}
