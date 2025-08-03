import React from 'react'
import Google from '../assets/google.png'
import Neftlix from '../assets/neftlix.png'
import Airbnb from '../assets/airbnb.png'
import Amazon from '../assets/amazon.png'
import Facebook from '../assets/facebook.png'
import Grab from '../assets/grab-logo.png'

const Section2 = () => {
  return (
    <div>
        <h2 className='text-[28px] font-medium text-[#696984] text-center font-sans mt-[100px]'>Trusted by 5,000+ Companies Worldwide</h2>
        <div className='section2-box-imgs flex justify-center gap-[74px] items-center mt-[52px]'>
            <img src={Google} alt="" />
            <img src={Neftlix} alt="" />
            <img src={Airbnb} alt="" />
            <img src={Amazon} alt="" />
            <img src={Facebook} alt="" />
            <img src={Grab} alt="" />
        </div>
        <h3 className='text-[44px] text-[#2F327D] font-semibold text-center mt-[100px]'>What is <span className='text-[#F48C06]'>Skilline?</span></h3>
        <p className='w-[1004px] text-center text-[#696984] text-2xl m-auto mt-[20px]'>Skilline is a platform that allows educators to create online classes whereby they can store the course materials online; manage assignments, quizzes and exams; monitor due dates; grade results and provide students with feedback all in one place.</p>
    </div>
  )
}

export default Section2