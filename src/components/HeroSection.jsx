import React from "react";
import { FaArrowRight } from "react-icons/fa6";
import { FaFileCode } from "react-icons/fa";
import { MdOutlineComputer } from "react-icons/md";
import { TfiHandDrag } from "react-icons/tfi";

import  LifeAt1 from "../assets/asset 2.svg"
import   LifeAt2 from "../assets/asset 3.png"
import   LifeAt3 from "../assets/asset 4.png"
import   LifeAt4 from "../assets/asset 5.png"
import   LifeAt5 from "../assets/asset 6.png"
import   LifeAt6 from "../assets/asset 7.png"
import   LifeAt7 from "../assets/asset 8.png"
import   LifeAt8 from "../assets/asset 9.png"
import   LifeAt9 from "../assets/asset 10.png"
import   LifeAt10 from "../assets/asset 12.png"
import   LifeAt11 from "../assets/asset 13.png"
import   LifeAt12 from "../assets/asset 14.png"
import   LifeAt13 from "../assets/asset 15.png"
import   LifeAt14 from "../assets/asset 16.png"
import   LifeAt15 from "../assets/asset 17.png"
import   LifeAt16 from "../assets/asset 18.png"
import   LifeAt17 from "../assets/asset 19.png"
import   LifeAt18 from "../assets/asset 20.png"
import   LifeAt19 from "../assets/asset 21.png"
import   LifeAt20 from "../assets/asset 22.png"
import   LifeAt21 from "../assets/asset 23.png"
import   LifeAt22 from "../assets/asset 24.png"
import   LifeAt23 from "../assets/asset 25.png"
import   LifeAt24 from "../assets/asset 26.png"



const HeroSection = () => {



  return (

   <div className="mt-16">
      <div className="min-h-screen bg-gradient-to-b from-purple-50 via-orange-50 to-transparent">
      <div className="max-w-4xl mx-auto px-6 pt-6 pb-32 flex flex-col sm:items-center sm:text-center sm:pt-12">
        <div
          className="flex my-6 gap-2 items-center border border-yellow-300
             bg-yellow-50 rounded-lg px-3 py-1 w-fit shadow-md hover:shadow-lg hover:-translate-y-1 transition group"
        >
          <div className="w-2 h-2 bg-yellow-400 rounded-full border border-yellow-600"></div>
          <p className="font-display font-medium text-yellow-600">
            v0.21:{" "}
            <span className="text-yellow-800">Find-in-page bug fixes</span>{" "}
          </p>
          <FaArrowRight className="text-yellow-600 group-hover:translate-x-1 transition duration-300" />
        </div>
        <div className=" hidden sm:flex gap-8 my-6  ">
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
        <h1 className="text-4xl font-display font-semibold leading-snug mt-4 sm:text-6xl sm:leading-normal">Web app to desktop app in minutes</h1>
        <p className="text-xl mt-4 sm:text-2xl sm:mt-8">Take your web app codebase and transform it into a cross platform desktop app with native functionailty.</p>
         <div className="mt-12 flex flex-col gap-4 sm:flex-row">
            <button className="px-8 py-3 shadow-sm  font-semibold bg-primary rounded-lg text-white hover:bg-opacity-90">Download now</button>
            <button className="px-8 py-3 font-semibold rounded-lg bg-white border border-gray-400 hover:border-gray-800">Read Docs</button>
         </div>
      </div>

        <div className=" flex flex-col gap-10  container mb-35">
       
             <div className="flex justify-center gap-2">
              <img src={LifeAt1} alt=""className="translate-y-2" />
              <span className="font-semibold">APPS POWERED BY TODESKTOP</span>
              <img src={LifeAt1} alt=""className=" translate-y-2  -scale-x-100 " />
             </div>

             <div id="lines-group" className="flex flex-col gap-4 ">
              <div id="line1" className="flex gap-4  overflow-x-auto no-scrollbar   ">
                
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt2}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >Unbounce</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt3}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >Unbounce</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt4}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >LifeAt</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt5}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >Unbounce</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt6}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >LifeAt</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt7}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >Unbounce</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt8}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >LifeAt</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt9}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >Unbounce</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt10}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >LifeAt</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt11}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >Unbounce</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt12}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >LifeAt</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt13}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >Unbounce</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt14}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >LifeAt</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt15}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >Unbounce</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt17}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >LifeAt</span>
                </div>
             
              </div>
              <div id="line2" className="flex gap-4  overflow-x-auto no-scrollbar ">
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt2}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >Unbounce</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt3}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >Unbounce</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt4}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >LifeAt</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt5}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >Unbounce</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt6}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >LifeAt</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt7}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >Unbounce</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt8}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >LifeAt</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt9}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >Unbounce</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt10}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >LifeAt</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt11}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >Unbounce</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt12}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >LifeAt</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt13}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >Unbounce</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt14}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >LifeAt</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt15}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >Unbounce</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt17}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >LifeAt</span>
                </div>

              </div>
              <div id="line3" className=" flex md:hidden gap-4  overflow-x-auto no-scrollbar ">
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt2}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >Unbounce</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt3}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >Unbounce</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt4}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >LifeAt</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt5}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >Unbounce</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt6}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >LifeAt</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt7}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >Unbounce</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt8}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >LifeAt</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt9}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >Unbounce</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt10}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >LifeAt</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt11}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >Unbounce</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt12}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >LifeAt</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt13}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >Unbounce</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt14}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >LifeAt</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt15}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >Unbounce</span>
                </div>
                <div className="flex flex-col justify-center gap-2 items-center min-w-24 min-h-24 bg-white rounded-xl border border-gray-300 md:min-h-32 md:min-w-32">
                  <img src={LifeAt17}alt="" className="w-12 h-12 md:w-16 md:h-16"/>
                  <span className="text-[12px] font-semibold lg:text-[16px]" >LifeAt</span>
                </div>

              </div>

           
          

             </div>

        </div>
        
    </div>
   </div>
   
  );
};

export default HeroSection;
