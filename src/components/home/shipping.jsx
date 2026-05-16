import React from 'react'
import {shippingComponent} from '../../assets/constants/shappingComponent'
import Typography from '../common/typography'

const Shipping = () => {
  return (
    <div className='flex justify-center items-center mt-10'>
      <div className='w-[80vw] h-auto flex justify-between items-center cursor-pointer' >
        {
            shippingComponent.map((item, index) =>{
                return(
                    <div key={index} className='flex flex-col justify-center items-center gap-2 w-[23vw]'>
                        <span className='text-[#2196F3]'>{item.icon}</span>
                        <Typography variant='h4' className="font-bold">{item.Heading}</Typography>
                        <Typography variant='p'>{item.Description}</Typography>
                    </div>
                )
            })
        }
      </div>
    </div>
  )
}

export default Shipping
