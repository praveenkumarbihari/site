export function Waveform({ bars = 24, className = '' }: { bars?: number; className?: string }) {
  return (
    <div className={`flex items-end gap-0.5 h-8 ${className}`}>
      {Array.from({ length: bars }).map((_, i) => (
        <div
          key={i}
          className="waveform-bar"
          style={{
            height: `${30 + Math.sin(i * 0.8) * 20 + ((i * 7) % 30)}%`,
            animationDelay: `${i * 0.05}s`,
          }}
        />
      ))}
    </div>
  );
}
