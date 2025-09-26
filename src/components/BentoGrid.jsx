import React from 'react'
import IMG1 from  "../assets/asset 28.png"
import IMG2 from  "../assets/asset 29.png"
import IMG3 from  "../assets/asset 30.png"
import IMG4 from  "../assets/asset 31.png"

const BentoGrid = () => {
  return (
    <div className='container mb-32'>
       <h2 class="text-4xl  text-center sm:text-5xl sm:font-semibold mb-14 leading-normal lg:text-center lg:mb-24">ToDesktop handles the details</h2> 
       <div className='flex flex-col gap-6  lg:grid lg:grid-cols-3'>
       <div className=' row-start-1 row-end-3 group rounded-2xl  gradient-hover-outer '>
          <div className='gradient-hover-inner rounded-2xl w-full h-full p-6 flex flex-col gap-6 items-center  '>
            <h3>Native Notifications</h3>
            <img src={IMG1} alt="" />
          </div>
       </div>
       <div className='row-start-1 row-end-4 group rounded-2xl gradient-hover-outer'>
          <div className='gradient-hover-inner rounded-2xl w-full h-full p-6  flex flex-col gap-6 items-center  '>
            <h3>Native Notifications</h3>
            <p class="text-lg text-center font-light">We’ll ensure the underlying browser is up to date and deliver performance improvements, security patches, & additional features.</p>
            <img src={IMG2} alt="" />
          </div>
       </div>
       <div className=' row-start-1 row-end-3 group rounded-2xl gradient-hover-outer'>
          <div className='gradient-hover-inner rounded-2xl w-full h-full p-6 flex flex-col gap-6 items-center  '>
            <h3>Native Notifications</h3>
            <img src={IMG3} alt="" />
          </div>
       </div>
       <div className=' row-start-3 row-end-6 group rounded-2xl gradient-hover-outer'>
          <div className='gradient-hover-inner rounded-2xl w-full h-full p-6 flex flex-col gap-6 items-center  '>
            <h3>Native Notifications</h3>
            <p class="text-lg text-center font-light">We’ll ensure the underlying browser is up to date and deliver performance improvements, security patches, & additional features.</p>
            <img src={IMG4} alt="" />
          </div>
       </div>
       <div className=' row-start-4  row-end-6 group rounded-2xl gradient-hover-outer'>
          <div className='gradient-hover-inner rounded-2xl w-full h-full p-6 flex flex-col gap-6 items-center  '>
            <h3>Native Notifications</h3>
            <img src={IMG1} alt="" />
          </div>
       </div>
       <div className='row-start-3  row-end-6 group rounded-2xl gradient-hover-outer'>
          <div className='gradient-hover-inner rounded-2xl w-full h-full p-6 flex flex-col gap-6 items-center  '>
            <h3>Native Notifications</h3>
            <p class="text-lg text-center font-light">We’ll ensure the underlying browser is up to date and deliver performance improvements, security patches, & additional features.</p>
            <img src={IMG2} alt="" />
          </div>
       </div>
       </div>
    </div>
  )
}

export default BentoGrid