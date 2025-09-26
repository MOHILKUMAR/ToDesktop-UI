import React from 'react'
import { FiTwitter } from "react-icons/fi";
import { FiGithub } from "react-icons/fi";
import LOGO from "../assets/asset 0.png"

const Footer = () => {
  return (
    <div className='container'>
       <div className=' rounded-lg  border  border-gray-200 lg:border-none lg:bg-gray-50 bg-gray-50 flex flex-col lg:flex-row-reverse items-center px-8 py-12 gap-8'>
         <a href="#" class="font-light font-display">Documentation</a>
         <div className='flex gap-8 text-lg'>
            <FiTwitter className="text-gray-600 hover:text-gray-900"/>
            <FiGithub className="text-gray-600 hover:text-gray-900" />
         </div>
          
             <a href="#" id="brand" class="flex gap-2 items-center flex-1">
                <img class="object-cover max-w-12 max-h-12" src={LOGO} alt="Logo " />
                <span class="text-lg font-medium font-display">ToDesktop</span>
            </a>
           
        
       </div>
       <p class="text-sm text-gray-400 text-center mt-10">© 2024 ToDesktop, Inc. All rights reserved.</p>
    </div>
  )
}

export default Footer