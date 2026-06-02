import ResourcePage from "@/components/ResourcePage";
import { cleanEnergyBenefits } from "@/data/solar-content";

export const metadata = {
  title: `Energy Benefits — Aussieenergreen`,
  description: cleanEnergyBenefits.description,
};

export default function Page() {
  return <ResourcePage {...cleanEnergyBenefits} />;
}
