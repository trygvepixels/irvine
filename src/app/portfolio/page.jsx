import React from 'react'
import AllSectionSliders from '@/components/portfolio/AllSectionSliders'
import ClientMarquee from '@/components/ClientMarquee'
import Cards from "@/components/Cards"
import TestimonialSlider from '@/components/Testimonials'




const Page = () => {
  return (
    <div className='tracking-tighter'>
                                    {/* <img src="https://images.unsplash.com/photo-1577412647305-991150c7d163?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Hero" className="w-full h-[50vh] object-cover rounded-b-lg my- 6" /> */}

      <Cards />
      {/* <ClientMarquee /> */}
      <p className='text-5xl w-full text-center my-20'>
        Our <span className='italic'  style={{ fontFamily: "Ethereal" }}>Portfolio</span>
      </p>
      <AllSectionSliders />
            <ClientMarquee />

            <TestimonialSlider />

            <div className='mb-10 '></div>

      
    </div>
  )
}

export default Page
