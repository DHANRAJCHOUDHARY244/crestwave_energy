import ResourcePage from "@/components/ResourcePage";
import { cleanEnergyBenefits } from "@/data/solar-content";

export const metadata = {
  title: `Energy Benefits — CrestWave Energy`,
  description: cleanEnergyBenefits.description,
};

export default function Page() {
  return <ResourcePage {...cleanEnergyBenefits} />;
}
