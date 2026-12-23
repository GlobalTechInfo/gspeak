const heights = [35, 62, 45, 80, 55, 95, 40, 70, 50, 85, 30, 60];

export function Waveform({ bars = 20, className = "" }: { bars?: number; className?: string }) {
  return (
    <div aria-hidden="true" className={`flex items-center gap-[3px] ${className}`}>
      {Array.from({ length: bars }, (_, index) => {
        const height = heights[index % heights.length];
        return (
          <span
            key={index}
            className="wave-bar w-[3px] rounded-full bg-current"
            style={{
              height: `${height}%`,
              animationDelay: `${(index % 8) * 0.09}s`,
              animationDuration: `${1 + (index % 5) * 0.15}s`,
            }}
          />
        );
      })}
    </div>
  );
}
