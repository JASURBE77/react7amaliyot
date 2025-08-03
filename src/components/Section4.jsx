import React from 'react'
import play from '../assets/img-play.png'
const Section4 = () => {
  return (
    <>
<div className='flex items-center justify-around mt-[140px]'>
  <div>
        <div className='w-[73px] h-[73px] rounded-full bg-[#F48C06] absolute z-[-1] -ml-5 -mt-3'></div>
      <h3 className='text-[#2F327D] w-[655px] text-[36px] font-medium'>Everything you can do in a physical classroom, <span className='text-[#F48C06]'>you can do with Skilline</span></h3>
      <p className='w-[730px] text-2xl text-[#696984] font-normal mt-[30px]'>Skilline’s school management software helps traditional and online schools manage scheduling, attendance, payments and virtual classrooms all in one secure cloud-based system.</p>
      <u className='text-[#696984]'><a href="" className='text-2xl mt-[30px] text-[#696984]'>Learn more</a></u>
</div>
<img src={play} alt="" />
</div>
    </>
  )
}

export default Section4