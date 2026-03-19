import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { HowItWorks } from "./components/HowItWorks";
import { Features } from "./components/Features";
import { SocialProof } from "./components/SocialProof";
import { Pricing } from "./components/Pricing";
import { FinalCta } from "./components/FinalCta";

export default function App(): JSX.Element {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <HowItWorks />
        <Features />
        <SocialProof />
        <Pricing />
        <FinalCta />
      </main>
      <footer className="border-t border-drift-line/60 px-5 py-10 text-center text-sm text-drift-muted md:px-8">
        <p>
          © {new Date().getFullYear()} Drift · Craft-first writing software
        </p>
      </footer>
    </>
  );
}
