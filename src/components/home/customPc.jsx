import React from "react";
import window11 from "../../assets/constants/images/window11.png";
import Typography from "../common/typography";

const CustomPc = () => {
  return (
    <div>
      <div className="mt-16">
        <div className="w-full h-[60vh] bg-[#2196F3] flex justify-evenly items-center">
          <div className="w-1/2 flex flex-col justify-center items-start space-y-10 mx-20">
            <Typography variant="h1" className="font-semibold text-white">
              Build your Customs Pc <br />
              <span>Now</span>
            </Typography>

            <button className="px-10 py-3 bg-white rounded-md text-blue-400 ">
              <Typography variant="p"> View Details </Typography>
            </button>
          </div>

          <div className="w-1/2">
            <img src={window11} alt="img" className="w-[558px] h-[400px]" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomPc;