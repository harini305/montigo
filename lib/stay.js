// What the visitor has picked so far, shared by every section.
import { useSyncExternalStore } from 'react';
let state = { topic: 'stay', tags: [] }; const none = state, subs = new Set();
const set = (next) => { state = { ...state, ...next }; subs.forEach((f) => f()); };
export const useStay = () => useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, () => state, () => none);
export const setTopic = (topic) => set({ topic });
export const addTag = (t) => { if (!state.tags.includes(t)) set({ tags: [...state.tags, t] }); };
export const dropTag = (t) => set({ tags: state.tags.filter((x) => x !== t) });
export const clearTags = () => set({ tags: [] });
