import React from "react";
import { TiTick } from "react-icons/ti";
import IMG1 from "../assets/asset 32.svg";
import IMG2 from "../assets/asset 33.jpeg";
import IMG3 from "../assets/asset 34.png";

const Story = () => {
  return (
    <div className="">
      <h1 className="text-4xl text-center sm:font-semibold mb-14 sm:text-5xl ">
        Customer stories
      </h1>
      <div className="rounded-xl border border-gray-200 flex flex-col lg:flex-row items-end">
        <div className="flex flex-col gap-12 p-8">
          <div className="h-4 w-fit">
            <img src={IMG1} alt="" />
          </div>
          <h3 class="text-xl leading-relaxed">
            ClickUp used ToDesktop to get their desktop app in front of
            customers in days instead of months.
          </h3>
          <div className="flex gap-3 flex-wrap">
            <div className="flex gap-2 items-center justify-center bg-yellow-50 border border-yellow-300 w-fit px-3 py-1 rounded-md text-yellow-800">
              <TiTick />
              <span className="font-display font-medium">Chromeless UI</span>
            </div>
            <div class="flex gap-2 items-center justify-center bg-yellow-50 w-fit border border-yellow-300 px-3 py-1 rounded-md text-yellow-800">
              <TiTick />
              <span class="font-display font-medium">Native spellcheck</span>
            </div>
            <div class="flex gap-2 items-center justify-center bg-yellow-50 w-fit border border-yellow-300 px-3 py-1 rounded-md text-yellow-800">
              <TiTick />
              <span class="font-display font-medium">Task time in menubar</span>
            </div>
            <div class="flex gap-2 items-center justify-center bg-yellow-50 w-fit border border-yellow-300 px-3 py-1 rounded-md text-yellow-800">
              <TiTick />
              <span class="font-display font-medium">
                Notification count in the dock
              </span>
            </div>
            <div class="flex gap-2 items-center justify-center bg-yellow-50 w-fit border border-yellow-300 px-3 py-1 rounded-md text-yellow-800">
              <TiTick />
              <span class="font-display font-medium">
                Global hotkey to create task
              </span>
            </div>
          </div>
          <p class="text-lg font-light text-gray-500">
            “ToDesktop provided us with a{" "}
            <span class="text-gray-800">polished desktop app</span> in no time.
            Their expert team guided us through a smooth migration from our
            outdated legacy desktop app, enabling us to deliver{" "}
            <span class="text-gray-800">new and improved features</span> to our
            customers within days.”
          </p>
          <div className="flex gap-4">
            <div className="w-12">
              <img src={IMG2} alt="" className="rounded-full" />
            </div>
            <div className="flex flex-col">
              <h3 className="text-lg">Zeb Evans</h3>
              <p className="text-lg font-light">
                Founder & CEO,<span className=""> ClickUp</span>
              </p>
            </div>
          </div>
        </div>
         <div className="">
            <img src={IMG3} alt=""className="rounded-xl" />
        </div>
      </div>
     
    </div>
  );
};

export default Story;
