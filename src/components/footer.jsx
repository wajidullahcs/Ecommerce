import React from 'react'
import Typography from './common/typography'
import { RiInstagramFill } from "react-icons/ri";
import { FaYoutube } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom";



const Footer = () => {
  return (
    <>
      <div className='flex w-[1366px] h-[325px] bg-[#F8F8F8] mt-12 border-6'>
    <div className='flex items-center justify-evenly w-[1366px]'>

<div className='flex flex-col gap-7 w-[263.41px] h-[118.27px]'>
      <Typography variant='h5' className="text-[#2196F3] font-bold">Store Name</Typography>
      <Typography variant='p'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever.Since the 1500s, when an unknown printer.</Typography>
</div>

<div className='flex flex-col gap-3 w-[104px] h-[157.98px]'>
<Typography variant='h5' className='font-semibold'>Useful Link</Typography>

<Typography variant='p'> <Link to="/home">Home</Link> </Typography>
<Typography variant='p'> <Link to="/store">  Store</Link> </Typography>
<Typography variant='p'> <Link to="/Accessories">Accessories</Link> </Typography>
<Typography variant='p'> <Link to= '/aboutus'> About Us</Link></Typography>
</div>

<div className='flex flex-col gap-3 w-[120px] h-[157.98px]'>
<Typography variant='h5' className='font-semibold'>Our Offers</Typography>
<Typography variant='p'>About Us</Typography>
<Typography variant='p'>Infomation </Typography>
<Typography variant='p'>Privacy Policy</Typography>
<Typography variant='p'>Terms & Conditions</Typography>
</div>

<div className='flex flex-col gap-6 w-[503px] h-[135px]'>
<Typography variant='p' className='font-semibold text-[#2196F3]' >Subscribe to our emails</Typography>
<Typography variant='h4' className='font-bold'>For latest News & Updates</Typography>
<div>
  <label htmlFor="email"></label>
  <input type="email" placeholder='Enter your Email'className='p-2 w-[353px]' />
  <button className='px-6 py-2 bg-[#2E90E5] text-lg text-white font-semibold' onClick={() => alert('Save Your Email Successfully')}>Subscribe</button>
</div>
</div>


    </div>
  </div>

<div className='flex justify-between w-full  bg-[#F8F8F8] px-16 '>
  <div>
    <Typography variant='p'>© 2023 WQsoftwares Inc. All rights reserved.</Typography>
  </div>
  <div className='flex gap-3 cursor-pointer'>
<span onClick={() => window.open("https://www.instagram.com", "_blank")}>
  <RiInstagramFill />
</span>
<span onClick={() => window.open("https://www.youtube.com", "_blank")}><FaYoutube /></span>
<span onClick={() => window.open("https://www.facebook.com", "_blank")}><FaFacebookF /></span>
<span onClick={()=> window.open("https://www.twitter.com", "_blank")}><FaTwitter /></span>
</div>
</div>

    </>
  )
}

export default Footer
