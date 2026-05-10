const avatarSrc = "/images/avatar.jfif";

export default function Avatar({ size = "md", variant = "hero" }) {
  const sizes = {
    sm: "w-12 h-12",
    md: "w-48 md:w-56",
    lg: "w-56 md:w-64",
  };

  return (
    <div className={`relative ${sizes[size]} aspect-square shrink-0`}>
      <div className="absolute inset-0 rounded-full bg-accent/10 blur-xl" />

      <div className="relative w-full h-full rounded-full bg-gradient-to-br from-accent/15 via-accent/5 to-transparent border-2 border-accent/20 overflow-hidden flex items-center justify-center">
        <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-accent/10 to-transparent" />

        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 100 100"
          fill="none"
        >
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="currentColor"
            className="text-accent/10"
            strokeWidth="0.5"
          />
          <circle
            cx="50"
            cy="50"
            r="38"
            stroke="currentColor"
            className="text-accent/8"
            strokeWidth="0.3"
            strokeDasharray="4 4"
          />
        </svg>

        <img
          src={avatarSrc}
          alt="GlassMan"
          className="relative z-10 w-[85%] h-[85%] rounded-full object-cover"
        />
      </div>
    </div>
  );
}
