import React from 'react'
import privae from '../assets/private.png'
const Section8 = () => {
  return (
    <>
        <div className='flex items-center justify-between mt-[195px]'>
          <img src={privae} alt="" />
          <div>
            <p className=' text-[#2F327D] w-[274px] text-[40px] font-semibold'>One-on-One, <span className='text-[#F4B767] '> Discussions</span></p>
            <p className='text-[22px] font-normal text-[#696984] w-[460px] mt-5' >Teachers and teacher assistants can talk with students privately without leaving the Zoom environment.</p>
          </div>
        </div>
    </>
  )
}

export default Section8