import React from 'react'
import section1logo from '../assets/section1-logo.png'
const Section1 = () => {
  return (
    <div>
        <div className='section1-box flex flex-col gap-[40px] mt-[216px]'>
           <h1 className='text-[#2F327D] text-[54px] w-[681px] font-bold'><span className='text-[#F48C06]'>Studying</span> Online is now much easier</h1>
        <p className='text-[24px] text-[#464646] w-[523px]'>Skilline is an interesting platform that will teach you in more an interactive way</p>
        <div className='flex gap-[40px]'>
            <button className='w-[220px] h-[80px] rounded-[50px] text-[24px] text-white bg-[#F48C06]'>Join for free</button>
            <button className='h-[80px] rounded-[50px] text-[24px] text-[#252641] flex items-center'><img className='mt-10' src={section1logo} alt="" /> Watch how it works  </button>
        </div>
        </div>
    </div>
  )
}

export default Section1