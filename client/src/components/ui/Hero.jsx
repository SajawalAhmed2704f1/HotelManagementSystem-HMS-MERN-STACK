import React from 'react'

export const Hero = () => {
  return (
    <>
      <div className='w-full  bg-[url("./assets/images/hero-bg.png")] bg-cover relative text-center pt-50 py-40'>
        <div className='w-full h-full bg-black/65 absolute top-0 left-0'></div>
        <h1 className='m-auto text-6xl mb-8 font-serif text-white relative font-medium w-300 leading-22'>
          <span className='text-9xl  font-serif text-[#d6a64c]' >Experience Luxury</span>      Beyond Expectations
        </h1>
        <p className='text-[28px] w-275 m-auto text-gray-200 relative font-extralight mb-25'>Discover exceptional comfort, premium hospitality, and unforgettable stays at Luxury Star Hotel</p>

        <div className='w-300 px-10 py-3 bg-white/15 m-auto backdrop-blur-[2px] relative rounded-2xl text-left border border-gray-400/55 shadow-[1px_1px_10px_2px] shadow-black'>
          <p className='text-xl absolute -top-9 left-3 text-white font-regular  tracking-wide'>Find Your Tour</p>

          <div className='w-full h-15 flex items-end justify-between'>

            <div>
              <label htmlFor="" className='text-stone-200 inline-block mb-1 font-light' >Check in</label><br />
              <input type="date" name="" id="" className='bg-white w-50 px-2 py-1 rounded-[5px]' />
            </div>
            <div>
              <label htmlFor="" className='text-stone-200 inline-block mb-1 font-light' >Check out</label><br />
              <input type="date" name="" id="" className='bg-white w-50 px-2 py-1 rounded-[5px]' />
            </div>

            <div>
              <label htmlFor="" className='text-stone-200 inline-block mb-1 font-light' >Destination</label><br />
              <select name="" id="" className='bg-white w-50 px-2 py-1 rounded-[5px] '>
                <option value="">Select option</option>
                <select />
              </select>
            </div>

            <div>
              <label htmlFor="" className='text-stone-200 inline-block mb-1 font-light' >Guest</label><br />
              <select name="" id="" className='bg-white w-50 px-2 py-1 rounded-[5px] '>
                <option value="">Select option</option>

              </select>
            </div>
            <button className='bg-amber-200  px-2 py-1.5 rounded-[5px] font-semibold'>Check Availibility</button>
          </div>
        </div>
      </div>
    </>
  )
}
