import {
  HeroSection,
  Stats,
  ServicesPreview,
  CtaBanner,
  WhyJobandu,
  JobPreview,
  Hero
} from "@jobandu/module-home";


/**
 * Homepage — Composes all home module sections.
 * Each section is a self-contained component with its own i18n.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      {/* <HeroSection /> */}
      <Stats />
      <ServicesPreview />
      <CtaBanner />
      <WhyJobandu />
      <JobPreview />
    </>
  );
}
