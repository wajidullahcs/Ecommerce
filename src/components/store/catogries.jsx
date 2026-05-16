import React from 'react'
import {category } from '../../assets/constants/store/cotogries'
import { StoreCards } from '../../assets/constants/store/storeCards'
import Typography from '../common/typography'
import Rating from "@mui/material/Rating";



const Catogries = () => {
  return (
    <>
    <div className='flex justify-center items-center'>
    <div className='w-[80vw] h-auto flex gap-8  mt-10'>


    {/* Start Left Side */}

    <div className='w-[270px] h-[300px] flex flex-col'>
    <div className='w-[270px] h-[300px] bg-[#F8F8F8] p-4 space-y-4'>
  
  <Typography variant='h5' className="font-bold">
    All Categories
  </Typography>

  <div className='space-y-2'>

{category.map((item, index) => (

  <div key={index} className='flex justify-between items-center'>
    
    <div className='flex items-center'>
      <input type="checkbox" className='mr-2' />
      <Typography variant='p'>{item.name}</Typography>
    </div>
    <Typography variant='p'>{item.count}</Typography>

  </div>

))}

  </div>
</div>

<div className='w-[270px] h-[144px] bg-[#F8F8F8] mt-5 p-5 space-y-3'>
    <Typography variant='h5'className='font-bold'>PRICES</Typography>
    <Typography variant='p'>Ranger: <span className='mx-6'>$599 - $999</span></Typography>
    <input type="range" />

 </div>


<div className='w-[270px] h-[244px] bg-[#F8F8F8] mt-5 p-5 space-y-3 flex flex-col'>
    <Typography variant='h5'className='font-bold'>BRAND</Typography>

    <div className='flex justify-between'>
  <Typography effect="muted" variant="p">Apple</Typography>
  <Typography variant='p' effect='muted'>50</Typography>
</div>

<div className='flex justify-between'>
  <Typography variant='small'  effect="muted" >HP</Typography>
  <Typography variant='small'  effect="muted">27</Typography>
</div>

<div className='flex justify-between'>
  <Typography variant='small'  effect="muted">SAMSUNG</Typography>
  <Typography variant='small'  effect="muted">38</Typography>
</div>

<div className='flex justify-between'>
  <Typography variant='small'  effect="muted">Dell</Typography>
  <Typography variant='small'  effect="muted">45</Typography>
</div>

</div>


<div className='bg-[#F8F8F8] mt-3 flex justify-center items-center p-4'>
    <button>More</button>
</div>

    </div>



    {/*Start Right Side  */}
<div className='w-[800px] h-auto'>
<div className='w-[800px] h-[58px] bg-[#F8F8F8] flex justify-between p-4'>
<div className='flex items-center gap-6'>
    <Typography variant='p'>50 items</Typography>
    <Typography variant='p'>Sort By</Typography>
    <select name="product" >
        <option value="product">Name</option>
        <option value="Mouse">Mouse</option>
        <option value="Laptop">Laptop</option>
        <option value="printer">printer</option>
        <option value="charger">charger</option>
        <option value="Destop">Destop</option>
    </select>
</div>
<div className='flex items-center gap-3'>
    <Typography variant='p'>Show</Typography>
     <select name="number" >
        <option value="number">12</option>
        <option value="number">11</option>
        <option value="number">10</option>
        <option value="number">09</option>
        <option value="number">08</option>
        <option value="number">07</option>
    </select>
</div>


</div>

<div className='flex flex-wrap gap-8 mt-8'>
{StoreCards.map((property, index) => {
  return (
    <div key={property.id} className='w-[245px] h-[270px] flex flex-col gap-3 bg-[#F8F8F8] p-8 rounded-lg relative'>

 {( index === 0 || index === 4 || index === 6 || index === 10 ) &&(
    <Typography variant="p"
    className="absolute bg-[#2196F3] text-white rounded-xl px-2 top-2 left-2">
     new
    </Typography>
  )}
      <img 
        src={property.image} 
        alt={property.name} 
        className='w-[120] h-[120px] object-cover'
      />
      <div className=''>
      <Typography variant="p">{property.name}</Typography>
      <Typography variant='h6'>{property.descritpion}</Typography>
      <Typography variant='h5' className='text-[#2196F3] font-bold'>{property.price}</Typography>
       <Rating value={property.rating} readOnly size="small" />
       </div>
    </div>
  )
})}
</div>












</div>





        </div>
      </div>
    </>
  )
}
export default Catogries
