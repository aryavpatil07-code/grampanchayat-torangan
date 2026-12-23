import React, { useState } from "react";
import { Landmark, User, Fingerprint, Lock, Eye, EyeOff, MapPin, LogIn, Mail, Loader2 } from "lucide-react";
import { VILLAGES } from "../lib/seed";
import { isCloud, supabase, fetchProfile } from "../lib/supabase";

export function Login({ onLogin }: { onLogin: (name: string, village: string) => void }) {
  return isCloud ? <CloudLogin onLogin={onLogin} /> : <DemoLogin onLogin={onLogin} />;
}

/** Real login: Supabase email + password. Name & village come from the officer's profile. */
function CloudLogin({ onLogin }: { onLogin: (name: string, village: string) => void }) {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !pw) {
      setErr("कृपया ईमेल व पासवर्ड भरा.");
      return;
    }
    setBusy(true);
    setErr("");
    const { error } = await supabase!.auth.signInWithPassword({ email: email.trim(), password: pw });
    if (error) {
      setBusy(false);
      setErr("लॉगिन अयशस्वी: ईमेल किंवा पासवर्ड चुकीचा आहे.");
      return;
    }
    try {
      const p = await fetchProfile();
      if (!p) {
        await supabase!.auth.signOut();
        setBusy(false);
        setErr("या खात्यासाठी अधिकारी प्रोफाइल (गाव) नोंदवलेले नाही. प्रशासकाशी संपर्क साधा.");
        return;
      }
      onLogin(p.name, p.village);
    } catch (e: any) {
      setBusy(false);
      setErr("प्रोफाइल आणता आले नाही: " + (e?.message ?? ""));
    }
  }

  return (
    <div className="min-h-screen bg-canvas flex flex-col items-center px-4 py-10">
      <div className="flex flex-col items-center text-center mt-6 mb-7">
        <div className="h-12 w-12 rounded-2xl bg-brand-700 text-white grid place-items-center shadow-sm">
          <Landmark className="h-6 w-6" />
        </div>
        <h1 className="mt-4 text-[28px] font-bold text-brand-800">ग्रामपंचायत तोरंगण लॉगिन</h1>
        <p className="mt-1 text-sm text-ink-500">गाव माहिती व्यवस्थापन प्रणाली — अधिकृत प्रवेश</p>
      </div>
      <div className="card w-full max-w-[448px] p-7">
        <h2 className="text-lg font-semibold text-ink-900 mb-5">लॉगिन</h2>
        <form onSubmit={submit} className="space-y-4">
          <Field label="ईमेल" icon={<Mail className="h-[18px] w-[18px]" />}>
            <input
              className="input pl-10"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="officer@example.com"
            />
          </Field>
          <Field label="पासवर्ड" icon={<Lock className="h-[18px] w-[18px]" />}>
            <input
              className="input pl-10 pr-10"
              type={showPw ? "text" : "password"}
              autoComplete="current-password"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              placeholder="पासवर्ड प्रविष्ट करा"
            />
            <button
              type="button"
              onClick={() => setShowPw((s) => !s)}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-ink-400 hover:text-ink-600"
              title="पासवर्ड दाखवा किंवा लपवा"
            >
              {showPw ? <EyeOff className="h-[18px] w-[18px]" /> : <Eye className="h-[18px] w-[18px]" />}
            </button>
          </Field>
          {err && <p className="text-[13px] text-red-600">{err}</p>}
          <button type="submit" disabled={busy} className="btn-primary w-full !py-2.5 mt-1 disabled:opacity-60">
            {busy ? <Loader2 className="h-[18px] w-[18px] animate-spin" /> : <LogIn className="h-[18px] w-[18px]" />} प्रवेश करा
          </button>
        </form>
      </div>
      <p className="mt-6 text-[12px] text-ink-400 text-center max-w-sm">
        सर्व माहिती सुरक्षित डेटाबेसमध्ये जतन होते. तुमचे गाव तुमच्या खात्याशी जोडलेले आहे.
      </p>
    </div>
  );
}

function DemoLogin({ onLogin }: { onLogin: (name: string, village: string) => void }) {
  const [name, setName] = useState("श्री. राजेंद्र पाटील");
  const [userId, setUserId] = useState("gp-torangan");
  const [pw, setPw] = useState("torangan@2026");
  const [village, setVillage] = useState<string>("तोरंगण");
  const [showPw, setShowPw] = useState(false);
  const [err, setErr] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !userId.trim() || !pw.trim() || !village) {
      setErr("कृपया सर्व माहिती भरा व गाव निवडा.");
      return;
    }
    onLogin(name.trim(), village);
  }

  return (
    <div className="min-h-screen bg-canvas flex flex-col items-center px-4 py-10">
      {/* Header */}
      <div className="flex flex-col items-center text-center mt-6 mb-7">
        <div className="h-12 w-12 rounded-2xl bg-brand-700 text-white grid place-items-center shadow-sm">
          <Landmark className="h-6 w-6" />
        </div>
        <h1 className="mt-4 text-[28px] font-bold text-brand-800">ग्रामपंचायत तोरंगण लॉगिन</h1>
        <p className="mt-1 text-sm text-ink-500">गाव माहिती व्यवस्थापन प्रणाली — अधिकृत प्रवेश</p>
      </div>

      {/* Card */}
      <div className="card w-full max-w-[448px] p-7">
        <h2 className="text-lg font-semibold text-ink-900 mb-5">लॉगिन</h2>
        <form onSubmit={submit} className="space-y-4">
          <Field label="ग्रामपंचायत अधिकाऱ्याचे नाव" icon={<User className="h-[18px] w-[18px]" />}>
            <input
              className="input pl-10"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="अधिकाऱ्याचे पूर्ण नाव प्रविष्ट करा"
            />
          </Field>

          <Field label="युजर आयडी" icon={<Fingerprint className="h-[18px] w-[18px]" />}>
            <input
              className="input pl-10"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              placeholder="युजर आयडी प्रविष्ट करा"
            />
          </Field>

          <Field label="पासवर्ड" icon={<Lock className="h-[18px] w-[18px]" />}>
            <input
              className="input pl-10 pr-10"
              type={showPw ? "text" : "password"}
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              placeholder="पासवर्ड प्रविष्ट करा"
            />
            <button
              type="button"
              onClick={() => setShowPw((s) => !s)}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-ink-400 hover:text-ink-600"
              title="पासवर्ड दाखवा किंवा लपवा"
            >
              {showPw ? <EyeOff className="h-[18px] w-[18px]" /> : <Eye className="h-[18px] w-[18px]" />}
            </button>
          </Field>

          <Field label="गाव निवडा" icon={<MapPin className="h-[18px] w-[18px]" />}>
            <select
              className="input pl-10 cursor-pointer"
              value={village}
              onChange={(e) => setVillage(e.target.value)}
            >
              <option value="">-- गाव निवडा --</option>
              {VILLAGES.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </Field>

          {err && <p className="text-[13px] text-red-600">{err}</p>}

          <button type="submit" className="btn-primary w-full !py-2.5 mt-1">
            <LogIn className="h-[18px] w-[18px]" /> प्रवेश करा
          </button>
        </form>
      </div>

      <p className="mt-6 text-[12px] text-ink-400 text-center max-w-sm">
        नमुना प्रवेश: कोणतेही नाव/आयडी/पासवर्ड चालेल. सर्व माहिती फक्त याच ब्राउझरमध्ये साठवली जाते.
      </p>
    </div>
  );
}

function Field({
  label,
  icon,
  children,
}: {
  label: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="label">{label}</label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400">{icon}</span>
        {children}
      </div>
    </div>
  );
}
