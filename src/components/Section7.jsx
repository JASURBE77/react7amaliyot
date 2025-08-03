import React from 'react'
import gredebok from '../assets/gradebok.png'
const Section7 = () => {
  return (
    <>
                <div className='flex items-center justify-between mt-[113px]'>
                    <div>
                            <p className='text-[#2F327D] text-[40px] font-semibold w-[420px]'><span className='text-[#F4B767]'>Class Management </span>Tools for Educators</p>
                                <p className='text-[#696984] text-[22px] font-normal w-[570px]'>Class provides tools to help run and manage the class such as Class Roster, Attendance, and more. With the Gradebook, teachers can review and grade tests and quizzes in real-time.</p>
                    </div>
                    <img src={gredebok} alt="" />
                </div>
    </>
  )
}

export default Section7