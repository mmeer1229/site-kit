import { Header, Footer } from "./components/header-footer";
import { site } from "./config/site";

// Starter shell. Add sections with:  node <site-kit>/scripts/kit.mjs add hero-parallax marquee ...
export function App() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-4 pt-32 pb-24">
        <h1 className="text-5xl font-bold tracking-tighter">{site.name}</h1>
        <p className="mt-3 text-ash-700">{site.tagline}</p>
      </main>
      <Footer />
    </>
  );
}
