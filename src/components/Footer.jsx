import React from "react";
import logofot from "../assets/footerlogo.png";
const Footer = () => {
  return (
    <>
      <div className="bg-[#252641] pt-[74px]">
        <center>
          <img src={logofot} alt="" />
        </center>
        <p className="text-[#B2B3CF] text-[26px] mt-[94px] text-center">Subscribe to get our Newsletter</p>
        <center>
            <form action=""className=" mt-[20px]" >
                <input type="text" className="w-[400px] rounded-4xl border-1 border-white h-[60px] pl-5 text-white"placeholder="Your email" />
                <button className="w-[179px] h-[60px] rounded-4xl bg-blue-500 text-white text-xl ml-[20px]">Subscribe</button>
            </form>
        </center>
        <p className="text-center text-[#B2B3CF] text-[22px] font-normal mt-[96px]">Careers | Privacy Policy | Terms & Conditions</p>
        <p className="text-center text-[#B2B3CF] text-[22px] font-normal mt-[20px]">© 2021 Class Technologies Inc. </p>
      </div>
    </>
  );
};

export default Footer;
