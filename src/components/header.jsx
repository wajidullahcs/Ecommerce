import React, { useState } from "react";
import { menus } from "../assets/constants/navbar";
import {  NavLink, Link, useLocation } from "react-router";
import { FaAmbulance } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { IoSearchOutline } from "react-icons/io5";
import { FaCartPlus } from "react-icons/fa";
import { FaRegCircleUser } from "react-icons/fa6";

const Header = () => {

  const location = useLocation();

  return (
    <>
      <div className="md:w-ful lg:w-full">
        {/* TOP HEADER */}
        <div className="bg-white flex justify-between items-center w-full">
          <div className="flex gap-6 mx-20">
            <p className="flex items-center gap-1 cursor-pointer">
              <select className="font-semibold">
                <option value="language">EN</option>
                <option value="Urdu">URD</option>
                <option value="Arabic">ARB</option>
                <option value="Pashto">FR</option>
                <option value="France">CHN</option>
                <option value="Chania">KR</option>
              </select>
            </p>

            {/* Currency */}

            <p className="flex items-center gap-1 cursor-pointer">
              <select className="font-semibold">
                <option value="usd">USD</option>
                <option value="pkr">PKR</option>
                <option value="inr">INR</option>
                <option value="ksd">KSD</option>
                <option value="mr">MR</option>
                <option value="pkr">PKR</option>
              </select>
            </p>
          </div>

          <div className="flex gap-6 mx-20">
            <p className="flex items-center gap-1 cursor-pointer">
              <span>
                <FaAmbulance size={20}/>
              </span>
              <span>Track order</span>
            </p>

            <p className="flex items-center gap-1 cursor-pointer">
              <span>
                <FaRegHeart />
              </span>
              <span>wishlist</span>
            </p>
          </div>
        </div>

        {/* LOGO + SEARCH */}
        <div className="flex items-center justify-around mt-10 p-10">
          <p className="font-bold text-2xl text-[#2196F3] cursor-pointer">
            LOGO HERE
          </p>

          <div className="flex items-center relative">
            {/* CATEGORY DROPDOWN */}
            <p>
              <p className="flex items-center gap-1 cursor-pointer">
                <select className="border-2 p-2 bg-[#F8F8F8]">
                  <option value="catogries">All Catorgires</option>
                  <option value="mouse">Mouse</option>
                  <option value="keyboard">Keyboard</option>
                  <option value="Accessors">Accessories</option>
                  <option value="lcd">LCD</option>
                </select>
              </p>
            </p>

            <input
              type="text"
              placeholder="search..."
              className="py-2 border-2 px-2"
            />

            <button className="bg-[#2196F3] p-3 text-white rounded-sm">
              <IoSearchOutline size={20} />
            </button>
          </div>

          <div className="flex items-center gap-6">
            <span className="cursor-pointer"><FaCartPlus size={25} /></span>
            
            <span className="cursor-pointer"> <Link to='/form'><FaRegCircleUser size={25} /> </Link> </span>
          </div>
        </div>

        {/* NAVBAR */}

        <div className="bg-[#2196F3] p-6 text-center  flex items-center justify-center gap-20">
          {menus?.map((menu) => {
            return (
              <NavLink
                to={menu.pathName}
                key={menu.id}                
            className={location.pathname === menu.pathName ? "underline text-white"
                : ""
              }      
              >
                {menu?.pathValue}
              </NavLink>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Header;
