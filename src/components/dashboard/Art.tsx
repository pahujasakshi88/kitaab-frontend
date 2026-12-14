import Image from "next/image";

type P = { className?: string };

const LEAF = "#92965f";
const LEAF_D = "#737b49";

// Decorative leafy branch
export function Sprig({ className }: P) {
  const leaves = [
    { x: 26, y: 18, r: -35 },
    { x: 38, y: 30, r: 35 },
    { x: 24, y: 43, r: -38 },
    { x: 36, y: 55, r: 38 },
    { x: 22, y: 68, r: -38 },
    { x: 33, y: 81, r: 38 },
    { x: 18, y: 94, r: -35 },
  ];

  return (
    <svg viewBox="0 0 65 115" className={className} aria-hidden="true">
      <path
        d="M17 112 C22 82 28 49 40 5"
        fill="none"
        stroke={LEAF_D}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {leaves.map((leaf, i) => (
        <g key={i} transform={`rotate(${leaf.r} ${leaf.x} ${leaf.y})`}>
          <path
            d={`M${leaf.x} ${leaf.y} C${leaf.x - 13} ${leaf.y - 12}, ${leaf.x - 23} ${leaf.y - 3}, ${leaf.x} ${leaf.y + 5} C${leaf.x + 5} ${leaf.y + 3}, ${leaf.x + 7} ${leaf.y - 1}, ${leaf.x} ${leaf.y}Z`}
            fill={i % 2 ? LEAF : LEAF_D}
            opacity="0.88"
          />
        </g>
      ))}
    </svg>
  );
}

// --------------------------------------------------
// Illustrations (PNG files live in /public/art)
// --------------------------------------------------

function Art({
  src,
  w,
  h,
  className = "",
  priority = false,
}: {
  src: string;
  w: number;
  h: number;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={src}
      width={w}
      height={h}
      alt=""
      aria-hidden="true"
      priority={priority}
      draggable={false}
      className={`pointer-events-none select-none object-contain object-bottom ${className}`}
    />
  );
}

export function BookStack({ className }: P) {
  return (
    <Art src="/images/book-stack.png" w={499} h={404} className={className} />
  );
}

export function HeroArt({ className }: P) {
  return (
    <Art src="/images/hero.png" w={469} h={453} className={className} priority />
  );
}

export function OpenBook({ className }: P) {
  return <Art src="/images/open-book.png" w={515} h={330} className={className} />;
}

export function MapPin({ className }: P) {
  return <Art src="/images/map-pin.png" w={416} h={299} className={className} />;
}

export function Bag({ className }: P) {
  return <Art src="/images/bag.png" w={435} h={448} className={className} />;
}

export function Gift({ className }: P) {
  return <Art src="/images/gift.png" w={400} h={386} className={className} />;
}
