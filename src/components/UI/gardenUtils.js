export function mulberry32(seed) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function pick(pool, rand) {
  const total = pool.reduce((sum, g) => sum + g.weight, 0);
  let r = rand() * total;
  for (const group of pool) {
    r -= group.weight;
    if (r <= 0) return group.items[Math.floor(rand() * group.items.length)];
  }
  return pool[0].items[0];
}
