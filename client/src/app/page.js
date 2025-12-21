import Banners from "@/components/Banners";
import CatSlider from "@/components/CatSlider";
import HomeSlider from "@/components/HomeSlider";
import PopularProducts from "@/components/PopularProducts";
import ProductRow from "@/components/ProductRow";
import ProductSlider from "@/components/ProductSlider";
import Link from "next/link";
import { MdOutlineArrowRightAlt } from "react-icons/md";

export default function Home() {
  return (
    <>
      <div className="sliderWrapper bg-[#f1f1f1] py-5 pb-0">
        <HomeSlider />
        <CatSlider />
        <PopularProducts />
        <Banners />

        <ProductRow title={"Latest Products"} />
        <ProductRow title={"Featured Products"} />
        <ProductRow title={"Breaksfast & Dairy"} />

      </div>
    </>
  );
}
