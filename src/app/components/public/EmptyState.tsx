import Image from "next/image";

export default function EmptyState({
  image,
  width,
  height,
  title,
  text,
}: {
  image: string;
  width: number;
  height: number;
  title: string;
  text: string;
}) {
  return (
    <div className="mt-12 flex flex-col items-center rounded-3xl border border-[color:var(--c-e5ded3)] bg-[color:var(--c-white)] px-6 py-12 text-center">
      <Image
        src={image}
        width={width}
        height={height}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="pointer-events-none h-auto w-56 select-none"
      />

      <h3 className="mt-6 font-serif text-2xl font-semibold text-[color:var(--c-20201d)]">
        {title}
      </h3>

      <p className="mt-2 max-w-md text-sm leading-6 text-[color:var(--c-77716a)]">
        {text}
      </p>
    </div>
  );
}
