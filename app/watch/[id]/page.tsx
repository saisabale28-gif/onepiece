'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import ProtectedRoute from '@/components/ProtectedRoute';
import VideoPlayer from '@/components/VideoPlayer';
import { getEpisode, getEpisodes, Episode } from '@/lib/firestore';

// Demo fallback for when Firestore has no data
const DEMO: Record<string, Episode> = {
  ep001: { id: 'ep001', number: 1, title: "I'm Luffy! The Man Who Will Become the Pirate King!", arc: 'East Blue', description: "A young boy named Monkey D. Luffy sets out from Foosha Village, inspired by his idol Red-Haired Shanks, vowing to one day become King of the Pirates.", thumbnail: '', videoUrl: 'dQw4w9WgXcQ', duration: 1440 },
  ep002: { id: 'ep002', number: 2, title: 'The Great Swordsman Appears! Pirate Hunter Roronoa Zoro!', arc: 'East Blue', description: "Luffy arrives at a Marine base where a formidable swordsman named Roronoa Zoro is being held captive. Luffy decides he wants Zoro to join his crew.", thumbnail: '', videoUrl: 'dQw4w9WgXcQ', duration: 1440 },
};

export default function WatchPage() {
  return (
    <ProtectedRoute>
      <WatchContent />
    </ProtectedRoute>
  );
}

function WatchContent() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const [episode, setEpisode] = useState<Episode | null>(null);
  const [allEpisodes, setAllEpisodes] = useState<Episode[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    async function load() {
      try {
        const [ep, all] = await Promise.all([getEpisode(id), getEpisodes()]);
        if (ep) {
          setEpisode(ep);
          setAllEpisodes(all);
        } else if (DEMO[id]) {
          setEpisode(DEMO[id]);
          setAllEpisodes(Object.values(DEMO));
        } else {
          setError('Episode not found.');
        }
      } catch {
        if (DEMO[id]) {
          setEpisode(DEMO[id]);
          setAllEpisodes(Object.values(DEMO));
        } else {
          setError('Could not load episode. Check your Firebase config.');
        }
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loader" />
        <p className="loading-text">Loading episode…</p>
      </div>
    );
  }

  if (error || !episode) {
    return (
      <div className="loading-screen">
        <div className="empty-icon">🌊</div>
        <p className="empty-text">{error || 'Episode not found.'}</p>
        <Link href="/episodes" className="btn-secondary" style={{ marginTop: '1rem' }}>
          ← Back to Episodes
        </Link>
      </div>
    );
  }

  // Find prev / next by episode number
  const sorted = [...allEpisodes].sort((a, b) => a.number - b.number);
  const currentIndex = sorted.findIndex((e) => e.id === episode.id);
  const prevEp = currentIndex > 0 ? sorted[currentIndex - 1] : null;
  const nextEp = currentIndex < sorted.length - 1 ? sorted[currentIndex + 1] : null;

  return (
    <div className="watch-page">
      <div className="watch-inner">
        <VideoPlayer
          videoId={episode.videoUrl}
          episodeId={episode.id}
          duration={episode.duration}
          title={episode.title}
        />

        <div className="watch-meta">
          <p className="watch-arc">⚓ {episode.arc} Arc · Episode {episode.number}</p>
          <h1 className="watch-title">{episode.title}</h1>
          <p className="watch-desc">{episode.description}</p>

          <div className="watch-nav">
            <button
              id="btn-prev-episode"
              className="watch-nav-btn"
              disabled={!prevEp}
              onClick={() => prevEp && router.push(`/watch/${prevEp.id}`)}
            >
              ← Previous
            </button>
            <Link href="/episodes" className="watch-nav-btn">
              ☰ All Episodes
            </Link>
            <button
              id="btn-next-episode"
              className="watch-nav-btn"
              disabled={!nextEp}
              onClick={() => nextEp && router.push(`/watch/${nextEp.id}`)}
            >
              Next →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
