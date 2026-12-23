import { useEffect, useState } from "react";
import { Login } from "./screens/Login";
import { AppShell } from "./components/AppShell";
import { S01Nondvahi } from "./screens/S01Nondvahi";
import { S02Bhogolik } from "./screens/S02Bhogolik";
import { S03Shikshan } from "./screens/S03Shikshan";
import { S04Aarogya } from "./screens/S04Aarogya";
import { S05Suvidha } from "./screens/S05Suvidha";
import { S06Pani } from "./screens/S06Pani";
import { S07Aawas } from "./screens/S07Aawas";
import { S08Samitya } from "./screens/S08Samitya";
import { S09Bachatgat } from "./screens/S09Bachatgat";
import { S10Assk } from "./screens/S10Assk";
import { S11KarVasuli } from "./screens/S11KarVasuli";
import { isCloud, supabase, fetchProfile } from "./lib/supabase";
import { loadVillage, unloadVillage, flush } from "./lib/store";
import { Loader2 } from "lucide-react";

const AUTH_KEY = "gp_torangan_auth";

interface Auth {
  name: string;
  village: string;
}

const SCREENS: Record<string, () => JSX.Element> = {
  nondvahi: S01Nondvahi,
  bhogolik: S02Bhogolik,
  shikshan: S03Shikshan,
  aarogya: S04Aarogya,
  suvidha: S05Suvidha,
  pani: S06Pani,
  aawas: S07Aawas,
  samitya: S08Samitya,
  bachatgat: S09Bachatgat,
  assk: S10Assk,
  karvasuli: S11KarVasuli,
};

export default function App() {
  return isCloud ? <CloudApp /> : <DemoApp />;
}

/** Real app: Supabase session → officer profile → load that village's data. */
function CloudApp() {
  const [auth, setAuth] = useState<Auth | null>(null);
  const [phase, setPhase] = useState<"checking" | "loading" | "ready" | "login" | "error">("checking");
  const [err, setErr] = useState("");
  const [active, setActive] = useState("nondvahi");

  async function enter(name: string, village: string) {
    setPhase("loading");
    try {
      await loadVillage(village);
      setAuth({ name, village });
      setPhase("ready");
    } catch (e: any) {
      setErr(e?.message ?? String(e));
      setPhase("error");
    }
  }

  useEffect(() => {
    (async () => {
      const { data } = await supabase!.auth.getSession();
      if (!data.session) return setPhase("login");
      try {
        const p = await fetchProfile();
        if (p) return enter(p.name, p.village);
      } catch {
        /* fall through to login */
      }
      setPhase("login");
    })();
    const { data: sub } = supabase!.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") {
        unloadVillage();
        setAuth(null);
        setPhase("login");
      }
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  async function logout() {
    await flush();
    await supabase!.auth.signOut();
  }

  if (phase === "checking" || phase === "loading") {
    return (
      <div className="min-h-screen bg-canvas grid place-items-center text-ink-500">
        <div className="flex items-center gap-2 text-sm">
          <Loader2 className="h-5 w-5 animate-spin text-brand-600" />
          {phase === "loading" ? "गावाची माहिती आणत आहे…" : "तपासत आहे…"}
        </div>
      </div>
    );
  }
  if (phase === "error") {
    return (
      <div className="min-h-screen bg-canvas grid place-items-center px-4">
        <div className="card p-6 max-w-md text-center">
          <p className="text-red-600 text-sm mb-4">डेटाबेसशी जोडणी झाली नाही: {err}</p>
          <button className="btn-primary" onClick={() => location.reload()}>पुन्हा प्रयत्न करा</button>
        </div>
      </div>
    );
  }
  if (phase === "login" || !auth) return <Login onLogin={enter} />;

  const Screen = SCREENS[active] ?? S01Nondvahi;
  return (
    <AppShell active={active} onNavigate={setActive} official={auth.name} village={auth.village} onLogout={logout}>
      <Screen />
    </AppShell>
  );
}

/** Original browser-only demo (used when Supabase env vars are not set). */
function DemoApp() {
  const [auth, setAuth] = useState<Auth | null>(() => {
    try {
      const raw = localStorage.getItem(AUTH_KEY);
      return raw ? (JSON.parse(raw) as Auth) : null;
    } catch {
      return null;
    }
  });
  const [active, setActive] = useState("nondvahi");

  useEffect(() => {
    if (auth) localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
    else localStorage.removeItem(AUTH_KEY);
  }, [auth]);

  if (!auth) {
    return <Login onLogin={(name, village) => setAuth({ name, village })} />;
  }

  const Screen = SCREENS[active] ?? S01Nondvahi;

  return (
    <AppShell
      active={active}
      onNavigate={setActive}
      official={auth.name}
      village={auth.village}
      onLogout={() => setAuth(null)}
    >
      <Screen />
    </AppShell>
  );
}
