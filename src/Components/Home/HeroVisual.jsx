import Icon from "@/Components/corporate/Icon";

const LAYERS = [
  [70, [70, 130, 190, 250]],
  [190, [50, 110, 170, 230, 290]],
  [310, [90, 160, 230]],
  [410, [160]],
];

function nodes() {
  return LAYERS.flatMap(([x, ys], li) => ys.map((y) => ({ x, y, li })));
}

function edges() {
  const list = [];
  for (let i = 0; i < LAYERS.length - 1; i++) {
    const [x1, ys1] = LAYERS[i];
    const [x2, ys2] = LAYERS[i + 1];
    ys1.forEach((y1) => ys2.forEach((y2) => list.push({ x1, y1, x2, y2, key: `${i}-${y1}-${y2}` })));
  }
  return list;
}

const HIGHLIGHT = new Set(["0-130-170", "1-170-160", "2-160-160", "0-190-230", "1-230-230", "2-230-160"]);

function Panel({ className = "", children }) {
  return (
    <div
      className={`absolute rounded-xl border border-white/10 bg-[#0B1220]/85 p-4 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.55)] backdrop-blur-md ${className}`}
    >
      {children}
    </div>
  );
}

export default function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-[1/0.92] w-full max-w-[560px]" aria-hidden="true">
      <div className="absolute inset-[6%] rounded-2xl border border-white/10 bg-gradient-to-b from-[#16274A] to-[#0E1A33] shadow-[0_40px_80px_-24px_rgba(0,0,0,0.6)]">
        <div className="flex items-center gap-1.5 border-b border-white/[0.07] px-4 py-3">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="ml-3 text-[10px] font-medium uppercase tracking-[0.16em] text-[#8FA1C0]">
            Intelligence layer
          </span>
        </div>
        <svg viewBox="0 0 480 340" className="h-[calc(100%-41px)] w-full">
          {edges().map((e) => (
            <line
              key={e.key}
              x1={e.x1}
              y1={e.y1}
              x2={e.x2}
              y2={e.y2}
              stroke={HIGHLIGHT.has(e.key) ? "#3B82F6" : "#94A3B8"}
              strokeOpacity={HIGHLIGHT.has(e.key) ? 0.9 : 0.12}
              strokeWidth={HIGHLIGHT.has(e.key) ? 1.4 : 1}
              className={HIGHLIGHT.has(e.key) ? "animate-dash" : undefined}
            />
          ))}
          {nodes().map((n) => (
            <g key={`${n.x}-${n.y}`}>
              <circle cx={n.x} cy={n.y} r={n.li === 3 ? 16 : 9} fill="#0B1220" stroke="#3B82F6" strokeOpacity={0.6} />
              <circle
                cx={n.x}
                cy={n.y}
                r={n.li === 3 ? 6 : 3.5}
                fill={n.li === 3 ? "#13B8A6" : "#3B82F6"}
                className={n.li === 3 ? "animate-soft-pulse" : undefined}
              />
            </g>
          ))}
        </svg>
      </div>

      <Panel className="left-0 top-[14%] w-[42%] animate-float">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8FA1C0]">Edge devices</p>
        <ul className="mt-3 flex flex-col gap-2.5">
          {[
            ["cpu", "Vibration sensor"],
            ["wifi", "Field gateway"],
            ["gauge", "Load monitor"],
          ].map(([icon, label]) => (
            <li key={label} className="flex items-center gap-2.5 text-[11px] text-[#DCE6F5]">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#9333EA]/20 text-[#93C5FD]">
                <Icon name={icon} className="h-3.5 w-3.5" />
              </span>
              <span className="flex-1">{label}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#13B8A6]" />
            </li>
          ))}
        </ul>
      </Panel>

      <Panel className="bottom-[4%] right-0 w-[52%] animate-float-delayed">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8FA1C0]">Data stream</p>
          <span className="flex items-center gap-1.5 text-[10px] text-[#5EEAD4]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#13B8A6] animate-soft-pulse" />
            Live
          </span>
        </div>
        <svg viewBox="0 0 200 60" className="mt-3 h-14 w-full">
          <defs>
            <linearGradient id="hv-area" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 48 L20 42 L40 45 L60 30 L80 34 L100 22 L120 27 L140 15 L160 20 L180 9 L200 12 L200 60 L0 60Z"
            fill="url(#hv-area)"
          />
          <path
            d="M0 48 L20 42 L40 45 L60 30 L80 34 L100 22 L120 27 L140 15 L160 20 L180 9 L200 12"
            fill="none"
            stroke="#60A5FA"
            strokeWidth="1.8"
            className="animate-draw"
          />
        </svg>
      </Panel>

      <Panel className="right-[2%] top-[2%] flex items-center gap-3 !py-3 animate-float-delayed">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#13B8A6]/15 text-[#5EEAD4]">
          <Icon name="cloud" className="h-4 w-4" />
        </span>
        <div>
          <p className="text-[11px] font-semibold text-white">Cloud sync</p>
          <p className="text-[10px] text-[#8FA1C0]">Pipelines connected</p>
        </div>
      </Panel>

      <Panel className="bottom-[16%] left-[4%] flex items-center gap-3 !py-3 animate-float">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#9333EA]/20 text-[#93C5FD]">
          <Icon name="sparkles" className="h-4 w-4" />
        </span>
        <div>
          <p className="text-[11px] font-semibold text-white">AI inference</p>
          <p className="text-[10px] text-[#8FA1C0]">Anomaly detection</p>
        </div>
      </Panel>
    </div>
  );
}