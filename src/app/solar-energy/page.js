import ResourcePage from "@/components/ResourcePage";
import { renewableEnergy } from "@/data/solar-content";

export const metadata = {
  title: `Energy — CrestWave Energy`,
  description: renewableEnergy.description,
};

export default function Page() {
  return <ResourcePage {...renewableEnergy} />;
}
