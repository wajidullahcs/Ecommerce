import React from "react";
import { Link } from "react-router-dom";
import Typography from "../common/typography";
import laptopImage from "../../assets/constants/images/pngwing.png";
import Rating from "@mui/material/Rating";
import { FaRegHeart } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import MicroPhone from "../../assets/constants/images/Microphone(1).png";
import MouseImg from "../../assets/constants/images/pngwing.com (4)-1.png";
import {Cards} from '../../assets/constants/store/laptop-cards';


const LaptopDetail = () => {
  return (
    <>
      <div className="flex justify-center items-center mt-8">
        <div className="w-[80vw] h-auto relative">
          <div className="flex justify-start items-center gap-4 bg-[#F8F8F8] p-4 cursor-pointer mt-8">
            <Link to="/Home">
              {" "}
              <span className="text-[#33A0FF] hover:underline">Home /</span>
            </Link>
            <span className="text-[#33A0FF] hover:underline cursor-pointer">
              Laptops /
            </span>
            <Link to="/store">
              <span>HP EliteBook 840 G6 </span>
            </Link>
          </div>

          <div className="w-[80vw] h-auto mt-8 ">
            <div className="flex">
              <div className="flex">
                {" "}

                {/* Left Side */}
                <div className="w-[336px] h-[340px] space-y-14 mt-36">
                  <img src={laptopImage} alt="laptop-img" />
                  <div className="flex w-20 h-16">
                    <img
                      src={laptopImage}
                      alt="laptop-img"
                      className="cursor-pointer hover:border-2 border-blue-400 rounded-lg"
                    />
                    <img
                      src={laptopImage}
                      alt="laptop-img"
                      className="cursor-pointer hover:border-2 border-blue-400 rounded-lg"
                    />
                    <img
                      src={laptopImage}
                      alt="laptop-img"
                      className="cursor-pointer hover:border-2 border-blue-400 rounded-lg"
                    />
                    <img
                      src={laptopImage}
                      alt="laptop-img"
                      className="cursor-pointer hover:border-2 border-blue-400 rounded-lg"
                    />
                  </div>
                </div>

                {/* Center Side */}
                <div className="w-[500px] h-[485px]">
                  <div className="flex flex-col space-y-4">
                    <Typography variant="h3" className="mt-4 font-semibold">
                      HP EliteBook 840 G6
                    </Typography>

                    <div className="flex space-x-4">
                      <Rating value={Rating} readOnly size="small" />
                      <Typography effect="muted" variant="small">
                        0 reviews
                      </Typography>
                      <Typography variant="small" className="text-blue-500">
                        Submit a review
                      </Typography>
                    </div>

                    <div className="flex items-center justify-between p-5">
                      <span className="flex gap-3">
                        {" "}
                        <Typography
                          variant="h4"
                          className="font-bold text-[#2196F3]"
                        >
                          $999
                        </Typography>
                        <Typography
                          variant="h4"
                          effect="muted"
                          className="font-bold"
                        >
                          {" "}
                          <del>$999</del>
                        </Typography>
                      </span>
                      <span className="bg-[#F8F8F8] p-3 rounded-lg">
                        <FaRegHeart size={15} />
                      </span>
                    </div>

                    <div className="flex flex-col gap-3">
                      <p className="flex">
                        <Typography variant="p">Availability:</Typography>
                        <span className="mx-32 text-gray-500"> In stock</span>
                      </p>
                      <p className="flex">
                        <Typography variant="p">Category:</Typography>
                        <span className="mx-36">Laptop</span>
                      </p>
                      <span>
                        <Typography variant="p">Free shipping</Typography>
                      </span>
                    </div>

                    <div className="flex gap-8">
                      <div className="flex items-center gap-4 bg-[#FFFFFF] p-2 rounded-md">
                        <button className="px-3 text-3xl">-</button>
                        <span>
                          {" "}
                          <Typography variant="p">1</Typography>
                        </span>
                        <button className="px-3 text-3xl">+</button>
                      </div>
                      <button className="bg-black text-white px-8 rounded-md">
                        Buy Now
                      </button>
                      <button className="bg-[#2196F3] text-white px-8 rounded-md">
                        Add To Cart
                      </button>
                    </div>

                    <div className=" flex items-center gap-6 p-4">
                      <p>Share it on</p>
                      <span className="text-blue-700 bg-[#F8F8F8] p-3 rounded-lg">
                        <FaFacebookF size={20} />
                      </span>
                      <span className="text-blue-700 bg-[#F8F8F8] p-3 rounded-lg">
                        <FaTwitter size={20} />
                      </span>
                    </div>
                  </div>
                </div>
              </div>


              {/* Right Side */}
              <div className="w-[300px] h-[700px] flex flex-col p-5">
                <p>Best Selling</p>

                <div className="w-[250px] h-[355px] flex flex-col justify-center items-center border-2 border-gray-300 rounded-lg mt-4 shadow-sm">
                  <img
                    src={MicroPhone}
                    alt=""
                    className="w-[ 201px] h-[250px]"
                  />
                  <span>
                    <Typography variant="h5" className="font-bold">
                      Product Name
                    </Typography>
                  </span>
                  <Rating value={Rating} readOnly size="small" />
                  <span className="flex gap-3">
                    {" "}
                    <Typography
                      variant="h5"
                      className="font-bold text-[#2196F3]"
                    >
                      $499
                    </Typography>
                    <Typography
                      variant="h5"
                      effect="muted"
                      className="font-bold"
                    >
                      {" "}
                      <del>300</del>
                    </Typography>
                  </span>
                </div>

                <div className="w-[250px] h-[355px] flex flex-col justify-center bg-[#6C82FB] rounded-lg mt-10 p-10  ">
                  <span>
                    <Typography variant="h5" className="font-bold">
                      Product Name
                    </Typography>
                  </span>
                  <span>
                    <Typography variant="p">
                      Lorem Ipsum dolor sit amet, consectetur adipiscing elit,
                      labor
                    </Typography>
                  </span>
                  <span>
                    {" "}
                    <Typography variant="h5" className="font-bold text-white">
                      $299
                    </Typography>
                  </span>
                  <img src={MouseImg} alt="" className="w-[ 206px] h-[206px]" />
                </div>
              </div>
            </div>
          </div>
    <div className="w-[807.99px] h-[334.34px] absolute bottom-[-90px] left-1 space-y-2 bg-[#F8F8F8] p-5 rounded-lg">
   <span className="text-blue-500 underline border-b-2">Product Infomation</span> 
   <span className="hover:text-blue-500 hover:underline mx-6 font-semibold">Reviews</span>
    <div>
      <p><Typography variant='p'>Nunc facilisis sagittis ullamcorper. Proin lectus ipsum, gravida et mattis vulputate, tristique ut lectus. Sed et lorem nunc. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Aenean eleifend laoreet congue. Vivamus adipiscing nisl ut dolor dignissim semper. Nulla luctus malesuada tincidunt. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Integer enim purus, posuere at ultricies eu, placerat a felis. Suspendisse aliquet urna pretium eros convallis interdum. Quisque in arcu id dui vulputate mollis eget non arcu. Aenean et nulla purus. Mauris vel tellus non nunc mattis lobortis. Nunc facilisis sagittis ullamcorper. Proin lectus ipsum, gravida et mattis vulputate, tristique ut lectus. Sed et lorem nunc. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae.</Typography> </p>
    </div>
     </div>

        </div>
      </div>


 {/* Title Section */}
      
   <div className="flex flex-col items-center">
  <div className="mt-40 w-[80vw] flex justify-center py-4">
    <Typography variant="h3" className="font-semibold">
      Related Products
    </Typography>
  </div>

  {/* Cards Section */}
  <div className="w-[80vw] mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
    
    {Cards.map((value, index) => (
      <div
        key={index}
        className="flex flex-col bg-[#F8F8F8] p-4 rounded-lg shadow-md"
      >
        <img src={value.image} alt={value.name} className="w-36 h-36 object-cover mx-10" />

      <Typography variant="p" className="mt-2">
  {value.name}
</Typography>

<Typography variant="h5" className="font-bold">
  {value.description}
</Typography>

<Rating value={value.rating} readOnly size="small" />


<Typography variant="h6" className="font-bold text-blue-600">
  {value.price}
</Typography>
      </div>
    ))}

  </div>
</div>

    </>
  );
};

export default LaptopDetail;
