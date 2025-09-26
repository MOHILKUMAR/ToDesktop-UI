import React from 'react'
import { FaArrowRight } from "react-icons/fa6";
import { FaFileCode } from "react-icons/fa";
import { MdOutlineComputer } from "react-icons/md";
import { TfiHandDrag } from "react-icons/tfi";
const Hero = () => {
  return (
    <div className='min-h-screen bg-gradient-to-br from-purple-50 via-orange-50 to-transparent'>
    <div className='max-w-4xl mx-auto px-6 pt-6 pb-32 flex flex-col sm:items-center sm:text-center sm:pt-12 '>
           <div className='flex my-6 items-center gap-2 border border-yellow-300
           bg-yellow-50 rounded-lg px-3 py-1 w-fit shadow-md hover:shadow-lg hover:-translate-y-1  transition group'>
              <div className='w-2 h-2 bg-yellow-400 rounded-full border border-yellow-600'></div>
              <p className='font-display font-medium text-yellow-600'>
                 v0.21:{" "}
            <span className="text-yellow-800">Find-in-page bug fixes</span>{" "}
              </p>
              <FaArrowRight className="text-yellow-600 group-hover:translate-x-1 transition duration-300" />
           </div>

           <div className='hidden sm:flex gap-8 my-6'>
               <div className="flex justify-center items-center gap-2 text-gray-500">
                        <FaFileCode className="text-sm"/>
                        <p>Code Optional</p>
                        </div>
                        <div className="flex justify-center items-center gap-2 text-gray-500">
                        <TfiHandDrag  className="text-sm"/>
                        <p>Drag & Drop builder</p>
                        </div>
                        <div className="flex justify-center items-center gap-2 text-gray-500">
                       <MdOutlineComputer className="text-sm" />
                        <p>Windows, Mac, Linux</p>
                        </div>
           </div>

           
            <h1 className='text-4xl font-display font-semibold leading-snug sm:text-6xl sm:leading-normal ' >Web app to desktop app in minutes</h1>
            <p className='text-xl mt-4 sm:text-2xl sm:mt-8'>Take your web app codebase and transform it into a cross platform desktop app with native functionailty.</p>
            <div className='mt-12 flex flex-col gap-4 sm:flex-row'>
                <button className='px-8 py-3 shadow-sm font-semibold bg-primary rounded-lg text-white hover:bg-opacity-30 '>Download now</button>
                <button className='px-8 py-3 font-semibold rounded-lg bg-white border border-gray-400 hover:border-gray-800' >Read Docs</button>
            
           </div>
    </div>
    </div>
  )
}

export default Hero