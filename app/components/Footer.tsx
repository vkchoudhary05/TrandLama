import Image from "next/image";
import Link from "next/link";
const Footer = () => {
    return (
        <div className="mt-16 flex flex-col gap-8 items-center md:flex-row md:items-start justify-between bg-gray-800 md:gap-0 p-4 rounded-lg">
            <div className=" flex flex-col gap-4 items-center md:items-start" >
                <Link href="/" className="flex items-center">
                    <Image src="/logo.png" alt="TrendLama" width={36} height={36} className="h-8 w-auto" />
                    <p className="hidden md:block text-md font-medium tracking-wider text-white">TrendLama</p>
                </Link>
                <p className="text-sm text-white">
                    @2024 TrendLama. All rights reserved.
                </p>

                <p className="text-sm text-amber-200">
                    All rights reserved.
                </p>
            </div>
            <div className=" flex flex-col gap-4 items-center md:items-start" >

                <p className="text-sm text-amber-50">Link</p>
                <Link href="/about" className="text-sm text-amber-200 hover:text-white">
                    About Us
                </Link>
                <Link href="/contact" className="text-sm text-amber-200 hover:text-white">
                    Contact
                </Link>
                <Link href="/privacy" className="text-sm text-amber-200 hover:text-white">
                    Privacy Policy
                </Link>
            </div>


                <div className=" flex flex-col gap-4 items-center md:items-start" >

                <p className="text-sm text-amber-50">Link</p>
                <Link href="/about" className="text-sm text-amber-200 hover:text-white">
                    About Us
                </Link>
                <Link href="/contact" className="text-sm text-amber-200 hover:text-white">
                    Contact
                </Link>
                <Link href="/privacy" className="text-sm text-amber-200 hover:text-white">
                    Privacy Policy
                </Link>
            </div>


                <div className=" flex flex-col gap-4 items-center md:items-start" >

                <p className="text-sm text-amber-50">Link</p>
                <Link href="/about" className="text-sm text-amber-200 hover:text-white">
                    About Us
                </Link>
                <Link href="/contact" className="text-sm text-amber-200 hover:text-white">
                    Contact
                </Link>
                <Link href="/privacy" className="text-sm text-amber-200 hover:text-white">
                    Privacy Policy
                </Link>
            </div>

                
        </div>
    )
}

export default Footer;