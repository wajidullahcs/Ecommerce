import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import HeroImg from "../../assets/constants/images/Hero-img.png";
import window11 from "../../assets/constants/images/window11.png";
import Typography from "../common/typography";

import { FaArrowLeft, FaArrowRight, FaBold } from "react-icons/fa";

function HeroSection() {
  return (
    <div className="w-full mx-auto relative">
      {/* CUSTOM ARROWS */}
      <div className="swiper-button-prev text-[#2196F3] mx-2 cursor-pointer absolute left-1 ">
        <FaArrowLeft />
      </div>

      <div className="swiper-button-next text-[#2196F3] mx-2 cursor-pointer absolute right-1">
        <FaArrowRight />
      </div>

      <Swiper
        modules={[Navigation]}
        navigation={{
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        }}
        slidesPerView={1}
      >
        {/* SLIDE 1 */}
        <SwiperSlide>
          <div className="flex flex-col md:flex-row items-center justify-around p-10 bg-gray-100 h-[70vh]">
            <div className="md:w-1/2 ml-20  ">
              <Typography variant="small">Hot Sale</Typography>
              <Typography variant="h1" className="font-bold">
                Gaming Pc
                <br /> Computer Setup
              </Typography>
              <button className="bg-[#2196F3] text-white px-6 py-2 rounded mt-8">
                Explore
              </button>
            </div>

            <div className="md:w-1/2 flex justify-center mr-20 ">
              <img
                src={HeroImg}
                alt="gaming"
                className="w-[564px] h-[368px] md:w-[400px]"
              />
            </div>
          </div>
        </SwiperSlide>

        {/* SLIDE 2 */}
        <SwiperSlide>
          <div className="flex flex-col md:flex-row items-center justify-around p-10 bg-gray-100 h-[70vh]">
            <div className="md:w-1/2 ml-20 ">
             <Typography variant="small">Hot Sale </Typography>
              <Typography variant="h1" className="font-bold">  Computer Coding
                <br /> & Computer Setup
                </Typography>
              <button className="bg-[#2196F3] text-white px-6 py-2 rounded mt-8">
              View
              </button>
            </div>

            <div className="md:w-1/2 flex justify-center mr-20 ">
              <img
                src={window11}
                alt="gaming"
                className="w-[594px] h-[338px] md:w-[400px]"
              />
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}

export default HeroSection;
