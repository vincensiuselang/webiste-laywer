import React, { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { getVideoEmbedInfo } from '../lib/videoEmbed';
import { Reveal } from './Reveal';

interface ArticleVideoEmbedProps {
  url: string;
}

const PLATFORM_LABEL: Record<string, string> = {
  instagram: 'Instagram',
  tiktok: 'TikTok',
  youtube: 'YouTube',
  direct: 'Video',
  unknown: 'Video',
};

function VideoFrame({
  info,
  className,
  onDetectOrientation,
}: {
  info: ReturnType<typeof getVideoEmbedInfo>;
  className: string;
  onDetectOrientation: (isVertical: boolean) => void;
}) {
  if (!info) return null;

  if (info.embedUrl) {
    return (
      <div className={`${className} bg-[#0B2238] overflow-hidden`}>
        <iframe
          src={info.embedUrl}
          className="w-full h-full border-0"
          allow="autoplay; encrypted-media; picture-in-picture; clipboard-write"
          allowFullScreen
          title="Video terkait artikel"
        />
      </div>
    );
  }

  if (info.directSrc) {
    return (
      <div className={`${className} bg-[#0B2238] overflow-hidden`}>
        <video
          src={info.directSrc}
          controls
          playsInline
          className="w-full h-full object-contain"
          onLoadedMetadata={(e) => {
            const el = e.currentTarget;
            if (el.videoWidth && el.videoHeight) {
              onDetectOrientation(el.videoHeight > el.videoWidth);
            }
          }}
        />
      </div>
    );
  }

  return (
    <div className={`${className} bg-[#0B2238] overflow-hidden`}>
      <a
        href={info.originalUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-full w-full flex-col items-center justify-center gap-3 text-white hover:bg-white/5 transition-colors"
      >
        <div className="w-12 h-12 flex items-center justify-center bg-white/10 border border-white/30">
          <Play className="w-4 h-4 translate-x-0.5" />
        </div>
        <span className="inline-flex items-center gap-1.5 text-sm font-medium">
          Tonton di {PLATFORM_LABEL[info.platform]}
          <ExternalLink className="w-3.5 h-3.5" />
        </span>
      </a>
    </div>
  );
}

export function ArticleVideoEmbed({ url }: ArticleVideoEmbedProps) {
  const info = getVideoEmbedInfo(url);
  const [detectedVertical, setDetectedVertical] = useState<boolean | null>(null);

  if (!info) return null;

  const isVertical =
    detectedVertical !== null ? detectedVertical : info.orientation === 'vertical';

  const header = (
    <div>
      <p className="text-xs font-medium text-[#80673F] mb-1.5">
        {PLATFORM_LABEL[info.platform]}
      </p>
      <h2 className="text-2xl font-medium text-[#163A5F] mb-3">
        Video Terkait Artikel Ini
      </h2>
      <p className="text-sm text-[#6B7280] leading-relaxed max-w-md">
        Simak ringkasan singkat topik ini dalam format video di kanal sosial
        kami.
      </p>
    </div>
  );

  return (
    <Reveal>
      <section className="mt-14 pt-10 border-t border-[#E7E0D3]">
        {isVertical ? (
          <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-12">
            <div className="flex-1">{header}</div>
            <VideoFrame
              info={info}
              className="aspect-[9/16] w-full max-w-[300px] mx-auto md:mx-0 md:w-[300px] shrink-0"
              onDetectOrientation={setDetectedVertical}
            />
          </div>
        ) : (
          <div className="max-w-[900px] mx-auto">
            {header}
            <VideoFrame
              info={info}
              className="aspect-video w-full mt-6"
              onDetectOrientation={setDetectedVertical}
            />
          </div>
        )}
      </section>
    </Reveal>
  );
}
