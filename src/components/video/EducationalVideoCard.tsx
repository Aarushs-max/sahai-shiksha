import React, { useState } from 'react';
import { ExternalLink, Play, Video, WifiOff } from 'lucide-react';
import type { EducationalVideo } from '@shared/types';
import { useApp } from '@/context/AppContext';
import { AccessibleButton, GlassCard } from '@/components/ui/GlassPrimitives';

export const EducationalVideoCard: React.FC<{ video: EducationalVideo }> = ({ video }) => {
  const { isOnline } = useApp();
  const [showEmbed, setShowEmbed] = useState(false);

  return (
    <GlassCard variant="solid" className="p-4 sm:p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-2xl bg-royal-500/12 text-royal-600 dark:text-electric-400 shrink-0">
            <Video className="w-5 h-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-royal-600 dark:text-electric-400">
                Trusted Video Resource
              </span>
              {video.durationLabel && (
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-navy-700">
                  {video.durationLabel}
                </span>
              )}
            </div>
            <h2 className="font-display text-base sm:text-lg font-extrabold mt-0.5">
              {video.title}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-300">
              Source: {video.sourceName}
            </p>
          </div>
        </div>

        <a
          href={video.watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-slate-100 dark:bg-navy-700 hover:bg-royal-500 hover:text-white text-xs sm:text-sm font-bold transition-colors shrink-0"
        >
          <span>Open Original Video</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      {!isOnline ? (
        <div className="rounded-2xl bg-amber-500/12 border border-amber-500/30 p-4 flex items-center gap-3 text-sm">
          <WifiOff className="w-5 h-5 text-amber-600 shrink-0" />
          <div>
            <p className="font-bold">You are currently offline</p>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              YouTube video playback requires an internet connection. The audio lesson and written transcript above work offline.
            </p>
          </div>
        </div>
      ) : showEmbed ? (
        <div className="space-y-2">
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-navy-950 border border-slate-200 dark:border-navy-700">
            <iframe
              src={video.embedUrl}
              title={video.title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-300">
            If the embedded player is blocked on your network, tap “Open Original Video” above to watch directly on YouTube.
          </p>
        </div>
      ) : (
        <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-navy-700 bg-navy-900 group">
          <img
            src={video.thumbnailUrl}
            alt={video.title}
            className="w-full max-h-64 object-cover opacity-90 group-hover:opacity-100 transition-opacity"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/25 to-transparent flex items-center justify-center">
            <AccessibleButton variant="accent" size="lg" onClick={() => setShowEmbed(true)}>
              <Play className="w-5 h-5 fill-current" />
              Watch Educational Video
            </AccessibleButton>
          </div>
        </div>
      )}
    </GlassCard>
  );
};
