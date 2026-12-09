const steps = ["Step one", "Step Two", "Step Two"];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="flex flex-col"
    >
      <div className="mt-30 flex w-full flex-col items-center justify-center gap-2.5 px-5 py-10 max-tab:mt-20 max-tab:py-0 max-mob:mt-15">
        <div className="mb-6 text-lg font-extralight leading-[30px] text-brand">
          [How it works]
        </div>
        <h2 className="mb-4 text-[48px] font-extrabold leading-[58px] text-forest max-mob:text-[34px] max-mob:leading-[42px] text-center">
          A Proven Process To <br />
          Achieve Your Biggest Goals
        </h2>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex flex-row justify-between gap-8 max-tab:gap-5 max-mob:flex-col max-mob:gap-8">

          <div className="flex flex-1 flex-col max-w-[390px]">
            <div className="w-full aspect-square bg-[#EFE9E9] flex items-center justify-center">
              Image
            </div>

            <h3 className="mb-3 mt-4 text-2xl font-semibold leading-[30px] text-forest">Simple Booking</h3>

            <p>
              Effortlessly schedule a consultation to discuss your business
              needs and challenges. We streamline the process to get started quickly.
            </p>
          </div>

          <div className="flex flex-1 flex-col max-w-[390px]">
            <div className="w-full aspect-square bg-[#EFE9E9] flex items-center justify-center">
              Image
            </div>
            <h3 className="mb-3 mt-4 text-2xl font-semibold leading-[30px] text-forest">Tailored Strategy</h3>
            <p>
              We analyze your goals and create a customized strategy designed
              to drive measurable success for your business needs and exploring more ideas.
            </p>
          </div>

          <div className="flex flex-1 flex-col max-w-[390px]">
            <div className="w-full aspect-square bg-[#EFE9E9] flex items-center justify-center">
              Image
            </div>
            <h3 className="mb-3 mt-4 text-2xl font-semibold leading-[30px] text-forest">Continuous Support</h3>
            <p>
              Implement the strategy with our expert team, ensuring seamless
              execution and optimal results for your business goals.
            </p>
          </div>

        </div>
      </div>

    </section>
  );
}
