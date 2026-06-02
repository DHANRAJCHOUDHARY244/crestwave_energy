import ResourcePage from "@/components/ResourcePage";
import { solarMaintenance } from "@/data/solar-content";

export const metadata = {
  title: `$solarMaintenance.tag — Aussieenergreen`,
  description: solarMaintenance.description,
};

export default function Page() {
  return <ResourcePage {...solarMaintenance} />;
}
