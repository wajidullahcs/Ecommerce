import React from "react";
import Typography from "../common/typography";
import { Catogries, Cards } from "../../assets/constants/catogry";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";
import Rating from "@mui/material/Rating";

const Catogry = () => {
  return (
    <>
      <div className="flex justify-center items-center mt-10">
        <div className=" w-[80vw]">
          <div className="flex justify-between items-center w-full">
            <Typography variant="h5" className="font-bold text-xl">
              Catogries
            </Typography>
            <div className="flex cursor-pointer ">
              <span>
                <FaAngleLeft size={20} />
              </span>
              <span className="bg-blue-400 rounded-md text-2xl">
                <FaAngleRight size={20} />
              </span>
            </div>
          </div>

          <div className="flex justify-center items-center my-5 gap-3">
            {Catogries.slice(0, 1).map((btn, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-14 py-4 bg-[#2196F3] text-white text-xl rounded-lg cursor-pointer hover:bg-blue-400">
                {btn.label}
              </div>
            ))}

            {Catogries.slice(1).map((btn, index) => (
              <div
                effect="muted"
                key={index}
                className="flex items-center gap-2 px-10 py-4 text-gray-500 font-bold border-2 text-md rounded-lg cursor-pointer hover:border-gray-400"
              >
                {btn.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-center items-center mt-6">
        <div className="flex flex-wrap gap-2 w-[80vw] justify-center">
              {Cards.map((newImg, index) => (
                <div
                  key={index}
                  className="w-[275px] h-[300px] bg-[#DCF0FF] flex flex-col relative justify-center items-start"
                >
                    {( index === 0 || index === 2 || index === 4 || index === 6 ) &&(
                       <Typography
                    variant="p"
                    className="absolute bg-[#2196F3] text-white rounded-xl px-2 top-2 left-2">
                    new{" "}
                  </Typography>
                    )}
                
                  <img
                    src={newImg.image}
                    alt="img"
                    className="w-[170px] h-[120px] ml-8 mt-5 "
                  />
                  <Typography variant="p" className="mt-2">
                    {newImg.name}
                  </Typography>
                  <Typography variant="h5" className="font-bold">
                    {newImg.descritpion}
                  </Typography>
                  <Rating value={newImg.rating} readOnly size="small" />
                  <Typography variant="h4" className="font-bold text-[#2196F3]">
                    {newImg.price}
                  </Typography>
                 
                </div>
              ))}
            </div>
          </div>
    </>
  );
};

export default Catogry;
