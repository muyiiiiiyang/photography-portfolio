"use client";

import { useEffect, useMemo, useState } from "react";

import type { CoverCandidate } from "@/lib/view-types";

interface RandomHeroCoverProps {
  title: string;
  /** 服务端渲染的封面，首屏直接使用 */
  cover: CoverCandidate | null;
  /** 该专题（含子专题）内的全部作品 */
  pool: CoverCandidate[];
}

/**
 * 专题页顶部封面：从该专题的作品中随机抽取，每次打开自动换一张。
 * 首屏沿用服务端封面，挂载后再随机，避免 hydration 不一致。
 */
export function RandomHeroCover({ title, cover, pool }: RandomHeroCoverProps) {
  const [picked, setPicked] = useState<CoverCandidate | null>(null);

  useEffect(() => {
    if (pool.length === 0) return;
    // 延迟一帧再随机，避免在 effect 内同步 setState；服务端封面先顶上。
    const timer = window.setTimeout(() => {
      setPicked(pool[Math.floor(Math.random() * pool.length)]);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [pool]);

  const active = useMemo(() => picked ?? cover, [picked, cover]);
  if (!active) return null;

  return (
    <figure>
      <div className="relative overflow-hidden border border-ink/20 bg-paper-2">
        <img
          src={active.srcUrl}
          alt={active.title ?? title}
          width={active.width}
          height={active.height}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="max-h-[52vh] w-full object-cover"
        />
      </div>
      <figcaption className="mt-3 flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/50">
        <span>{active.title ?? title}</span>
        <span>Cover / {active.camera ?? "随机"}</span>
      </figcaption>
    </figure>
  );
}
