"use client";

import { useEffect, useMemo, useState } from "react";

import { CollectionCard } from "@/components/site/CollectionCard";
import type { CoverCandidate } from "@/lib/view-types";

interface SeriesCardProps {
  href: string;
  index: number;
  title: string;
  subtitle?: string;
  /** 服务端渲染时的封面，用于首屏与无 JS 场景 */
  cover: CoverCandidate | null;
  /** 该专题（含子专题）内的全部作品，挂载后从中随机抽取封面 */
  coverPool: CoverCandidate[];
  count: number;
  year: string;
  tags: string[];
  priority?: boolean;
}

/**
 * 专题卡片：封面从该专题的作品里随机抽取，每次打开页面都会换一张。
 * 首屏沿用服务端给定封面，客户端挂载后再随机，避免 hydration 不一致。
 */
export function SeriesCard({ coverPool, cover, ...rest }: SeriesCardProps) {
  const [randomCover, setRandomCover] = useState<CoverCandidate | null>(null);

  useEffect(() => {
    if (coverPool.length === 0) return;
    // 延迟一帧再随机，避免在 effect 内同步 setState；服务端封面先顶上。
    const timer = window.setTimeout(() => {
      setRandomCover(coverPool[Math.floor(Math.random() * coverPool.length)]);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [coverPool]);

  const resolved = useMemo(() => randomCover ?? cover, [randomCover, cover]);

  return <CollectionCard {...rest} code="S" cover={resolved} />;
}
