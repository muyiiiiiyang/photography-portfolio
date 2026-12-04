import type { Accent, Album, Folder, Photo } from "./types";

/**
 * 视图模型只做展示层增强（basePath 前缀、统计字段），
 * 与 fs 数据层解耦，方便客户端组件安全引用类型。
 */

export interface PhotoView extends Photo {
  srcUrl: string;
  thumbUrl: string;
}

export interface AlbumSummary extends Omit<Album, "coverPhotoId"> {
  cover: PhotoView | null;
  count: number;
  latestTakenAt: string | null;
  year: string;
  tags: string[];
  accent: Accent;
}

export interface AlbumView extends AlbumSummary {
  photos: PhotoView[];
}

export interface CoverCandidate {
  id: string;
  srcUrl: string;
  thumbUrl: string;
  width: number;
  height: number;
  title?: string;
  camera?: string;
}

export interface FolderSummary extends Omit<Folder, "coverPhotoId"> {
  cover: PhotoView | null;
  /** 专题（含子专题）内的全部照片，供前端随机抽取封面 */
  coverPool: CoverCandidate[];
  /** 本专题直接引用的照片数量 */
  count: number;
  /** 含子专题在内的作品总数 */
  contentCount: number;
  latestTakenAt: string | null;
  tags: string[];
  accent: Accent;
  childCount: number;
}

export interface FolderView extends FolderSummary {
  photos: PhotoView[];
  children: FolderSummary[];
  parent: FolderSummary | null;
}

export interface FrameSeriesLink {
  slug: string;
  title: string;
  parentTitle?: string;
}

export interface FrameView extends PhotoView {
  albumSlug?: string;
  albumTitle?: string;
  series: FrameSeriesLink[];
}

export type { Accent };
