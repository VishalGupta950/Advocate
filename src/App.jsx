import LegalExpertise from './components/sections/LegalExpertise';
import Navbar from './components/layout/Navbar';
import Blog from './pages/Blog';
import SectionDivider from './components/sections/SectionDivider';
import ChambersLibrary from './components/sections/ChambersLibrary';
import { About, Hero, QuickActions } from './pages/Home';

export default function App() {
  const isBlogPage = /^\/blog\/?$/.test(window.location.pathname);

  return (
    <>
      <Navbar isBlogPage={isBlogPage} />

      {isBlogPage ? (
        <Blog />
      ) : (
        <main>
          <Hero />
          <QuickActions />
          <About />
          <div className="relative z-20 h-0">
            <SectionDivider />
          </div>
          <ChambersLibrary />
          <LegalExpertise />
        </main>
      )}
    </>
  );
}
