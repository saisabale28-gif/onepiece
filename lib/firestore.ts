import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from './firebase';

export interface Episode {
  id: string;
  number: number;
  title: string;
  arc: string;
  description: string;
  thumbnail: string;
  videoUrl: string; // YouTube video ID
  duration: number; // seconds
}

export interface WatchProgress {
  episodeId: string;
  progress: number; // seconds watched
  completed: boolean;
  watchedAt: Date;
}

// ─── Episodes ────────────────────────────────────────────────────────────────

export async function getEpisodes(): Promise<Episode[]> {
  const q = query(collection(db, 'episodes'), orderBy('number', 'asc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Episode));
}

export async function getEpisode(id: string): Promise<Episode | null> {
  const snap = await getDoc(doc(db, 'episodes', id));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() } as Episode;
}

// ─── Watch History ────────────────────────────────────────────────────────────

export async function saveWatchProgress(
  userId: string,
  episodeId: string,
  progress: number,
  completed = false
): Promise<void> {
  await setDoc(
    doc(db, 'users', userId, 'watchHistory', episodeId),
    {
      episodeId,
      progress,
      completed,
      watchedAt: serverTimestamp(),
    },
    { merge: true }
  );
}

export async function getWatchHistory(userId: string): Promise<WatchProgress[]> {
  const snapshot = await getDocs(
    collection(db, 'users', userId, 'watchHistory')
  );
  return snapshot.docs.map((d) => ({
    episodeId: d.id,
    ...d.data(),
  } as WatchProgress));
}
