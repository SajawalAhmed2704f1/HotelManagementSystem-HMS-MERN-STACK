import React from 'react'
import { Hero } from '../ui/Hero'
import { Navbar } from '../layout/Navbar'
import { About } from '../ui/About'
import { Location } from '../ui/Location'
export const Home = () => {
  return (
    <>
        <Navbar />
        <Hero/>
        <Location />
        <About />

    </>
  )
}
