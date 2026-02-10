export function ChartPreview({ path, animate }: { path: string; animate: boolean }) {
  return (
    <div className="retro-panel">
      <p className="mb-2 text-xs uppercase tracking-[0.2em]">Natal Wheel</p>
      <svg viewBox="0 0 400 400" className="mx-auto w-full max-w-md border border-ink bg-[#fffaf3] p-2">
        <path
          d={path}
          fill="none"
          stroke="#2f2214"
          strokeWidth="2"
          strokeDasharray="1400"
          strokeDashoffset="0"
          className={animate ? 'animate-inkGrow' : ''}
        />
      </svg>
    </div>
  );
}
