"use client"
import {  User, UserCircle } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import {  usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import MobileMenu from './_component/MobileMenu'
import navigationLink from '../../../lib/NavigationLink'
import UserLogin from './_component/UserLogin'
import Favorite from './_component/Favorite'

const Header = () => {
    const [Islogin,setIslogin]=useState(false)
    
    
 
useEffect(()=>{

        const token=localStorage.getItem("token")
 if (token) {
    setIslogin(true)
  }



},[])
        const pathname =usePathname()
       
  return (
    <div>
    <div className='mx-auto container  px-6'>
        <div className='flex justify-between items-center '>
            <div>
                <Link href="/">
                <Image src="/logo/logo.png" width={150} height={150} alt='logo'/>
                </Link>
            </div>
    <div className='md:flex hidden gap-12'>
        {navigationLink.map((item,index)=>(
            <div className={`text-xl p-2 ${pathname===item.href ?("text-[#4E71FF]  "):("text-gray-500")}`} key={index}>
                <Link className='flex gap-1 items-center justify-center' href={item.href}>
               {item.icon}
                {item.name}
                
                </Link>
            </div>
        ))}
    </div>
    <div className='flex items-center gap-4 justify-center'>
        
        {Islogin ?(
            <div className='flex justify-center items-center gap-4'>
<Favorite />
<UserLogin/>
                
            </div>


        ):(
            <Link href="/login">
            <User size={30}/>
              </Link>
        )}
        
      
        <div className='md:hidden flex items-center'>      
              <MobileMenu/>
        </div>
 
    </div>
   
    </div>



    </div>
     <div className='bg-black min-w-vh h-[1px] '></div>
    </div>
  )
}

export default Header