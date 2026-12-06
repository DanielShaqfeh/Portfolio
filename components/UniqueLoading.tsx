type UniqueLoadingProps = {
  variant?: "squares";
  size?: "sm" | "md" | "lg";
  text?: string;
  className?: string;
};

const containerSizes = {
  sm: "w-8 h-8",
  md: "w-12 h-12",
  lg: "w-24 h-24",
};

export default function UniqueLoading({
  variant = "squares",
  size = "md",
  text = "Loading...",
  className = "",
}: UniqueLoadingProps) {
  if (variant !== "squares") return null;

  return (
    <div className={`flex flex-col items-center gap-4 ${className}`}>
      <div className={`relative ${containerSizes[size]}`}>
        <div className="grid h-full w-full grid-cols-3 gap-1">
          {Array.from({ length: 9 }).map((_, i) => (
            <div
              key={i}
              className="bg-[#e04a4a] animate-pulse"
              style={{
                animationDelay: `${i * 0.1}s`,
                animationDuration: "1.5s",
              }}
            />
          ))}
        </div>
      </div>
      {text && (
        <p className="text-xs uppercase tracking-[0.3em] text-[#a39a8c]">{text}</p>
      )}
    </div>
  );
}
