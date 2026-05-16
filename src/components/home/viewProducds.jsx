import React from "react";
import Typography from "../common/typography";
import { Catogries, Cards } from "../../assets/constants/catogry";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";
import Rating from "@mui/material/Rating";

const ViewProducts = () => {
  return (
    <>
      <div className="flex justify-center items-center mt-10">
        <div className=" w-[80vw]">
          <div className="flex justify-between items-center w-full">
            <Typography variant="h4" className="font-bold">
             Most View Products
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

        </div>
      </div>
<div className="flex flex-col justify-center items-center mt-6">
  <div className="flex flex-wrap gap-2 w-[80vw] justify-center">

    {Cards.map((items, index) => (
      <div
        key={index}
        className="w-[275px] h-[300px] bg-[#DCF0FF] flex flex-col relative justify-center items-start"
      >

        {/* NEW TAG */}
        {(index === 0 || index === 2 || index === 4 || index === 7) && (
          <Typography
            variant="p"
            className="absolute bg-[#2196F3] text-white rounded-xl px-2 top-2 left-2"
          >
            New
          </Typography>
        )}

        <img
          src={items.image}
          alt="img"
          className="w-[170px] h-[140px] ml-8 mt-5"
        />

        <Typography variant="p" className="mt-2">
          {items.name}
        </Typography>

        <Typography variant="h5" className="font-bold">
          {items.descritpion}
        </Typography>

        <Rating value={items.rating} readOnly size="small" />

        <Typography variant="h4" className="font-bold text-[#2196F3]">
          {items.price}
        </Typography>

      </div>
    ))}

  </div>
</div>
    </>
  );
};

export default ViewProducts;
