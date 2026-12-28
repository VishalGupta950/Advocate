import Navbar from './components/layout/Navbar';
import Blog from './pages/Blog';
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
        </main>
      )}
    </>
  );
}
