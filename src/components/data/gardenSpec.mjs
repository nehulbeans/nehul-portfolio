// Shared by the copy script and the React components. No imports here.

export const SEASONS = ["spring", "summer", "autumn", "winter"];

// Index 0 = January. Edit this to match your own idea of the seasons.
export const MONTH_SEASONS = [
  "winter", "winter", "spring", "spring", "spring", "summer",
  "summer", "summer", "autumn", "autumn", "autumn", "winter",
];

export function getSeason(date = new Date()) {
  return MONTH_SEASONS[date.getMonth()];
}

export const FLOWER_COLORS = ["red", "pink", "yellow", "orange", "white", "blue", "purple"];

const FLOWER_TYPES = [
  "flower_tulip",
  "flower_daisy",
  "flower_rose",
  "flower_lavender",
  "flower_poppy",
  "flower_bluebell",
  "flower_dandelion",
];

const pad = (n) => String(n).padStart(2, "0");

export function makeSprite(category, type, design, variant, { small = false, w, h }) {
  const name = `${type}_${pad(design)}${small ? "_small" : ""}_${variant}_sway.png`;
  return {
    name,
    url: `/garden/${name}`,
    packPath: `animated/${category}/${type}/${name}`,
    w: small ? w / 2 : w,
    h: small ? h / 2 : h,
  };
}

const DESIGNS = [1, 2];

export function buildPools(season = "summer") {
  const flowers = (small) =>
    FLOWER_TYPES.flatMap((t) =>
      DESIGNS.flatMap((d) =>
        FLOWER_COLORS.map((c) => makeSprite("flowers", t, d, c, { small, w: 32, h: 32 }))
      )
    );

  const sunflowers = [1, 2, 3].flatMap((d) =>
    FLOWER_COLORS.map((c) => makeSprite("flowers", "flower_sunflower", d, c, { w: 32, h: 48 }))
  );

  const bushes = [1, 2].flatMap((d) =>
    FLOWER_COLORS.map((c) => makeSprite("bushes", "bush_flowering", d, c, { w: 32, h: 32 }))
  );

  const ferns = [1, 2, 3, 4].map((d) =>
    makeSprite("plants", "plant_fern", d, season, { w: 32, h: 32 })
  );
  const tufts = (small) =>
    [1, 2, 3].map((d) => makeSprite("grass", "grass_tuft", d, season, { small, w: 32, h: 32 }));
  const tall = (small) =>
    [1, 2].map((d) => makeSprite("grass", "grass_tall", d, season, { small, w: 32, h: 32 }));

  return {
    back: [
      { weight: 0.6, items: flowers(false) },
      { weight: 0.14, items: sunflowers },
      { weight: 0.1, items: bushes },
      { weight: 0.08, items: ferns },
      { weight: 0.08, items: tall(false) },
    ],
    front: [
      { weight: 0.5, items: flowers(true) },
      { weight: 0.38, items: tufts(true) },
      { weight: 0.12, items: tall(true) },
    ],
    plant: [
      { weight: 0.8, items: flowers(false) },
      { weight: 0.2, items: sunflowers },
    ],
  };
}

// Every sprite across all four seasons (used by the copy script)
export const ALL_SPRITES = [
  ...new Map(
    SEASONS.flatMap((s) => Object.values(buildPools(s)))
      .flatMap((groups) => groups)
      .flatMap((g) => g.items)
      .map((sprite) => [sprite.name, sprite])
  ).values(),
];
