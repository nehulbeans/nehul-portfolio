"use client";

import { useEffect, useState } from "react";
import { SEASONS, buildPools, getSeason } from "../data/gardenSpec.mjs";

export default function useGardenPools() {
  const [garden, setGarden] = useState(null);

  useEffect(() => {
    const override = new URLSearchParams(window.location.search).get("season");
    const season = SEASONS.includes(override) ? override : getSeason();
    setGarden({ season, pools: buildPools(season) });
  }, []);

  return garden; // { season, pools } or null before mount
}
