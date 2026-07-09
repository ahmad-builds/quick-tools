import Navbar from './components/Navbar'
import SectionOne from './components/SectionOne'
import LiveStats from './components/LiveStats'
import Categories from './components/Categories'
import HowItWorks from './components/HowItWorks'
import Footer from './components/Footer'

export default function Home() {
  return (
    <main style={{ backgroundColor: '#FFFFFF' }}>
      <Navbar />
      <SectionOne />
      <LiveStats />
      <Categories />
      <HowItWorks />
      <Footer />
    </main>
  )
}
