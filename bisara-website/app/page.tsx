import Nav from './components/Nav';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Intro from './components/Intro';
import StatsBand from './components/StatsBand';
import PracticeTeaser from './components/PracticeTeaser';
import CtaBand from './components/CtaBand';

export default function Home() {
  return (
    <>
      <Nav overHero={true} />
      <main className="app">
        <Hero />
        <Intro />
        <StatsBand />
        <PracticeTeaser />
        <CtaBand />
        <Footer />
      </main>
    </>
  );
}
