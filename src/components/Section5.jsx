import React from 'react'
import qiz from '../assets/qiz.png'
const Section5 = () => {
  return (
    <>
        <h1 className='text-[#2F327D] text-center pt-30 text-4xl font-bold'>Our <span className='text-[#F4B767]'>Features</span></h1>
        <p className='text-center text-[#696984] text-2xl font-normal'>This very extraordinary feature, can make learning activities more efficient</p>
        <div className='flex items-center justify-around mt-[113px]'>
            <div>
                    <p className='text-[#2F327D] text-[40px] font-semibold w-[393px]'><span className='text-[#F4B767]'>Tools</span> For Teachers And Learners</p>
                        <p className='text-[#696984] text-[22px] font-normal w-[568px]'>Class has a dynamic set of teaching tools built to be deployed and used during class.
Teachers can handout assignments in real-time for students to complete and submit.</p>
            </div>
            <img src={qiz} alt="" />
        </div>
    </>
  )
}

export default Section5