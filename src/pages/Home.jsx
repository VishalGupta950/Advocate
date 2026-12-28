
import Navbar from '../components/layout/Navbar';
import Hero from '../components/home/Hero';
import About from '../components/home/About';
import QuickActions from '../components/home/QuickActions';

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <QuickActions />
        <About />
      </main>
    </>
  );
}
