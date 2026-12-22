
import Hero from "@/components/sections/Hero";
import Vehicles from "@/components/sections/Vehicles";
import Services from "@/components/sections/Services";
import PopularRoutes from "@/components/sections/PopularRoutes";
import HowItWorks from "@/components/sections/HowItWorks";

export default function Home() {
  return (
    <main>
      <Hero />
      <Vehicles />
      <Services />
      <PopularRoutes />
      <HowItWorks />
    </main>
  );
}
