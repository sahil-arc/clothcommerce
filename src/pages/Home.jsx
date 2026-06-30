import Banner from '../components/home/Banner'
import BestSeller from '../components/home/BestSeller'
import Features from '../components/home/Features'
import Hero from '../components/home/Hero'
import Testimonials from '../components/home/Testimonials'
import SectionTitle from '../components/common/SectionTitle'
import FashionCollections from '../components/home/FashionCollections'
import TrendSection from '../components/home/TrendSection'
import AIMarketing from '../components/home/AIMarketing'
import BrandLogos from '../components/home/BrandLogos'
import Newsletter from '../components/home/Newsletter'

const Home = () => (
  <div className="space-y-20 sm:space-y-24">
    <Hero />

    <section className="space-y-8 sm:space-y-10">
      <div className="mx-auto max-w-3xl text-center">
        <SectionTitle title="Built for modern shopping" subtitle="Why premium customers choose us" />
        <p className="mt-6 text-base leading-7 text-stone-500">A refined commerce experience designed to deliver seamless discovery, beautiful product storytelling, and effortless checkout.</p>
      </div>
      <Features />
    </section>

    <FashionCollections />

    <TrendSection />

    <BestSeller />

    <Banner />

    <AIMarketing />

    <BrandLogos />

    <Testimonials />

    <Newsletter />
  </div>
)

export default Home
