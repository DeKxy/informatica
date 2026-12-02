import { useSyncExternalStore } from 'react';
import { learningModules } from '../../content/learningModules';
import { milestones } from '../../content/cyberCourse';
import { historyActivityIds } from '../../content/historyCourse';
import { practiceIds } from '../../content/practiceCourse';

// The former roadmap used a different curriculum. Keep its saved data intact.
const KEY = 'tech-academy:completed-topics';
const EVENT = 'tech-academy:topic-progress';
const validIds = new Set<string>([
  ...practiceIds,
  ...learningModules.flatMap((module) => module.topics.map((topic) => topic.id)),
  ...milestones,
  ...historyActivityIds,
  'history-timeline-computing',
  'history-timeline-ai',
  'history-misconceptions',
  'history-final-project',
  // Preserve progress from the six-topic preview when a new milestone is saved.
  'history-origins', 'history-computers', 'history-evolution',
  'history-internet', 'history-ai-intro', 'history-ai-future',
]);
const emptyIds: string[] = [];
const pending = new Map<string, boolean>();
let storedRaw: string | null = null;
let storedIds = emptyIds;
let snapshot = emptyIds;
let dirty = false;

function decodeProgress(raw: string | null): string[] {
  if (raw === null) return emptyIds;
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed)
      ? [...new Set(parsed.filter((id): id is string => typeof id === 'string' && validIds.has(id)))]
      : emptyIds;
  } catch {
    return emptyIds;
  }
}

function readCompleted(): string[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw !== storedRaw) {
      storedRaw = raw;
      storedIds = decodeProgress(raw);
      dirty = true;
    }
  } catch {
    // Keep the last readable snapshot when storage is blocked.
  }
  if (dirty) {
    if (pending.size) {
      const merged = new Set(storedIds);
      for (const [id, completed] of pending) {
        if (completed) merged.add(id);
        else merged.delete(id);
      }
      snapshot = [...merged];
    } else {
      snapshot = storedIds;
    }
    dirty = false;
  }
  return snapshot;
}

function subscribe(listener: () => void) {
  const onStorage = ({ key }: StorageEvent) => {
    if (key === KEY || key === null) listener();
  };
  window.addEventListener(EVENT, listener);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(EVENT, listener);
    window.removeEventListener('storage', onStorage);
  };
}

export const useCompletedTopics = () => useSyncExternalStore(subscribe, readCompleted, () => emptyIds);

export function setTopicCompleted(id: string, completed: boolean) {
  if (!validIds.has(id)) return;
  pending.set(id, completed);
  dirty = true;
  const next = readCompleted();
  const raw = JSON.stringify(next);
  try {
    localStorage.setItem(KEY, raw);
    storedRaw = raw;
    storedIds = next;
    pending.clear();
  } catch {
    // The session keeps the change and can retry on the next progress update.
  }
  window.dispatchEvent(new Event(EVENT));
}
