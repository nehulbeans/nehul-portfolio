"use client";

import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Heart, Sprout } from "lucide-react";
import useGardenPools from "./useGardenPools";
import { mulberry32, pick } from "./gardenUtils";

function buildLayer(width, { seed, step, scale, pool, bottom, layer }) {
  const rand = mulberry32(seed);
  const items = [];
  for (let x = -12, i = 0; x < width + 12; x += step, i++) {
    const s = pick(pool, rand);
    const jitter = (rand() - 0.5) * step * 0.9;
    const b = bottom[0] + Math.round(rand() * (bottom[1] - bottom[0]));
    const delay = -rand() * 1.44;
    if (rand() < 0.08) continue; // small gaps so it doesn't look like a wall
    items.push({
      id: `${layer}-${i}`,
      s,
      scale,
      x: x + jitter,
      bottom: b,
      delay,
      z: (layer === "back" ? 10 : 40) + (100 - b),
    });
  }
  return items;
}

const Plant = memo(function Plant({ item, grow }) {
  const { s, scale } = item;
  const w = s.w * scale;
  const h = s.h * scale;
  const strip = w * 12;

  return (
    <div
      className="garden-item absolute"
      style={{ left: item.x - w / 2, bottom: item.bottom, width: w, height: h, zIndex: item.z }}
    >
      <div className={grow ? "garden-grow" : undefined}>
        <div
          className="garden-sprite"
          aria-hidden="true"
          style={{
            width: w,
            height: h,
            backgroundImage: `url(${s.url})`,
            backgroundSize: `${strip}px ${h}px`,
            "--strip-end": `-${strip}px`,
            animationDelay: `${item.delay}s`,
          }}
        />
      </div>
    </div>
  );
});

export default function Footer() {
  const fieldRef = useRef(null);
  const [width, setWidth] = useState(0);
  const [visible, setVisible] = useState(true);
  const [planted, setPlanted] = useState([]);

  const garden = useGardenPools();
  const pools = garden?.pools ?? null;

  useEffect(() => {
    const el = fieldRef.current;
    if (!el) return;

    const ro = new ResizeObserver(([entry]) => {
      setWidth(Math.ceil(entry.contentRect.width / 64) * 64);
    });
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));

    ro.observe(el);
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const back = useMemo(
    () =>
      width && pools
        ? buildLayer(width, { seed: 20261203, step: 30, scale: 2, pool: pools.back, bottom: [46, 66], layer: "back" })
        : [],
    [width, pools]
  );

  const front = useMemo(
    () =>
      width && pools
        ? buildLayer(width, { seed: 7771, step: 26, scale: 3, pool: pools.front, bottom: [28, 40], layer: "front" })
        : [],
    [width, pools]
  );

  const flies = useMemo(() => {
    if (!width) return [];
    return Array.from({ length: Math.min(14, Math.round(width / 140)) }, (_, i) => {
      const r = mulberry32(900 + i);
      return { id: i, left: r() * 100, bottom: 60 + r() * 110, delay: r() * 5, duration: 4 + r() * 4 };
    });
  }, [width]);

  const plantAt = useCallback(
    (x, bottom) => {
      if (!pools) return;
      const s = pick(pools.plant, Math.random);
      const scale = s.h > 32 ? 2 : 3;
      setPlanted((prev) => [
        ...prev.slice(-39),
        {
          id: `p-${Date.now()}-${Math.round(Math.random() * 1e4)}`,
          s,
          scale,
          x,
          bottom,
          delay: -Math.random() * 1.44,
          z: 60 + (100 - bottom),
        },
      ]);
    },
    [pools]
  );

  const handleFieldClick = (e) => {
    const rect = fieldRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const bottom = Math.min(Math.max(rect.height - y, 30), 90);
    plantAt(x, bottom);
  };

  const handlePlantOne = (e) => {
    e.stopPropagation();
    const rect = fieldRef.current.getBoundingClientRect();
    plantAt(40 + Math.random() * (rect.width - 80), 32 + Math.random() * 40);
  };

  return (
    <footer className="relative mt-16" aria-label="Footer">
      <div
        ref={fieldRef}
        onClick={handleFieldClick}
        className={`garden-field relative h-[200px] w-full cursor-pointer select-none overflow-x-clip ${
          visible ? "" : "garden-paused"
        }`}
      >
        {/* soft haze behind the plants */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#cfe8a9]/50 via-transparent to-transparent dark:from-[#1d2b1a]/60" />

        {/* fireflies (dark mode only) */}
        <div className="pointer-events-none absolute inset-0 hidden dark:block">
          {flies.map((f) => (
            <span
              key={f.id}
              className="garden-firefly absolute h-1 w-1 rounded-full bg-chartreuse-300 shadow-[0_0_8px_2px_rgba(216,244,127,0.7)]"
              style={{
                left: `${f.left}%`,
                bottom: f.bottom,
                animationDelay: `${f.delay}s`,
                animationDuration: `${f.duration}s`,
              }}
            />
          ))}
        </div>

        {/* soil */}
        <div
          className="absolute inset-x-0 bottom-0 z-0 h-11 border-t-[3px] border-[#5fa043] bg-[#5a3f2d] dark:border-[#3f7a2e] dark:bg-[#2a1f18]"
          style={{
            backgroundImage: "radial-gradient(rgba(0,0,0,0.18) 1px, transparent 1px)",
            backgroundSize: "6px 6px",
          }}
        />

        {back.map((item) => (
          <Plant key={item.id} item={item} />
        ))}
        {front.map((item) => (
          <Plant key={item.id} item={item} />
        ))}
        {planted.map((item) => (
          <Plant key={item.id} item={item} grow />
        ))}

        {/* text bar */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute inset-x-0 bottom-0 z-[90] grid h-[30px] cursor-default grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 text-[#e9dcc6]"
        >
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] opacity-70 sm:block">
            click the field to plant a flower
          </span>

          <span className="col-start-2 inline-flex items-center gap-1.5 text-xs font-medium">
            Made with <Heart size={12} className="fill-coral-500 text-coral-500" /> by Nehul
          </span>

          <span className="col-start-3 flex items-center justify-self-end gap-2">
            {planted.length > 0 && (
              <span className="font-mono text-[10px] uppercase tracking-wider opacity-70">
                {planted.length} planted
              </span>
            )}
            <button
              type="button"
              onClick={handlePlantOne}
              aria-label="Plant a flower"
              className="inline-flex h-6 items-center gap-1 rounded-full bg-white/10 px-2 text-[10px] font-medium uppercase tracking-wider transition-colors hover:bg-coral-500 hover:text-white"
            >
              <Sprout size={12} />
              <span className="hidden sm:inline">plant</span>
            </button>
          </span>
        </div>
      </div>
    </footer>
  );
}
