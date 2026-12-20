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
