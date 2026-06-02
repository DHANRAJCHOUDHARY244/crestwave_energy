import ResourcePage from "@/components/ResourcePage";
import { energyEfficiency } from "@/data/solar-content";

export const metadata = {
  title: `Efficiency — Aussieenergreen`,
  description: energyEfficiency.description,
};

export default function Page() {
  return <ResourcePage {...energyEfficiency} />;
}
