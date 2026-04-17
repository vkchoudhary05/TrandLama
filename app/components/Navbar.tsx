import Image from "next/image";
import Link from "next/link";
import Searchbar from "./SearchBar";
import {Bell,House,ShoppingCart} from "lucide-react";

const Navbar = () => {
    return (
  <nav className="w-full flex items-center justify-between border-b border-gray-300 pb-2 ">
    {/* Left */}

    
<Link href="/" className="flex items-center">
<Image src="/logo.png" alt="TrendLama" width={36} height={36} className="h-8 w-auto" />

<p className="hidden md:block text-md font-medium tracking-wider text-gray-900">TrendLama</p>

</Link>

{/* Right */}

<div className=" flex items-center gap-6">
    <Searchbar/>

    <Link href="/">
    <House className="w-4 h-4 text-gray-900"/>
    </Link>

    <Link href="/">
    <Bell className="w-4 h-4 text-gray-900"/>
    </Link>

    <Link href="/">
    <ShoppingCart className="w-4 h-4 text-gray-900"/>
    </Link>

    <Link href="login/signIn">
    
        Sign In
   
    </Link>


</div>

  </nav>

    )
}

 export default Navbar;