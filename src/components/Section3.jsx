import React from 'react'
import Section3bg from '../assets/section3-bg-img.png'
import Section3bg2 from '../assets/section3-bg-img2.png'

const Section3 = () => {
  return (
    <div>
        <div className="Section3-imgs-box flex gap-[100px] justify-center mt-[80px]">
                    <div className='bg-no-repeat  w-[600px] h-[400px] flex flex-col justify-center items-center gap-[18px]' style={{backgroundImage: `url(${Section3bg})`}}>
            <h3 className='text-white text-[32px] font-semibold text-center'>FOR INSTRUCTORS</h3>
            <button className='w-[283px] h-[80px] border-2 border-white rounded-full text-2xl text-white'>Start a class today</button>
        </div>
            <div className='bg-no-repeat  w-[600px] h-[400px] flex flex-col justify-center items-center gap-[18px]' style={{backgroundImage: `url(${Section3bg2})`}}>
            <h3 className='text-white text-[32px] font-semibold text-center'>FOR STUDENTS</h3>
            <button className='w-[283px] h-[80px] bg-[#23BDEEE5] rounded-full text-2xl text-white'>Enter access code</button>
        </div>
        </div>
    </div>
  )
}

export default Section3