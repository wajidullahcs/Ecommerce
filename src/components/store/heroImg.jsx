import React from 'react'
import StoreImg from '../../assets/constants/images/Store-Hero-img.png'
import { Link } from "react-router-dom";
import Catogries from './catogries'
import LaptopDetail from './laptop-detail'


const StoreImage = () => {
  return (
    <>
    <div className='flex justify-center items-center mt-8'>
      <div className='w-[80vw] h-[60vh] '>
      <img src={StoreImg} alt="store-hero-image" />


 <div className='flex justify-start items-center gap-4 bg-[#F8F8F8] p-4 cursor-pointer mt-8'>
   <Link to="/home">
  <span className='text-[#33A0FF] hover:underline'>Home /</span>
</Link>

 <Link 
  to="/laptop-detail"
  className='text-[#33A0FF] hover:underline cursor-pointer'>Laptops /</Link>
        <span>HP EliteBook 840 G6</span>
      </div>
</div>
 </div>
     
    </>
  )
}

export default StoreImage
