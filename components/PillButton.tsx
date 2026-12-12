import Link from "next/link";

interface PillButtonProps {
  href?: string;
  label: string;
  variant?: "white" | "orange" | "outline" | "glass";
  size?: "sm" | "md";
  external?: boolean;
  download?: boolean;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

export function PillButton({
  href,
  label,
  variant = "orange",
  size = "md",
  external = false,
  download = false,
  type = "button",
  disabled = false,
  onClick,
  className = "",
}: PillButtonProps) {
  const isWhite = variant === "white";
  const isOrange = variant === "orange";
  const isGlass = variant === "glass";

  // Outer pill keeps its exact resting color/border (only the inner pill extends horizontally)
  const containerClasses = isWhite
    ? "bg-white text-black"
    : isOrange
      ? "bg-[#FF4D00] text-white shadow-[0_8px_30px_rgba(255,77,0,0.3)]"
      : isGlass
        ? "border border-white/30 bg-black/25 text-white backdrop-blur-sm"
        : "border border-white/15 bg-white/[0.03] text-white";

  const paddingClasses =
    size === "sm" ? "px-1 py-1 text-xs" : "px-1.5 py-1.5 text-sm";

  const textPadClasses =
    size === "sm"
      ? "py-1.5 pl-3 pr-9 group-hover:translate-x-6"
      : "py-1.5 pl-3.5 pr-10 group-hover:translate-x-[26px]";

  const textHoverColor = isOrange
    ? "group-hover:text-black"
    : "group-hover:text-white";

  const insetTrackClasses = size === "sm" ? "inset-1" : "inset-1.5";

  const circlePosClasses =
    size === "sm"
      ? "w-7 left-[calc(100%-1.75rem)]"
      : "w-8 left-[calc(100%-2rem)]";

  const pillTrackClasses =
    size === "sm"
      ? "left-[calc(100%-1.75rem)]"
      : "left-[calc(100%-2rem)]";

  // Inner circle extends horizontally to fill inside the outer rim
  const innerPillBg = isOrange ? "bg-white" : "bg-[#FF4D00]";
  const arrowColor = isOrange ? "text-[#FF4D00]" : "text-white";

  const inner = (
    <>
      {/* Inner pill that extends horizontally from right circle to full inner width */}
      <span
        className={`pointer-events-none absolute ${insetTrackClasses}`}
        aria-hidden="true"
      >
        <span
          className={`absolute bottom-0 right-0 top-0 rounded-full transition-[left] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:left-0 ${pillTrackClasses} ${innerPillBg}`}
        />
      </span>

      {/* Label slides right */}
      <span
        className={`relative z-10 inline-block whitespace-nowrap transition-[transform,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${textPadClasses} ${textHoverColor}`}
      >
        {label}
      </span>

      {/* Arrow glides horizontally with the extending edge */}
      <span
        className={`pointer-events-none absolute ${insetTrackClasses} z-10`}
        aria-hidden="true"
      >
        <span
          className={`absolute bottom-0 top-0 inline-flex items-center justify-center rounded-full transition-[left] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:left-0 ${circlePosClasses} ${arrowColor}`}
        >
          <svg
            width={size === "sm" ? "12" : "14"}
            height={size === "sm" ? "12" : "14"}
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3.333 8h9.334m0 0L8.667 4m4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </span>
    </>
  );

  const classes = `group relative inline-flex items-center justify-center overflow-hidden rounded-full font-semibold tracking-tight transition-transform duration-200 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60 ${containerClasses} ${paddingClasses} ${className}`;

  if (!href) {
    return (
      <button type={type} disabled={disabled} onClick={onClick} className={classes}>
        {inner}
      </button>
    );
  }

  if (external || download) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        download={download ? true : undefined}
        className={classes}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}
