import React from 'react'
import Header from './components/Header'
import headerbackground from './assets/header-bg.png'
import Section1 from './components/Section1'
import Section2 from './components/Section2'
import Section3 from './components/Section3'
import Section4 from './components/Section4'
import Section5 from './components/Section5'
import Section6 from './components/Section6'
import Section7 from './components/Section7'
import Section8 from './components/Section8'
import Footer from './components/Footer'
const App = () => {
  return (
    <div>
       <div className="header-bacground h-[1180px] bg-cover" style={{backgroundImage: `url(${headerbackground})`}}>
        <div className="container max-w-[100%] w-[85%] m-auto">
        <Header />
         <Section1 />
      </div>
     </div>
     <div className="max-w-[100%] w-[85%] m-auto">
      <Section2 />
      <Section3 />
      <Section4 />
      <Section5 /> 
      <Section6 />
      <Section7 />
      <Section8 />
     </div>
      <Footer />
    </div>
  )
}

export default App