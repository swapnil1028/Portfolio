import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  CloudRain,
  FileCheck2,
  GitBranch,
  Lock,
  Mic,
  RefreshCw,
  ScanFace,
  ShieldCheck,
  Sparkles,
  TrainFront,
  Unlock,
} from 'lucide-react';

function VoiceVisual() {
  const [lang, setLang] = useState('EN');
  const samples = {
    EN: {
      transcript: '"Retrieve placement guidelines from dataset"',
      rag: 'FAISS Top-3 Chunks · cosine 0.91',
      tts: 'ElevenLabs Turbo v2.5 · Streaming',
    },
    HI: {
      transcript: '"कॉलेज काउंसलिंग की प्रक्रिया समझाएँ"',
      rag: 'Cohere Multilingual v3 · cosine 0.89',
      tts: 'ElevenLabs Multilingual · Streaming',
    },
    MR: {
      transcript: '"प्रवेश प्रक्रियेची माहिती सांगा"',
      rag: 'FAISS Vector Index · cosine 0.88',
      tts: 'WebSocket Chunked Audio · Active',
    },
  };

  return (
    <div className="bg-[#141413] text-[#F4F1EA] p-6 sm:p-8 border border-[#141413] relative overflow-hidden">
      <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#F4F1EA]/15">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#F4F1EA]/70">
          <Mic className="w-3.5 h-3.5 text-[#D94E28]" />
          <span>WebSocket Voice Stream</span>
        </div>
        <div className="flex items-center gap-1">
          {['EN', 'HI', 'MR'].map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setLang(code)}
              className={`px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider border transition-colors ${
                lang === code
                  ? 'bg-[#D94E28] border-[#D94E28] text-[#F4F1EA]'
                  : 'border-[#F4F1EA]/20 text-[#F4F1EA]/65 hover:text-[#F4F1EA]'
              }`}
            >
              {code}
            </button>
          ))}
        </div>
      </div>

      {/* Waveform Bars */}
      <div className="flex items-center justify-center gap-1.5 h-20 mb-6 px-4 bg-[#1D1D1B] border border-[#F4F1EA]/10">
        {[28, 52, 76, 42, 88, 64, 92, 48, 70, 36, 82, 58, 44, 68, 30].map((h, i) => (
          <motion.span
            key={i}
            animate={{
              height: [`${h * 0.45}%`, `${h}%`, `${h * 0.55}%`],
            }}
            transition={{
              duration: 1.4 + (i % 4) * 0.25,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className={`w-1.5 rounded-full ${
              i % 3 === 0 ? 'bg-[#D94E28]' : 'bg-[#F4F1EA]/75'
            }`}
          />
        ))}
      </div>

      {/* 3-Stage Pipeline Flow */}
      <div className="space-y-2.5 font-mono text-xs">
        <div className="p-3 border border-[#F4F1EA]/12 bg-[#1B1B19] flex items-center justify-between gap-2">
          <span className="text-[#8C8880]">01 · WHISPER STT</span>
          <span className="text-[#F4F1EA] truncate">{samples[lang].transcript}</span>
        </div>
        <div className="p-3 border border-[#F4F1EA]/12 bg-[#1B1B19] flex items-center justify-between gap-2">
          <span className="text-[#8C8880]">02 · FAISS RAG</span>
          <span className="text-[#D94E28]">{samples[lang].rag}</span>
        </div>
        <div className="p-3 border border-[#F4F1EA]/12 bg-[#1B1B19] flex items-center justify-between gap-2">
          <span className="text-[#8C8880]">03 · ELEVENLABS TTS</span>
          <span className="text-[#F4F1EA]/90">{samples[lang].tts}</span>
        </div>
      </div>
    </div>
  );
}

function DeepfakeVisual() {
  const [stream, setStream] = useState('spatial');

  return (
    <div className="bg-[#141413] text-[#F4F1EA] p-6 sm:p-8 border border-[#141413]">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-[#F4F1EA]/15">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#F4F1EA]/70">
          <ScanFace className="w-3.5 h-3.5 text-[#D94E28]" />
          <span>Dual-Stream Forensics</span>
        </div>
        <div className="flex items-center gap-1">
          {[
            { id: 'spatial', label: 'Xception / Spatial' },
            { id: 'lipsync', label: 'Lip-Sync Audio' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStream(tab.id)}
              className={`px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider border transition-colors ${
                stream === tab.id
                  ? 'bg-[#D94E28] border-[#D94E28] text-[#F4F1EA]'
                  : 'border-[#F4F1EA]/20 text-[#F4F1EA]/65 hover:text-[#F4F1EA]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* MTCNN Bounding Box Frame */}
      <div className="relative h-44 bg-[#1C1C1A] border border-[#F4F1EA]/12 flex items-center justify-center mb-5 overflow-hidden">
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(244,241,234,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,241,234,0.2) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
          }}
        />
        <div className="relative w-32 h-32 border border-[#D94E28]/80 flex flex-col items-center justify-center">
          <span className="absolute -top-1 -left-1 w-2.5 h-2.5 border-t-2 border-l-2 border-[#D94E28]" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 border-t-2 border-r-2 border-[#D94E28]" />
          <span className="absolute -bottom-1 -left-1 w-2.5 h-2.5 border-b-2 border-l-2 border-[#D94E28]" />
          <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 border-b-2 border-r-2 border-[#D94E28]" />

          {/* Abstract facial landmark nodes */}
          <svg viewBox="0 0 80 80" className="w-20 h-20 stroke-[#F4F1EA]/65 fill-none">
            <ellipse cx="40" cy="38" rx="19" ry="24" strokeWidth="1" strokeDasharray="3 2" />
            <circle cx="32" cy="33" r="2.2" className="fill-[#D94E28] stroke-none" />
            <circle cx="48" cy="33" r="2.2" className="fill-[#D94E28] stroke-none" />
            <path d="M40 35 L40 44" strokeWidth="1" />
            <path
              d="M32 50 Q40 54 48 50"
              strokeWidth="1.5"
              className={stream === 'lipsync' ? 'stroke-[#D94E28]' : 'stroke-[#F4F1EA]/80'}
            />
          </svg>
          <span className="absolute -bottom-6 font-mono text-[10px] tracking-widest text-[#D94E28]">
            MTCNN ROI LOCKED
          </span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 font-mono text-[11px]">
        <div className="p-2.5 border border-[#F4F1EA]/12 bg-[#1B1B19]">
          <div className="text-[#8C8880] text-[10px]">ACCURACY</div>
          <div className="text-base font-semibold text-[#F4F1EA] mt-0.5">~91%</div>
        </div>
        <div className="p-2.5 border border-[#F4F1EA]/12 bg-[#1B1B19]">
          <div className="text-[#8C8880] text-[10px]">BACKBONE</div>
          <div className="text-xs font-medium text-[#F4F1EA] mt-1">
            {stream === 'spatial' ? 'Xception + EffNet-B7' : 'Audio-Lip Sync'}
          </div>
        </div>
        <div className="p-2.5 border border-[#F4F1EA]/12 bg-[#1B1B19]">
          <div className="text-[#8C8880] text-[10px]">VENUE</div>
          <div className="text-xs font-medium text-[#D94E28] mt-1">AITC-2025</div>
        </div>
      </div>
    </div>
  );
}

function MetroVisual() {
  const [safetyMode, setSafetyMode] = useState(true);
  const [weatherMode, setWeatherMode] = useState(false);

  return (
    <div className="bg-[#ECE7DC] text-[#141413] p-6 sm:p-8 border border-[#141413]/25">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-[#141413]/15">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#5C5953]">
          <TrainFront className="w-3.5 h-3.5 text-[#2A6F5E]" />
          <span>Last-Mile Route Matrix</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSafetyMode((v) => !v)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 font-mono text-[10px] uppercase border transition-colors ${
              safetyMode
                ? 'bg-[#2A6F5E] border-[#2A6F5E] text-[#F4F1EA]'
                : 'border-[#141413]/25 text-[#5C5953]'
            }`}
          >
            <ShieldCheck className="w-3 h-3" /> Safety
          </button>
          <button
            type="button"
            onClick={() => setWeatherMode((v) => !v)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 font-mono text-[10px] uppercase border transition-colors ${
              weatherMode
                ? 'bg-[#141413] border-[#141413] text-[#F4F1EA]'
                : 'border-[#141413]/25 text-[#5C5953]'
            }`}
          >
            <CloudRain className="w-3 h-3" /> Weather
          </button>
        </div>
      </div>

      {/* SVG Route Schematic */}
      <div className="bg-[#F4F1EA] border border-[#141413]/15 p-5 mb-4">
        <svg viewBox="0 0 360 110" className="w-full h-28">
          <path
            d={
              weatherMode
                ? 'M 28 75 Q 110 20, 185 52 T 330 34'
                : 'M 28 75 L 155 75 L 235 42 L 330 34'
            }
            fill="none"
            stroke={safetyMode ? '#2A6F5E' : '#141413'}
            strokeWidth="2.5"
            strokeDasharray={weatherMode ? '5 4' : 'none'}
          />
          <circle cx="28" cy="75" r="6" fill="#141413" />
          <circle cx="185" cy={weatherMode ? '52' : '62'} r="5" fill="#D94E28" />
          <circle cx="330" cy="34" r="6" fill="#2A6F5E" />
          <text x="16" y="98" className="fill-[#5C5953] text-[9px] font-mono">
            METRO EXIT
          </text>
          <text x="150" y="98" className="fill-[#5C5953] text-[9px] font-mono">
            SHUTTLE / AUTO
          </text>
          <text x="282" y="18" className="fill-[#141413] text-[9px] font-mono font-bold">
            DESTINATION
          </text>
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-3 font-mono text-[11px]">
        <div className="p-3 bg-[#F4F1EA] border border-[#141413]/12">
          <div className="text-[#8C8880] text-[10px]">ACTIVE PROFILE</div>
          <div className="font-medium mt-0.5">
            {safetyMode ? 'Verified Lit Corridor' : 'Standard Shortest Path'}
          </div>
        </div>
        <div className="p-3 bg-[#F4F1EA] border border-[#141413]/12">
          <div className="text-[#8C8880] text-[10px]">PASS &amp; IMPACT</div>
          <div className="font-medium text-[#2A6F5E] mt-0.5">
            Unified Pass · Green Score
          </div>
        </div>
      </div>
    </div>
  );
}

function EffortVisual() {
  const [mode, setMode] = useState('github');

  const phases =
    mode === 'github'
      ? [
          { name: 'Planning & Design', pct: 22, hrs: '48 hrs' },
          { name: 'Core Development', pct: 56, hrs: '124 hrs' },
          { name: 'Deployment & Testing', pct: 22, hrs: '48 hrs' },
        ]
      : [
          { name: 'Planning & Design', pct: 28, hrs: '64 hrs' },
          { name: 'Core Development', pct: 48, hrs: '110 hrs' },
          { name: 'Deployment & Testing', pct: 24, hrs: '54 hrs' },
        ];

  return (
    <div className="bg-[#141413] text-[#F4F1EA] p-6 sm:p-8 border border-[#141413]">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-[#F4F1EA]/15">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#F4F1EA]/70">
          <GitBranch className="w-3.5 h-3.5 text-[#2563EB]" />
          <span>EffortML Hybrid Engine</span>
        </div>
        <div className="flex items-center gap-1">
          {[
            { id: 'github', label: 'GitHub Scan' },
            { id: 'fp', label: 'Function Points' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id)}
              className={`px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider border transition-colors ${
                mode === tab.id
                  ? 'bg-[#2563EB] border-[#2563EB] text-[#F4F1EA]'
                  : 'border-[#F4F1EA]/20 text-[#F4F1EA]/65 hover:text-[#F4F1EA]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4 mb-6">
        {phases.map((p) => (
          <div key={p.name}>
            <div className="flex justify-between font-mono text-[11px] mb-1.5">
              <span className="text-[#F4F1EA]/85">{p.name}</span>
              <span className="text-[#8C8880]">
                {p.pct}% · {p.hrs}
              </span>
            </div>
            <div className="h-2 bg-[#232320] overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${p.pct}%` }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="h-full bg-[#2563EB]"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="p-3 bg-[#1B1B19] border border-[#F4F1EA]/12 flex items-center justify-between font-mono text-[11px]">
        <span className="inline-flex items-center gap-1.5 text-[#8C8880]">
          <Sparkles className="w-3.5 h-3.5 text-[#2563EB]" />
          MODEL PIPELINE
        </span>
        <span className="text-[#F4F1EA]">Random Forest + COCOMO + Gemini</span>
      </div>
    </div>
  );
}

function ExamVisual() {
  const [seed, setSeed] = useState(0);
  const pools = [
    [
      { sec: 'Sec A · MCQ', diff: 'Easy', marks: '10M' },
      { sec: 'Sec B · Short', diff: 'Medium', marks: '20M' },
      { sec: 'Sec C · Long', diff: 'Hard', marks: '30M' },
    ],
    [
      { sec: 'Sec A · MCQ', diff: 'Medium', marks: '15M' },
      { sec: 'Sec B · Short', diff: 'Easy', marks: '15M' },
      { sec: 'Sec C · Long', diff: 'Hard', marks: '30M' },
    ],
    [
      { sec: 'Sec A · MCQ', diff: 'Easy', marks: '12M' },
      { sec: 'Sec B · Short', diff: 'Hard', marks: '24M' },
      { sec: 'Sec C · Long', diff: 'Medium', marks: '24M' },
    ],
  ];

  const rows = pools[seed % pools.length];

  return (
    <div className="bg-[#ECE7DC] text-[#141413] p-6 sm:p-8 border border-[#141413]/25">
      <div className="flex items-center justify-between gap-2 pb-4 mb-6 border-b border-[#141413]/15">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#5C5953]">
          <FileCheck2 className="w-3.5 h-3.5 text-[#B45309]" />
          <span>Fisher-Yates Paper Blueprint</span>
        </div>
        <button
          type="button"
          onClick={() => setSeed((s) => s + 1)}
          className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#141413] text-[#F4F1EA] font-mono text-[10px] uppercase tracking-wider hover:bg-[#B45309] transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3 h-3" /> Shuffle Pattern
        </button>
      </div>

      <div className="bg-[#F4F1EA] border border-[#141413]/15 divide-y divide-[#141413]/12 mb-4">
        {rows.map((r) => (
          <div
            key={r.sec}
            className="px-4 py-3.5 flex items-center justify-between font-mono text-xs"
          >
            <span className="font-semibold text-[#141413]">{r.sec}</span>
            <span className="px-2 py-0.5 bg-[#ECE7DC] text-[#5C5953] text-[10px] uppercase">
              {r.diff}
            </span>
            <span className="text-[#B45309] font-semibold">{r.marks}</span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between font-mono text-[11px] text-[#5C5953]">
        <span>0 Duplicate Questions</span>
        <span className="text-[#141413] font-medium">jsPDF Ready · 60 Marks</span>
      </div>
    </div>
  );
}

function ForumVisual() {
  const [privatePost, setPrivatePost] = useState(false);

  return (
    <div className="bg-[#141413] text-[#F4F1EA] p-6 sm:p-8 border border-[#141413]">
      <div className="flex items-center justify-between gap-2 pb-4 mb-6 border-b border-[#F4F1EA]/15">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#F4F1EA]/70">
          <Activity className="w-3.5 h-3.5 text-[#D94E28]" />
          <span>ForumHub · MySQL + JWT</span>
        </div>
        <button
          type="button"
          onClick={() => setPrivatePost((v) => !v)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#F4F1EA]/25 font-mono text-[10px] uppercase tracking-wider hover:border-[#D94E28] transition-colors cursor-pointer"
        >
          {privatePost ? (
            <>
              <Lock className="w-3 h-3 text-[#D94E28]" /> Private Post
            </>
          ) : (
            <>
              <Unlock className="w-3 h-3 text-[#F4F1EA]" /> Public Feed
            </>
          )}
        </button>
      </div>

      <div className="p-4 bg-[#1C1C1A] border border-[#F4F1EA]/12 space-y-3 mb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="h-7 w-7 bg-[#D94E28] text-[#F4F1EA] font-mono text-xs flex items-center justify-center font-bold">
              SK
            </span>
            <div>
              <div className="font-grotesk text-xs font-medium">Media Thread #402</div>
              <div className="font-mono text-[10px] text-[#8C8880]">
                Visibility: {privatePost ? 'Restricted Access' : 'Community Feed'}
              </div>
            </div>
          </div>
          <span className="font-mono text-[10px] px-2 py-0.5 border border-[#F4F1EA]/20 text-[#F4F1EA]/80">
            JWT VERIFIED
          </span>
        </div>

        <div className="h-20 border border-dashed border-[#F4F1EA]/20 flex items-center justify-center font-mono text-[11px] text-[#8C8880]">
          Image / Video Attachment · Likes &amp; Comments Active
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[11px] text-[#8C8880]">
        <span>Admin Panel · Content Moderation</span>
        <span className="text-[#D94E28]">MySQL Relational Store</span>
      </div>
    </div>
  );
}

export default function ProjectVisual({ type }) {
  switch (type) {
    case 'voice':
      return <VoiceVisual />;
    case 'deepfake':
      return <DeepfakeVisual />;
    case 'metro':
      return <MetroVisual />;
    case 'effort':
      return <EffortVisual />;
    case 'exam':
      return <ExamVisual />;
    case 'forum':
      return <ForumVisual />;
    default:
      return null;
  }
}
