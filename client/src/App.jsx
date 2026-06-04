import { RsvpProvider } from './components/RsvpContext.jsx';
import Navbar from './components/Navbar.jsx';
import PetalField from './components/PetalField.jsx';
import RsvpModal from './components/RsvpModal.jsx';

import Hero from './sections/Hero.jsx';
import Couple from './sections/Couple.jsx';
import LoveStory from './sections/LoveStory.jsx';
import Details from './sections/Details.jsx';
import Timeline from './sections/Timeline.jsx';
import DressCode from './sections/DressCode.jsx';
import Entourage from './sections/Entourage.jsx';
import Faqs from './sections/Faqs.jsx';
import Gallery from './sections/Gallery.jsx';
import Gifts from './sections/Gifts.jsx';
import Footer from './sections/Footer.jsx';

export default function App() {
  return (
    <RsvpProvider>
      <PetalField />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Couple />
        <LoveStory />
        <Details />
        <Timeline />
        <DressCode />
        <Entourage />
        <Faqs />
        <Gallery />
        <Gifts />
      </main>
      <Footer />
      <RsvpModal />
    </RsvpProvider>
  );
}
