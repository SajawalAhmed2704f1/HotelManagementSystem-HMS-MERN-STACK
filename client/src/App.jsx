import { Hero } from "./components/ui/Hero"
import { Navbar } from "./components/layout/Navbar"
import { Location } from "./components/ui/Location"

export const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Location />
    </>
  )
}
