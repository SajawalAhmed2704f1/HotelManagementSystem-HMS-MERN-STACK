import p1 from '../../assets/images/p1.jpg'
import p2 from '../../assets/images/p2.jpg'
import p3 from '../../assets/images/p3.jpeg'
import Logo from '../../assets/images/horizentalLogo.png'

export const Navbar = () => {
    return (
        <>
            <div className='w-full  py-4 px-20  fixed top-0 left-0 z-100 flex justify-between bg-black/20 backdrop-blur-2xl'>
                {/* Nav list */}
                <div className='flex gap-4 text-xl'>
                    <div className='group'>
                        <p className='w-20 h-20  relative bg-stone-600 text-white text-3xl rounded-xl text-center content-center'><i className="fa-solid fa-bars"></i></p>
                        <div className='w-50 group-hover:h-48 transition-all duration-500 h-0 bg-amber-200 absolute rounded-xl overflow-hidden mt-2'>
                            <a href="" className='block hover:bg-red-400 w-full h-12 text-center content-center font-regular bg-amber-400'>Locations</a>
                            <a href="" className='block hover:bg-red-400 w-full h-12 text-center content-center font-regular bg-amber-400'>About</a>
                            <a href="" className='block hover:bg-red-400 w-full h-12 text-center content-center font-regular bg-amber-400'>Contact</a>
                            <a href="" className='block hover:bg-red-400 w-full h-12 text-center content-center font-regular bg-amber-400'>Feedback</a>
                        </div>
                    </div>

                    <a href="" className='px-8 text-center content-center border  border-amber-200 text-amber-200 bg-amber-200/5
                 backdrop-blur-[5px] rounded-full'>Rooms & Suites</a>
                    <a href="/dining" className='px-8 text-center content-center border border-amber-200 text-amber-200 bg-amber-200/5
                 backdrop-blur-[5px] rounded-full' >Dining</a>
                    <a href="/offer" className='px-8 text-center content-center border border-amber-200 text-amber-200 bg-amber-200/5
                 backdrop-blur-[5px] rounded-full'>Offers</a>
                </div>

                {/* Logo Image */}
                <div className='w-80 bg-red-400'> <img src={Logo} alt="" className='w-full h-20 object-cover' /></div>

                {/* customer + Login */}
                <div className='w-120 flex items-center border py-2 px-2 border-amber-200/20 text-amber-200 bg-amber-200/5 rounded-full'>
                    <div className='flex -space-x-4'>
                        <img src={p1} className=' w-15 h-15 border-2 border-white rounded-full' alt="" />
                        <img src={p2} className=' w-15 h-15 rounded-full border-2 border-white' alt="" />
                        <img src={p3} className=' w-15 h-15 rounded-full border-2 border-white' alt="" />
                    </div>
                    <p className='ms-4'>150+ Satisfied Guest</p>
                    <a className='w-15 h-15 ms-auto  rounded-full bg-white text-black text-xl text-center content-center' href=''><i className="fa-solid fa-users"></i></a>
                </div>

            </div>
        </>
    )
}
