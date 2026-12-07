import React from 'react'

export const Location = () => {
    return (
        <>
            <section className='bg-[#faf7f2] text-center py-15'>
                <div className="mb-14 text-center">

                    <div className="mb-5 flex items-center justify-center gap-4">
                        <span className="h-0.5 w-10 bg-[#b88635]" />

                        <span className="text-xs font-semibold tracking-[4px] text-[#a87516]">
                            Hotels Location
                        </span>

                        <span className="h-0.5 w-10 bg-[#b88635]" />
                    </div>

                    <h2 className="font-serif text-7xl font-medium ">
                        A World Of  <span className="text-[#b88635]"> Welcomes</span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#77727f] md:text-lg">
                        Explore our handpicked selection of hotels, each chosen for its exceptional service, prime locations, and commitment to excellence.     rable.
                    </p>

                </div>


                <div className='w-350 m-auto p-4 flex justify-between'>
                    <div className='w-80 h-100 bg-[url("./assets/images/card.jpg")] rounded-4xl flex justify-center items-end overflow-hidden'>
                        <div className='text-left w-full h-35 px-8 bg-black/20 text-white backdrop-blur-[2px] flex items-center justify-between'>
                            <div>
                                <p className='text-3xl font-semibold mb-2'>Karachi</p>
                                <p className='text-sm font-light'> <i className='fa-solid fa-location-dot'></i> 6 hotel</p>
                            </div>

                            <a href="" className='w-12 h-12 bg-amber-300 text-black rounded-full text-center content-center'><i class="fa-solid fa-arrow-right -rotate-45" ></i></a>
                        </div>
                    </div>

                    <div className='w-80 h-100 bg-[url("./assets/images/card.jpg")] rounded-4xl flex justify-center items-end overflow-hidden'>
                        <div className='text-left w-full h-35 px-8 bg-black/20 text-white backdrop-blur-[2px] flex items-center justify-between'>
                            <div>
                                <p className='text-3xl font-semibold mb-2'>Karachi</p>
                                <p className='text-sm font-light'> <i className='fa-solid fa-location-dot'></i> 6 hotel</p>
                            </div>

                            <a href="" className='w-12 h-12 bg-amber-300 text-black rounded-full text-center content-center'><i class="fa-solid fa-arrow-right -rotate-45" ></i></a>
                        </div>
                    </div>

                    <div className='w-80 h-100 bg-[url("./assets/images/card.jpg")] rounded-4xl flex justify-center items-end overflow-hidden'>
                        <div className='text-left w-full h-35 px-8 bg-black/20 text-white backdrop-blur-[2px] flex items-center justify-between'>
                            <div>
                                <p className='text-3xl font-semibold mb-2'>Karachi</p>
                                <p className='text-sm font-light'> <i className='fa-solid fa-location-dot'></i> 6 hotel</p>
                            </div>

                            <a href="" className='w-12 h-12 bg-amber-300 text-black rounded-full text-center content-center'><i class="fa-solid fa-arrow-right -rotate-45" ></i></a>
                        </div>
                    </div>

                    <div className='w-80 h-100 bg-[url("./assets/images/card.jpg")] rounded-4xl flex justify-center items-end overflow-hidden'>
                        <div className='text-left w-full h-35 px-8 bg-black/20 text-white backdrop-blur-[2px] flex items-center justify-between'>
                            <div>
                                <p className='text-3xl font-semibold mb-2'>Karachi</p>
                                <p className='text-sm font-light'> <i className='fa-solid fa-location-dot'></i> 6 hotel</p>
                            </div>

                            <a href="" className='w-12 h-12 bg-amber-300 text-black rounded-full text-center content-center'><i class="fa-solid fa-arrow-right -rotate-45" ></i></a>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
