import { services } from "@/lib/services";

export default function Marquee() {
  const names = services.map((service) => service.title);

  return (
    <div
      className="mt-15 box-content flex h-[93px] w-full items-center overflow-hidden whitespace-nowrap border-y border-coal/12"
      aria-hidden="true"
    >
      <div className="inline-flex animate-marquee">
        {[...names, ...names].map((name, index) => (
          <span
            className="px-10 text-2xl font-normal uppercase leading-[30px] text-forest opacity-80"
            key={`${name}-${index}`}
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
