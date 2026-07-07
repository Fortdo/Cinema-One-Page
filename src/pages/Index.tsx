import { useCinematicEffects } from '../hooks/useCinematicEffects'
import { Backdrop, BackToTop } from '../components/Overlays'
import Nav from '../components/Nav'
import Hero from '../components/Hero'
import About from '../components/About'
import FeatureVision from '../components/FeatureVision'
import VisionList from '../components/VisionList'
import WhyCulture from '../components/WhyCulture'
import Partnership from '../components/Partnership'
import Commitment from '../components/Commitment'
import Contact from '../components/Contact'

function Index() {
  useCinematicEffects()

  return (
    <>
      <Backdrop />
      <Nav />
      <Hero />
      <About />
      <FeatureVision />
      <VisionList />
      <WhyCulture />
      <Partnership />
      <Commitment />
      <Contact />
      <BackToTop />
    </>
  )
}

export default Index
