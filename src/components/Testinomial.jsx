import React from "react";
import { IoCodeSlashSharp } from "react-icons/io5";
import IMG1 from "../assets/asset 35.png";
import IMG2 from "../assets/asset 36.jpeg";

const Testinomial = () => {
  return (
    <div className="flex flex-col lg:flex-row justify-between gap-4 mt-6">
      <div className="rounded-2xl gradient-hover-outer group">
        <div className="rounded-2xl p-6 gradient-hover-inner flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-200 flex items-center justify-center rounded-full">
              <IoCodeSlashSharp className="text-indigo-800" />
            </div>
            <h3>Native APIs</h3>
          </div>
          <p class="text-lg font-light">
            What sets ToDesktop apart is its seamless integration with native
            APIs using our existing web codebase. By tapping into APIs like Tray
            and Notifications, we've crafted an exceptionally polished desktop
            user experience.
          </p>
          <div className="flex gap-4">
            <div className="flex">
              <div className="-mr-3 w-12 h-12 flex justify-center items-center rounded-full overflow-hidden border border-white">
                <img src={IMG1} alt="" className="rounded-full" />
              </div>
              <div className="w-12 h-12 rounded-full overflow-hidden border border-white">
                <img src={IMG2} alt="" />
              </div>
              
            </div>
               <div class="flex flex-col">
                <h3>Rick Pastoor</h3>
                <a href="#" class="anchor-hover w-fit text-gray-500">
                  Rise
                </a>
              </div>
          </div>
         
        </div>
      </div>
    </div>
  );
};

export default Testinomial;
