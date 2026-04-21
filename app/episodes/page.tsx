'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/components/AuthProvider';
import ProtectedRoute from '@/components/ProtectedRoute';
import EpisodeCard from '@/components/EpisodeCard';
import { getEpisodes, getWatchHistory, Episode, WatchProgress } from '@/lib/firestore';

// ── Demo seed data shown when Firestore has no episodes yet ──────────────────
const DEMO_EPISODES: Episode[] = [
  { id: 'ep001', number: 1, title: "I'm Luffy! The Man Who Will Become the Pirate King!", arc: 'East Blue', description: "A young boy named Monkey D. Luffy sets out from Foosha Village, vowing to become King of the Pirates.", thumbnail: '', videoUrl: 'dQw4w9WgXcQ', duration: 1440 },
  { id: 'ep002', number: 2, title: 'The Great Swordsman Appears! Pirate Hunter Roronoa Zoro!', arc: 'East Blue', description: "Luffy arrives at a Marine base and finds a formidable swordsman tied to a post in the courtyard.", thumbnail: '', videoUrl: 'dQw4w9WgXcQ', duration: 1440 },
  { id: 'ep003', number: 3, title: 'Morgan versus Luffy! Who Is the Strange Beautiful Girl?', arc: 'East Blue', description: "Luffy and Zoro take on Captain Morgan while a mysterious girl named Nami watches from the shadows.", thumbnail: '', videoUrl: 'dQw4w9WgXcQ', duration: 1440 },
  { id: 'ep004', number: 4, title: "Luffy's Past! The Red-Haired Shanks Appears!", arc: 'East Blue', description: "We learn how Luffy gained his Devil Fruit powers and the debt he owes to the pirate Shanks.", thumbnail: '', videoUrl: 'dQw4w9WgXcQ', duration: 1440 },
  { id: 'ep005', number: 5, title: 'A Terrifying Mysterious Power! Gum-Gum Fruit in Action!', arc: 'East Blue', description: "Luffy showcases his rubber powers against a pirate crew that has captured Coby.", thumbnail: '', videoUrl: 'dQw4w9WgXcQ', duration: 1440 },
  { id: 'ep006', number: 6, title: 'Desperate Situation! Beast Tamer Mohji vs. Luffy!', arc: 'East Blue', description: "Luffy faces the beast tamer Mohji and his lion Richie inside the Orange Town circus.", thumbnail: '', videoUrl: 'dQw4w9WgXcQ', duration: 1440 },
  { id: 'ep007', number: 7, title: "The Execution of Buggy's Flashy Cannonball!", arc: 'East Blue', description: "Buggy the Clown sets up a deadly cannon to execute Luffy in front of the town.", thumbnail: '', videoUrl: 'dQw4w9WgXcQ', duration: 1440 },
  { id: 'ep008', number: 8, title: "Who Gets the Last Laugh? Buggy's Execution Plan!", arc: 'East Blue', description: "Luffy must escape Buggy's trap while Nami and Zoro fight to free him.", thumbnail: '', videoUrl: 'dQw4w9WgXcQ', duration: 1440 },
];

export default function EpisodesPage() {
  return (
    <ProtectedRoute>
      <EpisodesContent />
    </ProtectedRoute>
  );
}

function EpisodesContent() {
  const { user } = useAuth();
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [progressMap, setProgressMap] = useState<Record<string, number>>({});
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [eps, history] = await Promise.all([
          getEpisodes(),
          user ? getWatchHistory(user.uid) : Promise.resolve<WatchProgress[]>([]),
        ]);
        setEpisodes(eps.length > 0 ? eps : DEMO_EPISODES);
        const map: Record<string, number> = {};
        history.forEach((h) => { map[h.episodeId] = h.progress; });
        setProgressMap(map);
      } catch {
        setEpisodes(DEMO_EPISODES);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [user]);

  const filtered = episodes.filter(
    (ep) =>
      ep.title.toLowerCase().includes(search.toLowerCase()) ||
      ep.arc.toLowerCase().includes(search.toLowerCase()) ||
      String(ep.number).includes(search)
  );

  return (
    <div className="episodes-page">
      <div className="episodes-inner">
        <div className="page-header">
          <h1 className="page-title">Episodes</h1>
          <p className="page-subtitle">{episodes.length} episodes — Your adventure awaits</p>
        </div>

        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            id="episode-search"
            type="text"
            className="search-input"
            placeholder="Search by title, arc, or number…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {loading ? (
          <div className="loading-screen">
            <div className="loader" />
            <p className="loading-text">Loading episodes…</p>
          </div>
        ) : (
          <div className="episodes-grid">
            {filtered.length > 0 ? (
              filtered.map((ep) => (
                <EpisodeCard
                  key={ep.id}
                  episode={ep}
                  progress={progressMap[ep.id]}
                />
              ))
            ) : (
              <div className="empty-state">
                <div className="empty-icon">🌊</div>
                <p className="empty-text">No episodes found for &ldquo;{search}&rdquo;</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
