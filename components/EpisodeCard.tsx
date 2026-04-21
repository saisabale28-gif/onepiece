import Link from 'next/link';
import { Episode } from '@/lib/firestore';

interface EpisodeCardProps {
  episode: Episode;
  progress?: number; // seconds watched
}

export default function EpisodeCard({ episode, progress }: EpisodeCardProps) {
  const progressPct = episode.duration > 0 ? Math.min((progress || 0) / episode.duration * 100, 100) : 0;

  return (
    <Link href={`/watch/${episode.id}`} className="episode-card">
      <div className="card-thumb">
        <img
          src={episode.thumbnail || `https://img.youtube.com/vi/${episode.videoUrl}/hqdefault.jpg`}
          alt={episode.title}
          className="card-img"
          loading="lazy"
        />
        <div className="card-overlay">
          <span className="play-btn">▶</span>
        </div>
        <span className="ep-badge">EP {episode.number}</span>
      </div>

      <div className="card-body">
        <span className="arc-badge">{episode.arc}</span>
        <h3 className="card-title">{episode.title}</h3>
        <p className="card-desc">{episode.description}</p>

        {progressPct > 0 && (
          <div className="progress-bar-wrap">
            <div className="progress-bar-fill" style={{ width: `${progressPct}%` }} />
          </div>
        )}
      </div>
    </Link>
  );
}
