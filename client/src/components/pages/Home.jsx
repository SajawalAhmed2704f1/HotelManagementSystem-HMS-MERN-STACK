import React from 'react'
import { Hero } from '../ui/Hero'
import { Navbar } from '../layout/Navbar'
import { About } from '../ui/About'
import { Location } from '../ui/Location'
import { Facilities } from '../ui/Facilities'
import { DiningExperience } from '../ui/DiningExperience'
import { GuestReviews } from '../ui/GuestReviews'
import { NewsletterCTA } from '../ui/NewsletterCTA'
import { Footer } from '../ui/Footer'
export const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Location />
      <About />
      <Facilities />
      <DiningExperience />
      <GuestReviews />
      <NewsletterCTA />
      <Footer />
    </>
  )
}
