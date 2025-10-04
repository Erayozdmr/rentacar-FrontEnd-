import React from 'react'
import Header from '../components/header/Header'
import Footer from '../components/footer/Footer'



const LayoutRoute = ({children}) => {
  return (
    <div>
      <Header/>
      <div className=''>
      {children}
      </div>
     <div className='min-h-52'></div>
      <Footer/>
      </div>
  )
}

export default LayoutRoute