'use client';

import { useEffect, useRef } from 'react';
import { useAuth } from '@/components/AuthProvider';
import { saveWatchProgress } from '@/lib/firestore';

interface VideoPlayerProps {
  videoId: string;   // YouTube video ID
  episodeId: string;
  duration: number;  // seconds
  title: string;
}

export default function VideoPlayer({ videoId, episodeId, duration, title }: VideoPlayerProps) {
  const { user } = useAuth();
  const savedRef = useRef(false);

  // Save progress at 80% watch point via postMessage from YouTube iframe
  useEffect(() => {
    if (!user) return;

    const handleMessage = (e: MessageEvent) => {
      if (typeof e.data !== 'string') return;
      try {
        const data = JSON.parse(e.data);
        // YouTube iframe API sends info events
        if (data.event === 'infoDelivery' && data.info?.currentTime) {
          const current: number = data.info.currentTime;
          const completed = duration > 0 && current / duration >= 0.8;
          if (!savedRef.current) {
            saveWatchProgress(user.uid, episodeId, current, completed);
          }
          if (completed) savedRef.current = true;
        }
      } catch {
        // non-JSON message, ignore
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [user, episodeId, duration]);

  const embedUrl = `https://www.youtube.com/embed/${videoId}?enablejsapi=1&autoplay=1&modestbranding=1&rel=0`;

  return (
    <div className="player-wrap">
      <div className="player-ratio">
        <iframe
          src={embedUrl}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="player-iframe"
        />
      </div>
    </div>
  );
}
