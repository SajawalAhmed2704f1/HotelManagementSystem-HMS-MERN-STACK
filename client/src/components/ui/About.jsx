import p1 from '../../assets/images/p1.jpg'
import p2 from '../../assets/images/p2.jpg'
import p3 from '../../assets/images/p3.jpeg'

export const About = () => {
  return (
    <>
      <section className='bg-white text-center py-15'>
        <div className="mb-14 text-center">

          <div className="mb-5 flex items-center justify-center gap-4">
            <span className="h-0.5 w-10 bg-[#b88635]" />

            <span className="text-xs font-semibold tracking-[4px] text-[#a87516]">
              About
            </span>

            <span className="h-0.5 w-10 bg-[#b88635]" />
          </div>

          <h2 className="font-serif text-7xl font-medium ">
            What Makes  <span className="text-[#b88635]"> Luxury Star</span> Unique
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#77727f] md:text-lg">
            Luxury Star belives that every stay is the foundation of memorable journey, of felling comfort, Connection and a place of truly belong
          </p>

        </div>


        <div className='w-[90%] m-auto px-8 py-4  flex gap-8  justify-between items-center text-left'>
          <div className='w-[50%] h-full'>

            <div className='w-full  py-4 px-8'>
              <h3 className='text-3xl font-semibold mb-4'>Qulaity And Comfort First</h3>
              <p className='text-lg font-light'>we are committed to providing a sanctuary where guests can relax, recharge, and immerse themselves in the local culture, while enjoying world-class amenities and personalized service </p>
            </div>

            <div className='w-full  py-4 px-8'>
              <h3 className='text-3xl font-semibold mb-4'>Qulaity And Comfort First</h3>
              <p className='text-lg font-light'>we are committed to providing a sanctuary where guests can relax, recharge, and immerse themselves in the local culture, while enjoying world-class amenities and personalized service </p>
            </div>

            <div className='w-full  py-4 px-8'>
              <h3 className='text-3xl font-semibold mb-4'>Qulaity And Comfort First</h3>
              <p className='text-lg font-light'>we are committed to providing a sanctuary where guests can relax, recharge, and immerse themselves in the local culture, while enjoying world-class amenities and personalized service </p>
            </div>

            <div className='w-full  py-4 px-8'>
              <h3 className='text-3xl font-semibold mb-4'>Qulaity And Comfort First</h3>
              <p className='text-lg font-light'>we are committed to providing a sanctuary where guests can relax, recharge, and immerse themselves in the local culture, while enjoying world-class amenities and personalized service </p>
            </div>

          </div>
          <div className='w-[45%] h-150 relative'>
            <div className='w-100 h-120 bg-[url("./assets/images/hero-bg.png")] bg-cover absolute top-10 right-30 rounded-2xl'>
              <div className='w-75 h-15 bg-amber-300  absolute -top-6 right-12 content-center text-center text-xl font-semibold rounded-xl'>
                <i className='fa-solid fa-star'></i> 4.8 Avg Rating
              </div>
              <div className='w-80 h-50 rounded-2xl bg-[url("./assets/images/hero-bg.png")] bg-cover absolute bottom-40 border-8 border-white -left-50'>

              </div>
              <div className='w-80 h-18 border border-amber-200/40  rounded-full bg-amber-200/50 backdrop-blur-2xl  p-4 flex items-center   absolute bottom-8 -left-40'>
                <div className='flex -space-x-4'>
                  <img src={p1} className=' w-10 h-10 border-2  rounded-full' alt="" />
                  <img src={p2} className=' w-10 h-10 rounded-full border-2 ' alt="" />
                  <img src={p3} className=' w-10 h-10 rounded-full border-2 e' alt="" />
                </div>
                <p className='ms-4'>140K+ Bookings</p>
              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  )
}
