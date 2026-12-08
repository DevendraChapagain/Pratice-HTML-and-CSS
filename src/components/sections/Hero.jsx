import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="flex h-[620px] w-full items-center justify-center gap-25 px-10 max-tab:h-auto max-tab:flex-col max-tab:px-5 max-tab:py-10 max-tab:text-center"
    >
      <div className="max-w-[720px] text-left max-tab:max-w-full max-tab:text-center">
        <h1 className="text-[80px] font-medium leading-[normal] text-forest max-tab:text-[56px] max-mob:text-[40px] max-mob:leading-[46px]">
          Your Creative <br />
          Team, On Demand.
        </h1>
        <div className="my-8 max-w-[600px] break-words text-xl font-normal leading-[30px] text-ink max-tab:text-lg max-tab:leading-7 max-mob:my-6 max-mob:text-[17px] max-mob:leading-[26px]">
          Our digital marketing agency helps businesses grow and succeed online
          through a range of services including SEO, PPC, social media
          marketing, and content creation.
        </div>
        <button
          className="mt-6 h-14 w-[201px] cursor-pointer rounded-lg border-none bg-brand text-lg text-white"
          type="button"
        >
          Get Started
        </button>
      </div>
      <div className="flex items-start max-mob:w-full max-mob:justify-center">
        <Image
          src="/images/Illustration.png"
          alt="Fuzon hero illustration"
          width={601}
          height={515}
          priority
          className="h-[515px] max-w-[600px] max-mob:h-auto max-mob:w-full"
        />
      </div>
    </section>
  );
}
