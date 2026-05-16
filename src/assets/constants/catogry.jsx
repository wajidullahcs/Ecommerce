import { FaDesktop } from "react-icons/fa";
import { CiLaptop, CiDesktopMouse2 } from "react-icons/ci";
import { LuPcCase } from "react-icons/lu";
import { GoCpu } from "react-icons/go";
import image1 from '../constants/images/pngwing.com (3)-3.png';

import image2 from '../constants/images/pngwing.com (4)-1.png';
import image3 from '../constants/images/pngwing.com (6)-1.png';
import image4 from '../constants/images/pngwing.com (2)-2.png';
import image5 from '../constants/images/pngwing.com (5)-3.png';
import image6 from '../constants/images/pc1.png';
import image7 from '../constants/images/Microphone(1).png';
import Rating from "@mui/material/Rating";

export const Catogries = [
  { label: <><FaDesktop />All </> },
  { label: <><FaDesktop /> Desktop</> },
  { label: <><CiLaptop size={20} /> Laptop</> },
  { label: <><LuPcCase /> Custom Pc</> },
  { label: <><GoCpu /> CPU</> },
  { label: <><CiDesktopMouse2 /> Accessories</> },
];



export const Cards = [
    {
      id:1,
      image: image1,
      name: "Destop",
      descritpion: "Product Name",
      rating: 4,
      price: "$20",
      tag: "new",
    },
    {
       id:2,
      image: image2,
      name: "Destop",
      descritpion: "Product Name",
      rating: 4,
      price: "$20",
      tag: "new",
    },
    {
       id:3,
      image: image3,
      name: "Destop",
      descritpion: "Product Name",
      rating: 4,
      price: "$20",
      tag: "new",
    },
    {
       id:4,
      image: image4,
      name: "Destop",
      descritpion: "Product Name",
      rating: 4,
      price: "$20",
      tag: "new",
    },
    {
       id:5,
      image: image5,
      name: "Destop",
      descritpion: "Product Name",
      rating: 4,
      price: "$20",
    },
    {
       id:6,
      image: image6,
      name: "Destop",
      descritpion: "Product Name",
      rating: 4,
      price: "$20",
    },
    {
       id:7,
      image: image7,
      name: "Destop",
      descritpion: "Product Name",
      rating: 4,
      price: "$20",
    },
    {
       id:8,
      image: image1,
      name: "Destop",
      descritpion: "Product Name",
      rating: 4,
      price: "$20",
    },
  ];