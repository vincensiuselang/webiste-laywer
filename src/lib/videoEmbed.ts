export type VideoPlatform = 'instagram' | 'tiktok' | 'youtube' | 'direct' | 'unknown';
export type VideoOrientation = 'vertical' | 'horizontal';

export interface VideoEmbedInfo {
  platform: VideoPlatform;
  orientation: VideoOrientation;
  embedUrl: string | null;
  directSrc: string | null;
  originalUrl: string;
}

/**
 * Menebak cara menampilkan sebuah link video (Instagram, TikTok, YouTube,
 * atau file video langsung) berdasarkan pola URL-nya, termasuk orientasi
 * frame yang paling masuk akal (vertical untuk Reels/TikTok/Shorts,
 * horizontal untuk video biasa).
 */
export function getVideoEmbedInfo(rawUrl: string): VideoEmbedInfo | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  let u: URL;
  try {
    u = new URL(trimmed);
  } catch {
    return null;
  }

  const host = u.hostname.replace(/^www\./, '').toLowerCase();

  // Instagram (Reel, Post, TV) — selalu dianggap vertical.
  if (host.includes('instagram.com')) {
    const match = u.pathname.match(/\/(reel|reels|p|tv)\/([A-Za-z0-9_-]+)/);
    const embedUrl = match
      ? `https://www.instagram.com/${match[1] === 'reels' ? 'reel' : match[1]}/${match[2]}/embed`
      : null;
    return {
      platform: 'instagram',
      orientation: 'vertical',
      embedUrl,
      directSrc: null,
      originalUrl: trimmed,
    };
  }

  // TikTok — selalu dianggap vertical.
  if (host.includes('tiktok.com')) {
    const match = u.pathname.match(/\/video\/(\d+)/);
    const embedUrl = match ? `https://www.tiktok.com/embed/v2/${match[1]}` : null;
    return {
      platform: 'tiktok',
      orientation: 'vertical',
      embedUrl,
      directSrc: null,
      originalUrl: trimmed,
    };
  }

  // YouTube — horizontal, kecuali Shorts (vertical).
  if (host === 'youtube.com' || host === 'youtu.be' || host === 'm.youtube.com') {
    let videoId: string | null = null;
    let isShorts = false;

    if (host === 'youtu.be') {
      videoId = u.pathname.slice(1).split('/')[0] || null;
    } else if (u.pathname.startsWith('/shorts/')) {
      videoId = u.pathname.split('/shorts/')[1]?.split('/')[0] || null;
      isShorts = true;
    } else if (u.pathname.startsWith('/embed/')) {
      videoId = u.pathname.split('/embed/')[1]?.split('/')[0] || null;
    } else {
      videoId = u.searchParams.get('v');
    }

    return {
      platform: 'youtube',
      orientation: isShorts ? 'vertical' : 'horizontal',
      embedUrl: videoId ? `https://www.youtube.com/embed/${videoId}` : null,
      directSrc: null,
      originalUrl: trimmed,
    };
  }

  // File video langsung (.mp4/.webm/.mov/.m4v) — orientasi ditebak default
  // horizontal, lalu dikoreksi otomatis setelah metadata-nya terbaca di browser.
  if (/\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(u.pathname)) {
    return {
      platform: 'direct',
      orientation: 'horizontal',
      embedUrl: null,
      directSrc: trimmed,
      originalUrl: trimmed,
    };
  }

  return {
    platform: 'unknown',
    orientation: 'horizontal',
    embedUrl: null,
    directSrc: null,
    originalUrl: trimmed,
  };
}
