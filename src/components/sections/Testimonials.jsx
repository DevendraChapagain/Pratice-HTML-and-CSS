import React from 'react'

const Testimonials = () => {
  return (
    <section id="testimonials" className="mt-30 flex w-full flex-col items-center justify-center gap-10 px-5 py-10 max-tab:mt-20 max-tab:py-0 max-mob:mt-15">

      <div className ="align-center flex flex-col items-center justify-center gap-[20px] text-center">
        <div className="mb-6 flex justify-center text-lg font-extralight leading-[30px] text-brand">
          [ Testimonial ]
        </div>
        <h2 className="mb-4 text-[48px] font-extrabold leading-[58px] text-forest max-mob:text-[34px] max-mob:leading-[42px]">
          Hear from Our Sucess
        </h2>
        <p className="text-lg font-light leading-[150%] text-forest">
          Read how our users have achieved success and improved their skills
          with Aston’s courses.</p>
      </div>

    </section>
  )
}

export default Testimonials
