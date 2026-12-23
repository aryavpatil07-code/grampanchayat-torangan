import { useSyncExternalStore } from "react";
import { SEED, type AppData } from "./seed";
import { supabase, isCloud } from "./supabase";

/*
 * App data store.
 *
 * Screens use the same API as before (useSlice / setSlice / updateSlice / uid),
 * so none of them had to change. What changed is where data is saved:
 *
 *  • CLOUD mode (VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY set):
 *      data lives in Supabase table `village_data`, one JSONB row per
 *      (village, section). Edits are saved automatically ~0.7 s after the
 *      last change. A local copy is kept per village so the screen still
 *      opens if the network drops.
 *
 *  • DEMO mode (no env vars): exactly the old behaviour — browser localStorage.
 */

const DEMO_KEY = "gp_torangan_v1";
const CACHE_PREFIX = "gp_cache_v1_";
const SCHEMA = 1;
const SLICE_KEYS = Object.keys(SEED) as (keyof AppData)[];

type Persisted = { schema: number; data: AppData };

// ---------------------------------------------------------------- state
let state: AppData = isCloud ? structuredClone(SEED) : loadDemo();
let village: string | null = null;
const dirty = new Set<keyof AppData>();
const listeners = new Set<() => void>();

export type SaveStatus = "idle" | "loading" | "saving" | "saved" | "error";
let status: SaveStatus = "idle";
let lastError = "";
const statusListeners = new Set<() => void>();
function setStatus(s: SaveStatus, err = "") {
  status = s;
  lastError = err;
  statusListeners.forEach((l) => l());
}

// ---------------------------------------------------------------- demo mode
function loadDemo(): AppData {
  try {
    const raw = localStorage.getItem(DEMO_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Persisted;
      if (parsed && parsed.schema === SCHEMA && parsed.data) return { ...SEED, ...parsed.data };
    }
  } catch {
    /* ignore corrupt storage */
  }
  return structuredClone(SEED);
}

function writeLocal(key: string) {
  try {
    localStorage.setItem(key, JSON.stringify({ schema: SCHEMA, data: state }));
  } catch {
    /* storage full / blocked — keep working in-memory */
  }
}

// ---------------------------------------------------------------- cloud mode
/** Load one village's data from Supabase. Call after login, before showing screens. */
export async function loadVillage(v: string): Promise<void> {
  if (!supabase) return;
  village = v;
  dirty.clear();
  setStatus("loading");

  // show the last local copy instantly (if any) while the network loads
  try {
    const cached = localStorage.getItem(CACHE_PREFIX + v);
    if (cached) {
      const p = JSON.parse(cached) as Persisted;
      if (p?.schema === SCHEMA) {
        state = { ...SEED, ...p.data };
        listeners.forEach((l) => l());
      }
    }
  } catch {
    /* ignore */
  }

  const { data, error } = await supabase
    .from("village_data")
    .select("slice_key,data")
    .eq("village", v);

  if (error) {
    setStatus("error", "डेटाबेसमधून माहिती आणता आली नाही: " + error.message);
    throw error;
  }

  // Sections not yet in the database start from the sample template.
  const next: AppData = structuredClone(SEED);
  for (const row of data ?? []) {
    if ((SLICE_KEYS as string[]).includes(row.slice_key)) {
      (next as any)[row.slice_key] = row.data;
    }
  }
  state = next;
  writeLocal(CACHE_PREFIX + v);
  listeners.forEach((l) => l());
  setStatus("idle");
}

/** Forget the loaded village (on logout). */
export function unloadVillage() {
  village = null;
  dirty.clear();
  state = structuredClone(SEED);
  listeners.forEach((l) => l());
  setStatus("idle");
}

let timer: ReturnType<typeof setTimeout> | null = null;
let inFlight: Promise<void> | null = null;

function scheduleSave(delay = 700) {
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => void flush(), delay);
}

/** Push every changed section to Supabase. */
export async function flush(): Promise<void> {
  if (!supabase || !village || dirty.size === 0) return;
  if (inFlight) {
    await inFlight;
    if (dirty.size) return flush();
    return;
  }
  const keys = [...dirty];
  dirty.clear();
  const { data: u } = await supabase.auth.getUser();
  const rows = keys.map((k) => ({
    village,
    slice_key: k,
    data: state[k],
    updated_at: new Date().toISOString(),
    updated_by: u.user?.id ?? null,
  }));
  setStatus("saving");
  inFlight = (async () => {
    const { error } = await supabase!.from("village_data").upsert(rows, { onConflict: "village,slice_key" });
    if (error) {
      keys.forEach((k) => dirty.add(k)); // retry later
      setStatus("error", "जतन झाले नाही — पुन्हा प्रयत्न करत आहे… (" + error.message + ")");
      scheduleSave(5000);
    } else {
      setStatus(dirty.size ? "saving" : "saved");
    }
  })();
  try {
    await inFlight;
  } finally {
    inFlight = null;
  }
}

// warn before closing the tab with unsaved changes
if (typeof window !== "undefined") {
  window.addEventListener("beforeunload", (e) => {
    if (isCloud && (dirty.size > 0 || inFlight)) {
      e.preventDefault();
      e.returnValue = "";
    }
  });
}

// ---------------------------------------------------------------- shared API
function changed(key?: keyof AppData) {
  if (isCloud) {
    if (village) {
      if (key) dirty.add(key);
      else SLICE_KEYS.forEach((k) => dirty.add(k));
      writeLocal(CACHE_PREFIX + village);
      scheduleSave();
    }
  } else {
    writeLocal(DEMO_KEY);
  }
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
  changed(key);
}

/** Update a slice via an updater fn. */
export function updateSlice<K extends keyof AppData>(key: K, fn: (cur: AppData[K]) => AppData[K]) {
  state = { ...state, [key]: fn(state[key]) };
  changed(key);
}

/** Demo mode only: put the sample data back. */
export function resetAll() {
  state = structuredClone(SEED);
  changed();
}

/** The village whose data is currently loaded (cloud mode). */
export function currentVillage() {
  return village;
}

/** Hook: subscribe to the whole app state. */
export function useAppData(): AppData {
  return useSyncExternalStore(subscribe, getState, getState);
}

/** Hook: select one slice. */
export function useSlice<K extends keyof AppData>(key: K): AppData[K] {
  return useSyncExternalStore(subscribe, () => state[key], () => state[key]);
}

/** Hook: current save status for the header indicator. */
export function useSaveStatus(): { status: SaveStatus; error: string } {
  const s = useSyncExternalStore(
    (l) => {
      statusListeners.add(l);
      return () => statusListeners.delete(l);
    },
    () => status + "|" + lastError,
    () => status + "|" + lastError
  );
  const i = s.indexOf("|");
  return { status: s.slice(0, i) as SaveStatus, error: s.slice(i + 1) };
}

export function uid(prefix = "id") {
  return prefix + "_" + Math.random().toString(36).slice(2, 9);
}
