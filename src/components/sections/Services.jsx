import Image from "next/image";
import { services } from "@/lib/services";

export default function Services() {
  return (
    <section
      id="services"
      className="mt-30 flex flex-col items-center justify-center max-mob:mt-20 max-mob:px-5"
    >
      <div>
        <div className="mb-6 flex justify-center text-lg font-extralight leading-[30px] text-brand">
          [Our Services]
        </div>
        <h2 className="mb-4 text-[48px] font-extrabold leading-[58px] text-forest max-mob:text-[34px] max-mob:leading-[42px]">
          The Fuzon Advantage
        </h2>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-10">
        {services.map((service) => (
          <div
            key={service.title}
            className="box-content min-h-[236px] w-[412px] rounded-xl bg-aqua p-5 max-tab:max-w-[calc(100%_-_40px)] max-mob:box-border max-mob:w-full max-mob:max-w-full"
          >
            <div className="leading-[normal]">
              <Image
                src={service.icon}
                alt={`${service.title} icon`}
                width={40}
                height={40}
                className="inline h-10 w-10 object-contain align-baseline"
              />
            </div>
            <h3 className="mb-3 mt-4 text-2xl font-semibold leading-[30px] text-forest">
              {service.title}
            </h3>
            <p className="text-base font-normal leading-6 text-ink">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
