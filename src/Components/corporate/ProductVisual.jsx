import Icon from "./Icon";

function Frame({ children, label, icon }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#1e1b4b]">
      <div
        className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#9333EA]/25 blur-[80px]"
        aria-hidden="true"
      />
      <div className="absolute left-5 top-5 flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#B6C3DA]">
        <Icon name={icon} className="h-3.5 w-3.5 text-[#5EEAD4]" />
        {label}
      </div>
      <div className="relative flex h-full w-full items-center justify-center p-10">{children}</div>
    </div>
  );
}

function VendingVisual() {
  return (
    <Frame label="Smart vending" icon="cart">
      <svg viewBox="0 0 260 220" className="h-full max-h-64 w-auto" aria-hidden="true">
        <rect x="60" y="10" width="140" height="200" rx="10" fill="#0B1220" stroke="#9333EA" strokeOpacity="0.5" />
        <rect x="74" y="24" width="80" height="120" rx="4" fill="#132447" stroke="#DCE6F5" strokeOpacity="0.12" />
        {[0, 1, 2, 3].map((row) =>
          [0, 1, 2].map((col) => (
            <rect
              key={`${row}-${col}`}
              x={80 + col * 24}
              y={32 + row * 28}
              width="18"
              height="20"
              rx="2"
              fill={row === 1 && col === 1 ? "#9333EA" : "#1E3A6E"}
            />
          )),
        )}
        <rect x="162" y="24" width="26" height="40" rx="3" fill="#9333EA" fillOpacity="0.85" />
        <rect x="166" y="30" width="18" height="3" rx="1.5" fill="#fff" fillOpacity="0.8" />
        <rect x="166" y="37" width="12" height="3" rx="1.5" fill="#fff" fillOpacity="0.5" />
        <rect x="166" y="48" width="18" height="10" rx="2" fill="#fff" fillOpacity="0.9" />
        <rect x="162" y="72" width="26" height="26" rx="3" fill="#132447" stroke="#5EEAD4" strokeOpacity="0.5" />
        <path d="M168 85h14M175 78v14" stroke="#5EEAD4" strokeWidth="1.5" strokeLinecap="round" />
        <rect x="74" y="158" width="114" height="34" rx="4" fill="#132447" />
        <circle cx="200" cy="18" r="4" fill="#13B8A6" className="animate-soft-pulse" />
      </svg>
      <div className="absolute bottom-6 right-6 hidden sm:flex flex-col gap-2">
        {["UPI & card payments", "Restock alerts", "Remote monitoring"].map((t) => (
          <span
            key={t}
            className="rounded-md border border-white/10 bg-[#0B1220]/80 px-3 py-1.5 text-xs text-[#DCE6F5] backdrop-blur"
          >
            {t}
          </span>
        ))}
      </div>
    </Frame>
  );
}

function WashVisual() {
  return (
    <Frame label="Automated washing" icon="workflow">
      <svg viewBox="0 0 300 200" className="h-full max-h-60 w-auto" aria-hidden="true">
        <path d="M30 40h240" stroke="#DCE6F5" strokeOpacity="0.25" strokeWidth="2" />
        <rect x="40" y="40" width="10" height="130" fill="#1E3A6E" />
        <rect x="250" y="40" width="10" height="130" fill="#1E3A6E" />
        {[80, 120, 160, 200, 240].map((x) => (
          <g key={x}>
            <path d={`M${x - 20} 44v18`} stroke="#9333EA" strokeWidth="2" />
            <path
              d={`M${x - 26} 66l6 22M${x - 20} 66v24M${x - 14} 66l-6 22`}
              stroke="#5EEAD4"
              strokeOpacity="0.6"
              strokeWidth="1.2"
              className="animate-dash"
            />
          </g>
        ))}
        <path
          d="M85 150h130c8 0 12-6 12-12v-6c0-6-4-10-10-10h-14l-18-18h-56l-20 18h-16c-8 0-12 6-12 12v4c0 6 4 12 12 12z"
          fill="#132447"
          stroke="#9333EA"
          strokeOpacity="0.7"
        />
        <circle cx="110" cy="152" r="12" fill="#0B1220" stroke="#DCE6F5" strokeOpacity="0.3" />
        <circle cx="195" cy="152" r="12" fill="#0B1220" stroke="#DCE6F5" strokeOpacity="0.3" />
        <path d="M20 172h260" stroke="#DCE6F5" strokeOpacity="0.15" strokeWidth="2" />
      </svg>
    </Frame>
  );
}

function AiriaaVisual() {
  return (
    <Frame label="Conversational AI" icon="sparkles">
      <div className="w-full max-w-sm rounded-xl border border-white/10 bg-[#0B1220]/90 p-4 shadow-2xl backdrop-blur">
        <div className="flex items-center gap-2 border-b border-white/10 pb-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#9333EA] text-[10px] font-bold text-white">
            AI
          </span>
          <div>
            <p className="text-xs font-semibold text-white">AIRIAA</p>
            <p className="flex items-center gap-1 text-[10px] text-[#8FA1C0]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#13B8A6] animate-soft-pulse" />
              Admission & information assistant
            </p>
          </div>
        </div>
        <div className="mt-3 flex flex-col gap-2 text-[11px] leading-relaxed">
          <p className="ml-auto max-w-[75%] rounded-lg rounded-br-sm bg-[#9333EA] px-3 py-2 text-white">
            Which documents do I need for admission?
          </p>
          <p className="max-w-[80%] rounded-lg rounded-bl-sm bg-white/[0.06] px-3 py-2 text-[#DCE6F5]">
            Here is the checklist for your programme. I can also connect you with the admissions team.
          </p>
          <p className="ml-auto max-w-[60%] rounded-lg rounded-br-sm bg-[#9333EA] px-3 py-2 text-white">
            Is there a scholarship option?
          </p>
          <div className="flex w-14 gap-1 rounded-lg bg-white/[0.06] px-3 py-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8FA1C0] animate-soft-pulse" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#8FA1C0] animate-soft-pulse [animation-delay:200ms]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#8FA1C0] animate-soft-pulse [animation-delay:400ms]" />
          </div>
        </div>
      </div>
    </Frame>
  );
}

const VISUALS = {
  vending: VendingVisual,
  wash: WashVisual,
  airiaa: AiriaaVisual,
};

export default function ProductVisual({ type }) {
  const Visual = VISUALS[type];
  return Visual ? <Visual /> : null;
}