import React from "react";

import { IoMenu } from "react-icons/io5";
import { IoMdClose } from "react-icons/io";
import { FaArrowRight } from "react-icons/fa6";
import { useState } from "react";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);

  const handleMenu = () => {
    setShowMenu(!showMenu);
  };

  return (
    <div className="p-3 flex bg-white justify-between items-center fixed top-0 left-0 right-0 z-20 shadow-md ">
      <a href="#" className="flex items-center flex-1">
        <span className="text-lg font-medium  font-display ">ToDeskTop</span>
      </a>

      <div id="nav-Menu" className=" hidden  lg:flex gap-12">
        <a href="#" className="font-medium  hover:text-primary">
          Pricing
        </a>
        <a href="#" className="font-medium  hover:text-primary">
          Docs
        </a>
        <a href="#" className="font-medium  hover:text-primary">
          Catalog
        </a>
        <a href="#" className="font-medium  hover:text-primary">
          Blog
        </a>
        <a href="#" className="font-medium  hover:text-primary">
          Login
        </a>
      </div>

      <div className="hidden lg:flex justify-end flex-1">
        <button className="flex gap-2 items-center border border-gray-400 px-6 py-2 rounded-lg hover:border-gray-600 ">
        <span>Electron Developers</span>
        <FaArrowRight />
      </button>
      </div>

      <button className="p-2 lg:hidden" onClick={handleMenu}>
        <IoMenu className="text-gray-900 h-8 w-12" />
      </button>

      {showMenu && (
        <div className=" fixed bg-white z-10 md:hidden inset-0 p-3">
          <div className="flex justify-between">
            <a href="#" className="flex items-center">
              <span className="text-lg font-medium  font-display ">
                ToDeskTop
              </span>
            </a>

            <button className="p-2 md:hidden" onClick={handleMenu}>
              <IoMdClose className="text-gray-900 h-8 w-12" />
            </button>
          </div>
          <div className="mt-6 ">
            <a
              href="#"
              className="font-medium m-3 p-3 hover:bg-gray-50 block rounded-lg"
            >
              Pricing
            </a>
            <a
              href="#"
              className="font-medium m-3 p-3 hover:bg-gray-50 block rounded-lg"
            >
              Docs
            </a>
            <a
              href="#"
              className="font-medium m-3 p-3 hover:bg-gray-50 block rounded-lg"
            >
              Changelog
            </a>
            <a
              href="#"
              className="font-medium m-3 p-3 hover:bg-gray-50 block rounded-lg"
            >
              Blog
            </a>
            <a
              href="#"
              className="font-medium m-3 p-3 hover:bg-gray-50 block rounded-lg"
            >
              Login
            </a>
          </div>
          <div className="h-[1px] bg-gray-300"></div>
          <button className=" w-full flex gap-2 items-center mt-6 px-6 py-4 rounded-lg hover:bg-gray-50 ">
            <span>Electron Developers</span>
            <FaArrowRight />
          </button>
        </div>
      )}
    </div>
  );
};

export default Navbar;
