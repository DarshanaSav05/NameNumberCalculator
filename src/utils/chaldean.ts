const CHALDEAN_VALUES: Record<string, number> = {
  a: 1, b: 2, c: 3, d: 4, e: 5, f: 8,
  g: 3, h: 5, i: 1, j: 1, k: 2, l: 3,
  m: 4, n: 5, o: 7, p: 8, q: 1, r: 2,
  s: 3, t: 4, u: 6, v: 6, w: 6, x: 5,
  y: 1, z: 7
};

export function calculateChaldeanNumber(name: string): { compound: number; single: number } {
  const cleanName = name.toLowerCase().replace(/[^a-z]/g, "");
  
  let compound = 0;
  for (const char of cleanName) {
    if (CHALDEAN_VALUES[char]) {
      compound += CHALDEAN_VALUES[char];
    }
  }
  
  let single = compound;
  while (single > 9 && single !== 11 && single !== 22 && single !== 33) {
    single = String(single).split("").reduce((sum, digit) => sum + parseInt(digit, 10), 0);
  }
  
  return { compound, single };
}