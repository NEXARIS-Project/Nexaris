import Image from "next/image";

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path d="M5 19 19 5M7 5h12v12" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function ServiceIcons({ icons }: { icons: readonly string[] }) {
  return (
    <span className="service-icons" aria-hidden="true">
      {icons.map((icon) => (
        <Image
          key={icon}
          src={`/brand/icons/services/${icon}.svg`}
          alt=""
          width={24}
          height={24}
          unoptimized
        />
      ))}
    </span>
  );
}
