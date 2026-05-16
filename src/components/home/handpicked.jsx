import React from 'react'
import { products } from '../../assets/constants/constant'
import Typography from '../common/typography'
import img1 from "../../assets/constants/images/card1.png"
import Rating from "@mui/material/Rating";

const Handpicked = () => {
  return (
    <div className='w-[80vw] mx-auto flex flex-col'>

      <Typography variant="h4" className="font-bold p-5 mx-[400px]">
        Handpicked by our techies
      </Typography>
      <div className="flex gap-6 justify-center items-center">
        <div className="w-[476px] h-[500px] border flex flex-col justify-center bg-[#F8F8F8] rounded-xl">
          <Typography variant="h6" className="font-bold text-[#2196F3] ml-2">
            $1800
          </Typography>
        
          <img src={img1}alt="computer img"
            className="w-[336px] h-[336px] ml-12"
          />
            <div className='ml-4'>
          <Typography variant="p" className="mt-2">Desktop</Typography>
          <Typography variant="h6" className="font-semibold">High End gaming Pc</Typography>
          <Rating name="size-small" defaultValue={4} size="small" />
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex flex-col gap-2 flex-shrink-0 space-x-3">

          {/* TOP CARDS */}
          <div className="flex gap-4">
            {products?.slice(1, 3).map((product, index) => (
              <div key={index} className='bg-[#F8F8F8] w-[276px] h-[283px] p-3 rounded-lg relative'>

                <img src={product.image} className='w-[230px] h-[155px] mt-8' alt={product.title} />

                <Typography variant="p">{product.category}</Typography>

                <Typography variant="h6">{product.title}</Typography>

                <Typography variant="h6" className="text-[#2196F3] font-semibold absolute top-2 left-2">
                  {product.price}
                </Typography>

                <Rating value={product.rating} readOnly size="small" />
              </div>
            ))}
          </div>

          {/* BOTTOM CARDS */}
          <div className="flex gap-2">
            {products?.slice(3).map((product, index) => (
              <div key={index} className='bg-[#F8F8F8] w-[181px] h-[219px] p-3 rounded-lg relative'>

                <img src={product.image} className='w-[100px] h-[90px] m-4' alt={product.title} />

                <Typography variant="p">{product.category}</Typography>

                <Typography variant="h6">{product.title}</Typography>

                <Typography variant="h6" className="text-[#2196F3] font-semibold absolute top-2 left-2">
                  {product.price}
                </Typography>
                <Rating value={product.rating} readOnly size="small" />
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  )
}

export default Handpicked