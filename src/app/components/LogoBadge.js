import Image from "next/image";

export function LogoBadge({ className = "" }) {
  return (
    <div
      className={`logo-badge pointer-events-auto select-none ${className}`}
      aria-label="Currents logo"
    >
      <Image
        src="/currents_logo_transparent.webp"
        alt="Currents logo"
        width={44}
        height={44}
        className="logo-image"
        sizes="44px"
        priority
        draggable={false}
      />
    </div>
  );
}
