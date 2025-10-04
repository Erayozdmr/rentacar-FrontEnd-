import React from 'react'
import {
  Sheet,
  SheetContent,

  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../../../../components/ui/sheet"
import { MenuIcon } from 'lucide-react'
import navigationLink from '../../../../lib/NavigationLink'
import Link from 'next/link'
const MobileMenu = () => {
  return (
<Sheet>
  <SheetTrigger>
    <MenuIcon size={30}/>
  </SheetTrigger>
  <SheetContent>
    <SheetHeader>
      <SheetTitle className="text-2xl text-center p-4">RENT A CAR</SheetTitle>
  <div>
    {navigationLink.map((item,index)=>(
        <Link key={index} href={item.href}>
            <div className='flex text-xl items-center gap-5 py-6'>
            {item.icon}
            {item.name}
            </div>
        </Link>
    ))}
  </div>
    </SheetHeader>
  </SheetContent>
</Sheet>
  )
}

export default MobileMenu