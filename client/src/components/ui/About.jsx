import p1 from '../../assets/images/p1.jpg'
import p2 from '../../assets/images/p2.jpg'
import p3 from '../../assets/images/p3.jpeg'

export const About = () => {
  return (
    <>
      <section className='text-center py-15'>
        <p className='mb-4 font-semibold'>About</p>
        <h2 className='text-6xl font-bold mb-8'>What Makes Luxury Star Unique</h2>
        <p className='text-2xl w-300 m-auto mb-16'>Luxury Star belives that every stay is the foundation of memorable journey, of felling comfort, Connection and a place of truly belong</p>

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
