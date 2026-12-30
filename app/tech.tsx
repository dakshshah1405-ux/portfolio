"use client";

import { ICONS } from "@/lib/icons";
import type { Tech } from "@/lib/content";
import type { CSSProperties } from "react";

type Brand = CSSProperties & { "--brand": string };

export function TechChip({ item }: { item: Tech }) {
  const icon = item.icon ? ICONS[item.icon] : undefined;
  const brand = icon ? `#${icon.hex}` : "#93A2B5";
  return (
    <span className="tech" style={{ "--brand": brand } as Brand}>
      {icon ? (
        <svg role="img" viewBox="0 0 24 24" aria-hidden="true">
          <path d={icon.path} />
        </svg>
      ) : (
        <span className="tech-dot" />
      )}
      {item.name}
    </span>
  );
}

export function TechGrid({
  groups,
}: {
  groups: { label: string; accent: string; items: Tech[] }[];
}) {
  return (
    <div className="space-y-6">
      {groups.map((g) => (
        <div key={g.label}>
          <h4
            className="font-mono text-[10.5px] uppercase tracking-[0.18em]"
            style={{ color: g.accent }}
          >
            {g.label}
          </h4>
          <div className="mt-3 flex flex-wrap gap-2">
            {g.items.map((t) => (
              <TechChip key={t.name} item={t} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
