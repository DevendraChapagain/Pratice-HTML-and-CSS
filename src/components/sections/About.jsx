export default function About() {
  return (
    <section
      id="about"
      className="mt-30 flex w-full items-start justify-center gap-15 px-5 py-10 max-tab:mt-20 max-tab:flex-col max-tab:items-center max-tab:gap-10 max-mob:mt-15 max-mob:px-0 max-mob:py-5"
    >
      <div className="ml-25 mr-5 flex-1 max-tab:mx-5 max-tab:max-w-[720px]">
        <div className="mb-6 text-lg font-extralight leading-[30px] text-brand">
          [About Us]
        </div>
        <h2 className="mb-4 text-[48px] font-extrabold leading-[58px] text-forest max-mob:text-[34px] max-mob:leading-[42px]">
          More Than Just an Agency
        </h2>
        <p className="my-8 text-xl font-light leading-[30px] text-ink">
          At Fuzon Agency, we’re not just delivering creative services – we’re
          shaping the ideas and strategies that will define tomorrow’s brands.
          Our mission goes beyond design and marketing; we fuse creativity,
          technology, and strategy to empower businesses worldwide.
          <br />
          <br />
          Founded by passionate creators and digital innovators, Fuzon bridges
          the gap between imagination and execution. We don’t just design—we
          craft experiences that connect, inspire, and drive measurable growth.
          Our work doesn’t stop at delivering projects.
          <br />
          <br />
          We become your creative partner, anticipating challenges, adapting to
          change, and moving with the speed of today’s digital world.
        </p>
        <button
          className="mt-6 h-14 w-[201px] cursor-pointer rounded-lg border-none bg-brand text-lg text-white"
          type="button"
        >
          About Us
        </button>
      </div>
      <div className="mr-25 h-[600px] w-[600px] flex-1 bg-brand max-tab:mx-5 max-tab:aspect-square max-tab:h-auto max-tab:w-full max-tab:max-w-[600px] max-tab:flex-none" />
    </section>
  );
}
