import React from 'react'
import  travel from '../assets/travel.png'
const Section6 = () => {
  return (
    <>
    <div className='flex items-center justify-around mt-[195px]'>
      <img src={travel} alt="" />
      <div>
        <p className=' text-[#2F327D] w-[347px] text-[40px] font-semibold'>Assessments, <span className='text-[#F4B767] '>Quizzes</span>, Tests</p>
        <p className='text-[22px] font-normal text-[#696984] w-[460px] mt-5' >Easily launch live assignments, quizzes, and tests.
Student results are automatically entered in the online gradebook.</p>
      </div>
    </div>
    </>
  )
}

export default Section6