import { Header, Footer } from "./components/header-footer";
import { Hero } from "./components/hero-parallax";
import { Marquee } from "./components/marquee";
import { Lookbook } from "./components/lookbook-carousel";
import { Terminal } from "./components/terminal";
import { About } from "./components/about";
import { Shop } from "./components/shop-grid";

// Two pages, so plain links + a pathname check instead of a router.
// SWA's navigationFallback serves index.html for /shop.
const isShop = location.pathname.replace(/\/$/, "") === "/shop";

export function App() {
  return (
    <>
      <Header />
      <main>
        {isShop ? (
          <Shop />
        ) : (
          <>
            <Hero videoSrc="/video/hero.mp4" posterSrc="/video/hero-poster.jpg" />
            <Marquee />
            <Lookbook />
            <Terminal />
            <About />
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
