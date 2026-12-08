import Image from "next/image";

const brands = [
  { name: "Amazon", logo: "amazon logo.png" },
  { name: "Dribbble", logo: "dribbble.png" },
  { name: "HubSpot", logo: "hubspot.png" },
  { name: "Notion", logo: "Notion.png" },
  { name: "Netflix", logo: "netflix.png" },
  { name: "Zoom", logo: "zoom.png" },
];

export default function Brands() {
  return (
    <section className="mb-20" aria-label="Trusted brands">
      <div className="mb-8 flex flex-col items-center text-center text-base text-coal opacity-50">
        <p className="my-4 leading-[normal]">Trusted by leading brands worldwide</p>
      </div>
      <div className="flex items-center justify-center gap-25 max-tab:flex-wrap max-tab:gap-x-15 max-tab:gap-y-10 max-tab:px-5 max-mob:gap-x-8 max-mob:gap-y-6">
        {brands.map((brand) => (
          <div key={brand.name} className="leading-[normal]">
            <Image
              src={`/images/${brand.logo}`}
              alt={`${brand.name} logo`}
              width={124}
              height={48}
              className="inline h-12 w-[124px] object-contain mix-blend-luminosity align-baseline max-mob:h-10 max-mob:w-[104px]"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
