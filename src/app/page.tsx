import Image from "next/image";
import FeaturedProducts from "./_components/FeaturedProducts/FeaturedProducts";
import Slider from "./brands/Slider/Slider";
import img1 from "../../assets/images/img1.webp";
import img2 from "../../assets/images/img2.webp";
import img3 from "../../assets/images/img3.webp";
// import HomeCategories from "./_components/HomeCategories/HomeCategories";
import { lazy , Suspense } from "react";




const LazyHomeCategoriesComponent =   lazy( () => import( "./_components/HomeCategories/HomeCategories")  )

export default function Home() {
  return <>   
<Slider heightClass="h-115 w-380" listOfImages={[img1.src ,img2.src ,img3.src]} />

<Suspense fallback={<div className="h-75 text-white text-4xl font-bold flex justify-center items-center">
</div>}>

  < LazyHomeCategoriesComponent/>
</Suspense>




  <FeaturedProducts/>
  </>
  
}
