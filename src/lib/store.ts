import { useSyncExternalStore } from "react";
import { SEED, type AppData } from "./seed";

const KEY = "gp_torangan_v1";
const SCHEMA = 1;

type Persisted = { schema: number; data: AppData };

function load(): AppData {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Persisted;
      if (parsed && parsed.schema === SCHEMA && parsed.data) {
        // merge any newly-added seed keys so older saves don't break
        return { ...SEED, ...parsed.data };
      }
    }
  } catch {
    /* ignore corrupt storage */
  }
  return structuredClone(SEED);
}

let state: AppData = load();
const listeners = new Set<() => void>();

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify({ schema: SCHEMA, data: state }));
  } catch {
    /* storage full / blocked — keep working in-memory */
  }
}

function emit() {
  persist();
  listeners.forEach((l) => l());
}

export function getState(): AppData {
  return state;
}

export function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

/** Replace a top-level slice (immutably) and notify subscribers. */
export function setSlice<K extends keyof AppData>(key: K, value: AppData[K]) {
  state = { ...state, [key]: value };
  emit();
}

/** Update a slice via an updater fn. */
export function updateSlice<K extends keyof AppData>(
  key: K,
  fn: (cur: AppData[K]) => AppData[K]
) {
  state = { ...state, [key]: fn(state[key]) };
  emit();
}

export function resetAll() {
  state = structuredClone(SEED);
  emit();
}

/** Hook: subscribe to the whole app state. */
export function useAppData(): AppData {
  return useSyncExternalStore(subscribe, getState, getState);
}

/** Hook: select one slice. */
export function useSlice<K extends keyof AppData>(key: K): AppData[K] {
  return useSyncExternalStore(
    subscribe,
    () => state[key],
    () => state[key]
  );
}

export function uid(prefix = "id") {
  return prefix + "_" + Math.random().toString(36).slice(2, 9);
}
