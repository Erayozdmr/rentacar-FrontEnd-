import React from 'react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../../../components/ui/dropdown-menu"
import { UserCircle } from 'lucide-react'
import { Button } from '../../../../components/ui/button'
import { useRouter } from 'next/navigation'
const UserLogin = () => {

    const router=useRouter()

    const handleLogout=()=>{
        localStorage.removeItem("token")
        router.push("/login")
    }
  return (
    <div><DropdownMenu>
  <DropdownMenuTrigger><UserCircle className='cursor-pointer' size={30}/></DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuLabel>
        <Button onClick={handleLogout}  variant={"ghost"}>Çıkış Yap</Button>
    </DropdownMenuLabel>
 
  </DropdownMenuContent>
</DropdownMenu></div>
  )
}

export default UserLogin