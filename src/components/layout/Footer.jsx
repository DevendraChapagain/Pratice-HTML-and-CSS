import React from 'react'
import "@/app/globals.css";


const Footer = () => {
    return (
        <div className=" w-full bg-forest text-mist py-10 px-[100px]">
            <div className="flex flex-col gap-4 justify-center items-center mt-[100px]">
            <div className="container mx-auto text-[52px] font-extrabold leading-[58px] text-mist text-center">
                [ Build Bold. Scale Smart. Convert More.]
            </div>
            <div className="flex gap-8 justify-center mt-6">
                <div className="text-center bg-white text-forest font-regular leading-4 py-4 px-4 rounded-md hover:bg-yellow-500 cursor-pointer"> Book A 10 minute Call</div>
                <div className="text-center border border-white text-white font-regular leading-4 py-4 px-4 rounded-md hover:bg-yellow-500 hover:border-forest cursor-pointer"> Explore Our Services</div>
            </div>
            </div>




            <div className='flex flex-row justify-between  gap-20 max-tab:flex-col max-tab:gap-10 max-mob:flex-col max-mob:gap-10 mt-[100px]'>
                <div className='flex flex-col gap-2 justify-start items-start'>
                    <div className='font-semibold uppercase'> Quick Links  </div>
                    <div className='flex flex-col gap-2 justify-center mt-2 font-light'>
                        <ul>Home</ul>
                        <ul>About</ul>
                        <ul>Services</ul>
                        <ul> Work</ul>
                        <ul>Contact</ul>
                    </div>
                </div>

                <div className='flex flex-col gap-2 justify-start items-start'>
                    <div className='font-semibold uppercase'> Services  </div>
                    <div className='flex flex-col gap-2 justify-center mt-2 font-light'>
                        <ul>Web Development</ul>
                        <ul>UX/UI Designing</ul>
                        <ul>App Development</ul>
                        <ul>Graphic Design</ul>
                        <ul>Animation</ul>
                        <ul>Digital Marketing</ul>
                    </div>
                </div>

                <div className='flex flex-col gap-2 justify-start items-start'>
                    <div className='font-semibold uppercase'> Quick Links  </div>
                    <div className='flex flex-col gap-2 justify-center mt-2 font-light'>
                        <ul>General Info</ul>
                        <ul>Privacy Policy</ul>
                        <ul>Terms of Service</ul>
                    </div>
                </div>

                <div className='flex flex-col gap-2 justify-start items-start'>
                    <div className='font-semibold uppercase'> Contact  </div>
                    <div className='flex flex-col gap-2 justify-center mt-2 font-light'>
                        <ul>Phone: 123-456-7890</ul>
                        <ul>Email: info@example.com</ul>
                        <ul>Address: 123 Main St, City, State 12345</ul>
                    </div>
                </div>
            </div>


            <div className='flex justify-between gap-2 items-center mt-[72px] border-t border-mist/20 pt-8 max-tab:flex-col max-tab:gap-4 max-mob:flex-col max-mob:gap-4'> 
                <div>Logo</div>
                 <div>© 2026 Fuzon. All Rights Reserved. </div>
                 <div>Social Media Icons</div>
            </div>

        </div>
    )
}

export default Footer
