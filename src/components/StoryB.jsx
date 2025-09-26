import React from "react";
import { FaDownload } from "react-icons/fa";
import IMG1 from "../assets/asset 34.png"

const StoryB = () => {
  return (
    <div className="rounded-2xl flex flex-col bg-black lg:flex-row mt-12 pt-6 lg:pt-10">
      <div className="flex flex-col gap-4 p-8 lg:flex-1 lg:gap-8">
        <span class="text-gray-400 font-display font-medium">
          READY TO START BUILDING?
        </span>
        <h2 class="text-4xl text-white leading-tight lg:text-5xl">
          Create your desktop app for free*
        </h2>
        <p class="text-lg font-light text-gray-400 lg:text-xl">
          ToDesktop Builder will take you step-by-step through the process of
          creating your first desktop app in just a few minutes.
        </p>
        <button class="bg-primary text-white py-3 rounded-lg hover:bg-opacity-90 flex justify-center items-center gap-4">
          <FaDownload />
          <span>Download ToDestop Builder</span>
        </button>
        <p class="text-gray-400 text-xs italic leading-tight">
          *You can create a desktop app and run it on your computer for free.
          You will only be charged if you want to create a distributable app for
          your customers.
        </p>
      </div>
      <div class="lg:w-1/2">
                    <img src={IMG1} class="pl-12" alt="" />
                </div>
    </div>
  );
};

export default StoryB;
