"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import GardenSprite from "./GardenSprite";
import useGardenPools from "./useGardenPools";
import { mulberry32, pick } from "./gardenUtils";

const FADE =
  "linear-gradient(to right, transparent, black 6%, black 94%, transparent)";

export default function GrassDivider({ seed = 1, className = "" }) {
  const ref = useRef(null);
  const garden = useGardenPools();
  const [width, setWidth] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ro = new ResizeObserver(([entry]) => {
      setWidth(Math.ceil(entry.contentRect.width / 64) * 64);
    });
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: "120px",
    });

    ro.observe(el);
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const items = useMemo(() => {
    if (!garden || !width) return [];
    const rand = mulberry32(seed * 977 + 13);
    const out = [];
    for (let x = 8, i = 0; x < width; x += 26, i++) {
      const s = pick(garden.pools.front, rand);
      const jitter = (rand() - 0.5) * 14;
      const delay = -rand() * 1.44;
      if (rand() < 0.2) continue;
      out.push({ id: i, s, x: x + jitter, delay });
    }
    return out;
  }, [garden, width, seed]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none relative h-8 w-full overflow-hidden ${
        visible ? "" : "garden-paused"
      } ${className}`}
      style={{ WebkitMaskImage: FADE, maskImage: FADE }}
    >
      {items.map((item) => (
        <div
          key={item.id}
          className="absolute"
          style={{ left: item.x - item.s.w, bottom: 2 }}
        >
          <GardenSprite sprite={item.s} scale={2} delay={item.delay} />
        </div>
      ))}
      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#5fa043]/70 dark:bg-[#3f7a2e]" />
    </div>
  );
}
