const steps = ["Step one", "Step Two", "Step Two"];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="flex flex-col items-center justify-center"
    >
      <div className="mt-30 flex w-full flex-col items-start justify-center gap-2.5 px-5 py-10 max-tab:mt-20 max-tab:py-0 max-mob:mt-15">
        <div className="mb-6 text-lg font-extralight leading-[30px] text-brand">
          [How it works]
        </div>
        <h2 className="mb-4 text-[48px] font-extrabold leading-[58px] text-forest max-mob:text-[34px] max-mob:leading-[42px]">
          A Proven Process To <br />
          Achieve Your Biggest Goals
        </h2>
      </div>

      <div className="flex flex-wrap items-start justify-center gap-10 max-mob:w-full max-mob:px-5">
        {steps.map((step, index) => (
          <div
            className="h-[293px] w-[392px] bg-coal max-tab:max-w-[calc(100%_-_40px)] max-mob:h-[220px] max-mob:w-full max-mob:max-w-full"
            key={`${step}-${index}`}
          >
            {step}
          </div>
        ))}
      </div>
    </section>
  );
}
