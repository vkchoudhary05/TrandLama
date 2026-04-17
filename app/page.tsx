import Image from "next/image";
import ProductList from "./components/ProductList";

export default function Home() {
  return (

  
    <div className="">

      <div className="relative aspect-[3/1] mb-8">

         <Image src="/featured.png" alt="Featured Image" fill />


      </div>
    
<ProductList/>
    </div>

  
  )
}
