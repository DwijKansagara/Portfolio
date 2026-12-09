"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

export interface MemoryCardItem {
  id: string;
  tag: string;
  title: string;
  note: string;
  image?: string;
  accent?: string;
}

/**
 * Celebria-inspired 3D multi-card deck supporting upright (4:5 / 9:16) previews
 * and interactive story highlights.
 */
export function MemoryMediaCarousel3D({
  items,
}: {
  items: MemoryCardItem[];
}) {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setIndex((i) => (i + 1) % items.length);

  return (
    <div className="space-y-5">
      <div
        className="relative mx-auto flex h-[340px] max-w-xl items-center justify-center overflow-hidden"
        style={{ perspective: "1200px" }}
      >
        {items.map((item, i) => {
          let offset = i - index;
          if (offset > items.length / 2) offset -= items.length;
          if (offset < -items.length / 2) offset += items.length;
          const active = offset === 0;
          const visible = Math.abs(offset) <= 1;

          return (
            <motion.div
              key={item.id}
              onClick={() => !active && setIndex(i)}
              animate={{
                x: offset * 170,
                scale: active ? 1 : 0.85,
                rotateY: offset * -18,
                opacity: visible ? (active ? 1 : 0.55) : 0,
              }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              style={{ zIndex: active ? 20 : 10 }}
              className={`absolute flex h-[300px] w-[235px] flex-col justify-between overflow-hidden rounded-2xl border bg-card p-5 shadow-2xl ${
                active ? "border-primary/70" : "cursor-pointer border-border"
              }`}
            >
              {item.image ? (
                <div className="relative -mx-5 -mt-5 mb-3 h-36 overflow-hidden border-b border-border bg-[#0f100e]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              ) : (
                <div
                  className="mb-3 h-2 w-12 rounded-full"
                  style={{ backgroundColor: item.accent ?? "#f9966c" }}
                />
              )}
              <div>
                <span className="font-serif text-base italic text-primary">
                  {item.tag}
                </span>
                <h4 className="mt-1 font-display text-base font-semibold">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {item.note}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous memory card"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card hover:border-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
        </button>
        <span className="font-mono text-xs text-muted-foreground">
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(items.length).padStart(2, "0")}
        </span>
        <button
          type="button"
          onClick={next}
          aria-label="Next memory card"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card hover:border-primary"
        >
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
