import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Menu from './components/Menu'
import Story from './components/Story'
import Origins from './components/Origins'
import Process from './components/Process'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Visit from './components/Visit'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Menu />
        <Story />
        <Origins />
        <Process />
        <Gallery />
        <Testimonials />
        <Visit />
      </main>
      <Footer />
    </>
  )
}
