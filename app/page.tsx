import Portfolio from "@/components/sections/Portfolio";
import CTA from "../components/sections/CTA";
import Hero from "../components/sections/Hero";

import ServicesGrid from "../components/sections/ServicesGrid";
import Stats from "../components/sections/Stats";
import ContactPage from "./contact/page";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <ServicesGrid />
      <Portfolio /> 
      <CTA />
      <ContactPage/>
    </>
  )
}
