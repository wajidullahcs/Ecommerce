import React from 'react'
import { flashCards } from '../../assets/constants/flashcard'
import Typography from '../common/typography'
import { FaArrowRight } from "react-icons/fa";

const FlashCards = () => {
  return (
    <div className="mt-10 flex justify-center">
      <div className="w-[80vw] ">

        {/* HEADER */}
        <div className="flex justify-between w-full">

          <Typography variant='h3' className="font-bold">
            Flash Sale on products
          </Typography>

          {/* TIMER */}
          <div className="flex gap-6 text-center">

            {/* DAYS */}
            <div className="flex flex-col">
              <Typography variant='small'>Days</Typography>
              <Typography variant='p' className="bg-[#2196F3] rounded-md text-white px-2">
                05
              </Typography>
            </div>

            {/* HOURS */}
            <div className="flex flex-col">
              <Typography variant='small'>Hrs</Typography>
              <Typography variant="p" className="bg-[#2196F3] rounded-md text-white px-2">
                12
              </Typography>
            </div>

            {/* MINUTES */}
            <div className="flex flex-col">
              <Typography variant='small'>Min</Typography>
              <Typography variant='p' className="bg-[#2196F3] rounded-md text-white px-2">
                30
              </Typography>
            </div>

            {/* SECONDS */}
            <div className="flex flex-col">
              <Typography variant='small'>Sec</Typography>
              <Typography variant='p' className="bg-[#2196F3] rounded-md text-white px-2">
                05
              </Typography>
            </div>

          </div>
        </div>

        {/* CARDS */}
        <div className="flex gap-3 justify-center mt-6 flex-wrap">

          {flashCards.map((prop, index) => (
            <div
              key={index}
              className="w-[370px] h-[220px] bg-[#F8F8F8] flex justify-evenly items-center rounded-lg shadow-sm hover:shadow-md transition"
            >
              
              {/* TEXT */}
              <div className="flex flex-col space-y-2">

                <Typography variant="h6" className="font-bold">
                  {prop.name}
                </Typography>
                <div className='flex items-center gap-2'>
                <Typography variant='h4' className="font-bold text-[#2196F3]">
                  {prop.price}
                </Typography>
                <Typography variant='small' effect='muted' className="line-through font-bold">
                  $400
                </Typography>
                </div>
                <Typography
                  variant='p'
                  className="text-blue-400 cursor-pointer flex items-center gap-2 hover:underline"
                >
                  {prop.Details}
                  <FaArrowRight />
                </Typography>

              </div>

              {/* IMAGE */}
              <img
                src={prop.image}
                alt={prop.name}
                className="w-[160px] h-[140px]"
              />

            </div>
          ))}

        </div>
      </div>
    </div>
  )
}

export default FlashCards