import ResourcePage from "@/components/ResourcePage";
import { solarPanelsHub } from "@/data/solar-content";

export const metadata = {
  title: "Solar Panels — CrestWave Energy",
  description: "Premium solar panel solutions for residential and commercial properties.",
};

export default function SolarPanelsPage() {
  return <ResourcePage {...solarPanelsHub} />;
}
