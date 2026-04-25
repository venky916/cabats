import { About } from "@/components/about";
import { Donate } from "@/components/donate";
import { Hero } from "@/components/hero";
import { ImpactStats } from "@/components/ImpactStats";
import { Mission } from "@/components/mission";
import { Program } from "@/components/program";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <ImpactStats />
      <About />
      <Mission />
      <Program />
      <Donate />
    </div>
  );
}
