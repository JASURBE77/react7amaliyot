import React from "react";
import logo from "../assets/header-logo.png";

const Header = () => {
  return (
    <div>
      <header>
        <nav className="flex justify-between items-center pt-7">
          <img src={logo} alt="" />
          <div className="flex gap-[80px] items-center">
            <ul className="flex gap-[80px]">
              <li>
                <a className="text-2xl font-normal text-[#252641]" href="">
                  Home
                </a>
              </li>
              <li>
                <a className="text-2xl font-normal text-[#252641]" href="">
                  Careers
                </a>
              </li>
              <li>
                <a className="text-2xl font-normal text-[#252641]" href="">
                  Blog
                </a>
              </li>
              <li>
                <a className="text-2xl font-normal text-[#252641]" href="">
                  About Us
                </a>
              </li>
            </ul>
            <div className="btns flex gap-[34px] items-center">
              <button className="text-2xl font-normal text-[#252641] w-[160px] h-[60px] rounded-4xl bg-white">
                Login
              </button>
              <button className="text-2xl font-normal text-white w-[160px] h-[60px] rounded-4xl bg-[#F48C06] hover:bg-orange-500 transition-all">
                Sign up
              </button>
            </div>
          </div>
        </nav>
      </header>
    </div>
  );
};

export default Header;
