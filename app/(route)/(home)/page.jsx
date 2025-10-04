import React from 'react'
import SectionOneHome from './_component/sections/SectionOneHome'
import SectionTwoHome from './_component/sections/SectionTwoHome'
import SectionThreeHome from './_component/sections/SectionThreeHome'
import SectionFourHome from './_component/sections/SectionFourHome'
import SectionFiveHome from './_component/sections/SectionFiveHome'

const HomePage = () => {
  return (
    <div>
    <div className='relative'>
      <SectionOneHome/>
      <SectionTwoHome/>
      
    </div>
    <SectionThreeHome/>
    <SectionFourHome/>
    <SectionFiveHome/>
    </div>
  )
}

export default HomePage