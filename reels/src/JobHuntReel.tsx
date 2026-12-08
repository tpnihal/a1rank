import React from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { brand } from "./brand";
import { body, display } from "./fonts";

/* Job-seeker reel (Dec 8 2026): "connect Indeed + Gmail to Claude". Honest claims only: Claude finds jobs,
   writes cover letters and drafts replies; the viewer presses apply and approves sends. Platform names as plain text, no logos. */
const FPS = 30;
const f = (s: number) => Math.round(s * FPS);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const up = (fr: number, at: number, damping = 15) => spring({ frame: fr - at, fps: FPS, config: { damping, stiffness: 190 } });
const typed = (text: string, fr: number, at: number, cps = 38) => text.slice(0, Math.max(0, Math.floor(((fr - at) / FPS) * cps)));

const T = { hook: 0, pain: 4.8, indeed: 8.5, letter: 14.5, gmail: 18.6, cta: 23.5, outro: 29.2, end: 31.2 };
export const jobHuntDuration = f(T.end);

const Sfx: React.FC<{ name: string; at: number; volume?: number }> = ({ name, at, volume = 0.3 }) => (
  <Sequence from={f(at)} layout="none"><Audio src={staticFile(`sfx-soft/${name}.mp3`)} volume={volume * 0.32} /></Sequence>
);
const Vo: React.FC<{ n: number; at: number }> = ({ n, at }) => (
  <Sequence from={f(at)} layout="none"><Audio src={staticFile(`vo/job-l${n}.mp3`)} volume={1.25} /></Sequence>
);
const Scene: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => (
  <Sequence from={f(from)} durationInFrames={f(to) - f(from)}>{children}</Sequence>
);
const Clip: React.FC<{ src: string; startFrom?: number; rate?: number; origin?: string }> = ({ src, startFrom = 0, rate = 1, origin = "50% 35%" }) => {
  const fr = useCurrentFrame();
  return <OffthreadVideo src={staticFile(`video/${src}`)} startFrom={f(startFrom)} playbackRate={rate} muted style={{ width: "100%", height: "100%", objectFit: "cover", transformOrigin: origin, transform: `scale(${1.04 + fr * 0.0007})` }} />;
};
const Shade: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.5) 0%, rgba(0,0,0,.08) 30%, rgba(0,0,0,0) 48%, rgba(0,0,0,.78) 74%, rgba(0,0,0,.88) 100%)" }} />
);

/* small line + big Anton punch word */
const Punch: React.FC<{ small: string; big: string; tail?: string; at?: number; bigAt: number; top?: number; dark?: boolean; size?: number }> = ({ small, big, tail, at = 0, bigAt, top = 1120, dark, size = 150 }) => {
  const fr = useCurrentFrame();
  const a = up(fr, at);
  const b = up(fr, bigAt, 11);
  const shake = fr >= bigAt && fr < bigAt + 6 ? Math.sin(fr * 3.1) * (6 - (fr - bigAt)) * 1.6 : 0;
  const color = dark ? brand.ink : "#fff";
  const shadow = dark ? "none" : "0 4px 26px rgba(0,0,0,.8)";
  return (
    <div style={{ position: "absolute", left: 80, right: 80, top, textAlign: "center", transform: `translateX(${shake}px)` }}>
      <div style={{ fontFamily: body, fontWeight: 600, fontSize: 54, color, textShadow: shadow, opacity: Math.min(1, a * 1.6), transform: `translateY(${(1 - a) * 20}px)` }}>{small}</div>
      <div style={{ fontFamily: display, fontSize: size, lineHeight: 1.05, letterSpacing: 1, textTransform: "uppercase", color: brand.coral, textShadow: dark ? "none" : "0 6px 30px rgba(0,0,0,.65)", opacity: Math.min(1, b * 1.8), transform: `scale(${1.5 - b * 0.5})` }}>{big}</div>
      {tail ? <div style={{ fontFamily: body, fontWeight: 600, fontSize: 50, color, textShadow: shadow, marginTop: 4, opacity: Math.min(1, up(fr, bigAt + 14) * 1.6) }}>{tail}</div> : null}
    </div>
  );
};

/* 1. Hook: he wakes up, phone notifications stack in */
const NOTES: [string, string, number][] = [["12 matching jobs found", "Ranked for your profile", 1.25], ["5 cover letters ready", "One for each top job", 2.2], ["3 recruiter replies drafted", "Waiting for your approval", 3.2]];
const Hook: React.FC = () => {
  const fr = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Clip src="job-morning.mp4" startFrom={0.3} />
      <Shade />
      <div style={{ position: "absolute", left: 90, right: 90, top: 230, display: "flex", flexDirection: "column", gap: 18 }}>
        {NOTES.map(([t, s, at]) => {
          const p = up(fr, f(at), 13);
          return (
            <div key={t} style={{ opacity: Math.min(1, p * 1.7), transform: `translateY(${(1 - p) * -40}px) scale(${0.9 + p * 0.1})`, background: "rgba(255,255,255,.95)", borderRadius: 30, padding: "22px 28px", display: "flex", alignItems: "center", gap: 22, boxShadow: "0 20px 60px rgba(0,0,0,.45)" }}>
              <div style={{ width: 68, height: 68, borderRadius: 20, background: brand.gradient, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width={36} height={36} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
              </div>
              <div style={{ fontFamily: body }}>
                <div style={{ fontWeight: 700, fontSize: 40, color: brand.ink, letterSpacing: -0.5 }}>{t}</div>
                <div style={{ fontWeight: 500, fontSize: 28, color: "#7b8394" }}>{s}</div>
              </div>
            </div>
          );
        })}
      </div>
      <Punch small="I woke up. Claude had already" big="Found my jobs" at={0} bigAt={f(0.55)} top={1140} size={150} />
    </AbsoluteFill>
  );
};

/* 2. Pain: tired job seeker at night */
const PAIN: [string, number, number, number][] = [["Applied. No reply.", 0.5, 110, -3], ["Applied. No reply.", 1.1, 400, 2], ["87 applications sent", 1.75, 200, -1]];
const Pain: React.FC = () => {
  const fr = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Clip src="job-night.mp4" startFrom={1.2} origin="55% 30%" />
      <Shade />
      {PAIN.map(([t, at, left, rot], k) => {
        const p = up(fr, f(at), 12);
        return <div key={k} style={{ position: "absolute", left, top: 240 + k * 120, opacity: Math.min(1, p * 1.7) * 0.96, transform: `rotate(${rot}deg) scale(${0.8 + p * 0.2})`, background: "rgba(22,22,26,.88)", border: "2px solid rgba(255,255,255,.18)", color: "#fff", fontFamily: body, fontWeight: 600, fontSize: 40, padding: "16px 30px", borderRadius: 50 }}>{t}</div>;
      })}
      <Punch small="Tired of" big="Job hunting?" tail="Watch this." at={4} bigAt={f(0.75)} top={1130} size={150} />
    </AbsoluteFill>
  );
};

/* shared light UI frame */
const Paper: React.FC<{ step: string; title: React.ReactNode; children: React.ReactNode }> = ({ step, title, children }) => {
  const fr = useCurrentFrame();
  const a = up(fr, 1);
  return (
    <AbsoluteFill style={{ background: brand.paper }}>
      <AbsoluteFill style={{ background: "radial-gradient(900px 700px at 80% 0%, rgba(240,70,81,.14), transparent 70%)" }} />
      <div style={{ position: "absolute", left: 90, right: 90, top: 210, opacity: Math.min(1, a * 1.6), transform: `translateY(${(1 - a) * 30}px)` }}>
        <div style={{ display: "inline-block", background: brand.gradient, color: "#fff", fontFamily: body, fontWeight: 700, fontSize: 32, letterSpacing: 3, padding: "10px 26px", borderRadius: 40 }}>{step}</div>
        <div style={{ fontFamily: display, fontSize: 104, lineHeight: 1.08, color: brand.ink, textTransform: "uppercase", marginTop: 20 }}>{title}</div>
      </div>
      {children}
    </AbsoluteFill>
  );
};
const card: React.CSSProperties = { background: "#fff", borderRadius: 32, boxShadow: "0 24px 70px rgba(22,22,26,.13)", fontFamily: body };
const Cursor: React.FC<{ x: number; y: number; at: number }> = ({ x, y, at }) => {
  const fr = useCurrentFrame();
  const p = up(fr, at - 10, 18);
  const tap = fr >= at && fr < at + 5 ? 0.86 : 1;
  return (
    <div style={{ position: "absolute", left: x + (1 - p) * 160, top: y + (1 - p) * 220, opacity: Math.min(1, p * 2), transform: `scale(${tap})` }}>
      <div style={{ width: 70, height: 70, borderRadius: "50%", background: "rgba(22,22,26,.22)", border: "4px solid rgba(255,255,255,.9)", boxShadow: "0 8px 24px rgba(0,0,0,.25)" }} />
    </div>
  );
};

/* 3. Connect Indeed: toggle, then ranked job cards (fictional sample jobs) */
const JOBS: [string, string, string, string, number][] = [
  ["Sales Executive", "Dubai · Full time", "92% match", "Fits your 3 years in retail sales", 2.5],
  ["Customer Service Agent", "Sharjah · Full time", "88% match", "Your Arabic + English is a plus", 3.3],
  ["Admin Assistant", "Abu Dhabi · Full time", "81% match", "Matches your MS Office skills", 4.1],
];
const Indeed: React.FC = () => {
  const fr = useCurrentFrame();
  const on = up(fr, f(0.9), 14);
  const c = up(fr, 6);
  return (
    <Paper step="STEP 1" title={<>Connect <span style={{ color: brand.coral }}>Indeed</span> to Claude</>}>
      <div style={{ ...card, position: "absolute", left: 90, right: 90, top: 560, padding: "30px 36px", display: "flex", alignItems: "center", justifyContent: "space-between", opacity: Math.min(1, c * 1.6), transform: `translateY(${(1 - c) * 40}px)` }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: 46, color: brand.ink }}>Indeed</div>
          <div style={{ fontWeight: 500, fontSize: 30, color: on > 0.5 ? "#1FAF54" : "#7b8394" }}>{on > 0.5 ? "Connected" : "Connector · tap to add"}</div>
        </div>
        <div style={{ width: 130, height: 70, borderRadius: 40, background: on > 0.5 ? "#1FAF54" : "#d5d8de", position: "relative" }}>
          <div style={{ position: "absolute", top: 7, left: 7 + on * 60, width: 56, height: 56, borderRadius: "50%", background: "#fff", boxShadow: "0 3px 10px rgba(0,0,0,.25)" }} />
        </div>
      </div>
      <Cursor x={850} y={600} at={f(0.9)} />
      {JOBS.map(([t, loc, m, why, at], k) => {
        const p = up(fr, f(at), 14);
        return (
          <div key={t} style={{ ...card, position: "absolute", left: 90, right: 90, top: 760 + k * 250, padding: "28px 36px", opacity: Math.min(1, p * 1.7), transform: `translateX(${(1 - p) * 220}px)`, borderLeft: `10px solid ${k === 0 ? brand.coral : "#e8eaee"}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontWeight: 700, fontSize: 44, color: brand.ink, letterSpacing: -0.5 }}>{t}</div>
              <div style={{ background: k === 0 ? brand.gradient : "#f1f2f5", color: k === 0 ? "#fff" : brand.ink, fontWeight: 700, fontSize: 30, padding: "8px 20px", borderRadius: 30, whiteSpace: "nowrap" }}>{m}</div>
            </div>
            <div style={{ fontWeight: 500, fontSize: 30, color: "#7b8394", marginTop: 4 }}>{loc}</div>
            <div style={{ fontWeight: 600, fontSize: 31, color: brand.pink, marginTop: 12 }}>{why}</div>
          </div>
        );
      })}
    </Paper>
  );
};

/* 4. Cover letter types itself, then the viewer presses apply */
const LETTER = "Dear Hiring Manager,\n\nI am excited to apply for the Sales Executive role. In three years of retail sales in Dubai I grew repeat customers by building real relationships, and I would love to bring that energy to your team.";
const Letter: React.FC = () => {
  const fr = useCurrentFrame();
  const c = up(fr, 4);
  const b = up(fr, f(2.2), 13);
  const tapAt = f(3.0);
  const txt = typed(LETTER, fr, 8, 95);
  return (
    <Paper step="STEP 2" title={<>A <span style={{ color: brand.coral }}>cover letter</span> for each job</>}>
      <div style={{ ...card, position: "absolute", left: 90, right: 90, top: 640, height: 560, padding: "40px 44px", opacity: Math.min(1, c * 1.6), transform: `translateY(${(1 - c) * 40}px)` }}>
        <div style={{ fontWeight: 700, fontSize: 30, color: "#7b8394", letterSpacing: 2 }}>COVER LETTER · SALES EXECUTIVE</div>
        <div style={{ fontWeight: 500, fontSize: 37, lineHeight: 1.42, color: brand.ink, marginTop: 20, whiteSpace: "pre-wrap" }}>{txt}<span style={{ opacity: fr % 16 < 8 ? 1 : 0, color: brand.coral }}>|</span></div>
      </div>
      <div style={{ position: "absolute", left: 90, right: 90, top: 1250, opacity: Math.min(1, b * 1.7), transform: `scale(${0.9 + b * 0.1})` }}>
        <div style={{ background: fr >= tapAt ? "#1FAF54" : brand.gradient, color: "#fff", fontFamily: body, fontWeight: 700, fontSize: 48, textAlign: "center", padding: "28px 0", borderRadius: 60, boxShadow: "0 18px 50px rgba(240,70,81,.3)" }}>{fr >= tapAt ? "Applied by you ✓" : "Open link and apply"}</div>
        <div style={{ fontFamily: body, fontWeight: 600, fontSize: 34, color: "#5c6370", textAlign: "center", marginTop: 22 }}>You press apply. You stay in control.</div>
      </div>
      <Cursor x={780} y={1270} at={tapAt} />
    </Paper>
  );
};

/* 5. Gmail: recruiter email, drafted reply, approve */
const REPLY = "Thank you for the invitation. I am available on Thursday at 10 am and look forward to speaking with you.";
const Gmail: React.FC = () => {
  const fr = useCurrentFrame();
  const c = up(fr, 5);
  const d = up(fr, f(1.5), 14);
  const tapAt = f(3.75);
  return (
    <Paper step="STEP 3" title={<>Connect <span style={{ color: brand.coral }}>Gmail</span> for replies</>}>
      <div style={{ ...card, position: "absolute", left: 90, right: 90, top: 600, padding: "30px 36px", opacity: Math.min(1, c * 1.6), transform: `translateY(${(1 - c) * 40}px)` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 70, height: 70, borderRadius: "50%", background: "#e8eaee", fontWeight: 700, fontSize: 34, color: brand.ink, display: "flex", alignItems: "center", justifyContent: "center" }}>R</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 38, color: brand.ink }}>Recruiter</div>
            <div style={{ fontWeight: 500, fontSize: 28, color: "#7b8394" }}>Interview invitation · Sales Executive</div>
          </div>
        </div>
        <div style={{ fontWeight: 500, fontSize: 33, color: "#444a55", marginTop: 18, lineHeight: 1.4 }}>Hi, we liked your profile. Are you free for a call this week?</div>
      </div>
      <div style={{ ...card, position: "absolute", left: 150, right: 90, top: 910, padding: "30px 36px", border: `3px solid ${brand.coral}`, opacity: Math.min(1, d * 1.6), transform: `translateY(${(1 - d) * 50}px)` }}>
        <div style={{ fontWeight: 700, fontSize: 28, color: brand.coral, letterSpacing: 2 }}>REPLY DRAFTED BY CLAUDE</div>
        <div style={{ fontWeight: 500, fontSize: 35, color: brand.ink, marginTop: 12, lineHeight: 1.4, minHeight: 150 }}>{typed(REPLY, fr, f(1.7), 60)}</div>
        <div style={{ display: "flex", gap: 18, marginTop: 20 }}>
          <div style={{ background: fr >= tapAt ? "#1FAF54" : brand.gradient, color: "#fff", fontWeight: 700, fontSize: 36, padding: "16px 36px", borderRadius: 50 }}>{fr >= tapAt ? "Sent ✓" : "Approve and send"}</div>
          <div style={{ background: "#f1f2f5", color: brand.ink, fontWeight: 600, fontSize: 36, padding: "16px 36px", borderRadius: 50 }}>Edit</div>
        </div>
      </div>
      <Cursor x={300} y={1235} at={tapAt} />
    </Paper>
  );
};

/* 6. CTA: follow, comment JOB, share */
const Cta: React.FC = () => {
  const fr = useCurrentFrame();
  const a = up(fr, 2);
  const b = up(fr, f(1.0), 12);
  const g = up(fr, f(2.4));
  const s = up(fr, f(3.9));
  const word = typed("JOB", fr, f(1.25), 9);
  return (
    <AbsoluteFill style={{ background: brand.black }}>
      <AbsoluteFill style={{ background: "radial-gradient(1000px 900px at 50% 30%, rgba(236,37,99,.3), transparent 70%)" }} />
      <div style={{ position: "absolute", left: 80, right: 80, top: 250, textAlign: "center", opacity: Math.min(1, a * 1.6), transform: `translateY(${(1 - a) * 30}px)` }}>
        <div style={{ fontFamily: body, fontWeight: 600, fontSize: 56, color: "#fff" }}>Follow</div>
        <div style={{ fontFamily: display, fontSize: 150, color: brand.coral, lineHeight: 1.1 }}>A1 RANK</div>
      </div>
      <div style={{ position: "absolute", left: 100, right: 100, top: 640, opacity: Math.min(1, b * 1.7), transform: `scale(${0.85 + b * 0.15})`, background: "#fff", borderRadius: 60, padding: "34px 44px", display: "flex", alignItems: "center", gap: 26, boxShadow: "0 30px 90px rgba(0,0,0,.5)" }}>
        <div style={{ width: 84, height: 84, borderRadius: "50%", background: "#e8eaee", flexShrink: 0 }} />
        <div style={{ fontFamily: body, fontWeight: 500, fontSize: 40, color: "#7b8394" }}>Comment</div>
        <div style={{ fontFamily: display, fontSize: 110, lineHeight: 1, color: brand.ink, letterSpacing: 4 }}>{word}<span style={{ opacity: fr % 16 < 8 ? 1 : 0, color: brand.coral }}>|</span></div>
      </div>
      <div style={{ position: "absolute", left: 80, right: 80, top: 900, textAlign: "center", fontFamily: body, fontWeight: 600, fontSize: 56, lineHeight: 1.25, color: "#fff", opacity: Math.min(1, g * 1.6), transform: `translateY(${(1 - g) * 30}px)` }}>and I&rsquo;ll DM you the<br /><span style={{ color: brand.coral, fontWeight: 800 }}>full free guide</span></div>
      <div style={{ position: "absolute", left: 110, right: 110, top: 1150, textAlign: "center", opacity: Math.min(1, s * 1.6), transform: `translateY(${(1 - s) * 30}px)`, border: "2px solid rgba(255,255,255,.25)", borderRadius: 40, padding: "30px 30px", fontFamily: body, fontWeight: 600, fontSize: 44, lineHeight: 1.3, color: "#fff" }}>Share this with a friend<br />who&rsquo;s job hunting</div>
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => {
  const fr = useCurrentFrame();
  const p = up(fr, 3, 13);
  return (
    <AbsoluteFill style={{ background: brand.black, alignItems: "center", justifyContent: "center", opacity: interpolate(fr, [0, 6], [0, 1], clamp) }}>
      <Img src={staticFile("logo-mark.svg")} style={{ width: 300, opacity: Math.min(1, p * 1.5), transform: `scale(${0.7 + p * 0.3})` }} />
      <div style={{ marginTop: 40, fontFamily: display, fontSize: 96, letterSpacing: 4, color: "#fff", opacity: Math.min(1, up(fr, 9) * 1.5) }}>@A1RANK.CO</div>
      <div style={{ marginTop: 14, fontFamily: body, fontWeight: 600, fontSize: 46, color: brand.coral, opacity: Math.min(1, up(fr, 14) * 1.5) }}>www.a1rank.com</div>
    </AbsoluteFill>
  );
};

export const JobHuntReel: React.FC = () => {
  const total = jobHuntDuration;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Scene from={T.hook} to={T.pain}><Hook /></Scene>
      <Scene from={T.pain} to={T.indeed}><Pain /></Scene>
      <Scene from={T.indeed} to={T.letter}><Indeed /></Scene>
      <Scene from={T.letter} to={T.gmail}><Letter /></Scene>
      <Scene from={T.gmail} to={T.cta}><Gmail /></Scene>
      <Scene from={T.cta} to={T.outro}><Cta /></Scene>
      <Scene from={T.outro} to={T.end}><Outro /></Scene>

      <Vo n={1} at={0.15} /><Vo n={2} at={T.pain + 0.15} /><Vo n={3} at={T.indeed + 0.15} />
      <Vo n={4} at={T.letter + 0.15} /><Vo n={5} at={T.gmail + 0.15} /><Vo n={6} at={T.cta + 0.15} />

      <Sfx name="impact" at={0.55} volume={0.45} />
      {NOTES.map(([t, , at]) => <Sfx key={t} name="notify" at={at} volume={0.35} />)}
      <Sfx name="whoosh" at={T.pain - 0.05} />
      {PAIN.map(([, at], k) => <Sfx key={k} name="pop" at={T.pain + at} volume={0.25} />)}
      <Sfx name="impact" at={T.pain + 0.75} volume={0.35} />
      <Sfx name="swoosh" at={T.indeed - 0.05} />
      <Sfx name="tick" at={T.indeed + 0.9} volume={0.4} />
      {JOBS.map((j) => <Sfx key={j[0]} name="whoosh" at={T.indeed + j[4]} volume={0.22} />)}
      <Sfx name="swoosh" at={T.letter - 0.05} />
      <Sfx name="type" at={T.letter + 0.3} volume={0.25} />
      <Sfx name="tick" at={T.letter + 3.0} volume={0.4} />
      <Sfx name="swoosh" at={T.gmail - 0.05} />
      <Sfx name="notify" at={T.gmail + 0.2} volume={0.3} />
      <Sfx name="type" at={T.gmail + 1.7} volume={0.25} />
      <Sfx name="tick" at={T.gmail + 3.75} volume={0.4} />
      <Sfx name="whoosh" at={T.cta - 0.05} />
      <Sfx name="pop" at={T.cta + 1.0} />
      <Sfx name="type" at={T.cta + 1.25} volume={0.3} />
      <Sfx name="pop" at={T.cta + 3.9} volume={0.25} />
      <Sfx name="logo" at={T.outro - 0.25} volume={0.4} />
      <Audio src={staticFile("music/job-lofi-becoming-light.mp3")} volume={(x) => interpolate(x, [0, 20, total - 40, total], [0, 0.06, 0.06, 0], clamp)} />
    </AbsoluteFill>
  );
};
