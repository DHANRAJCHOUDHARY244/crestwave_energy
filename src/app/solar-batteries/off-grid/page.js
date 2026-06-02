import ResourcePage from "@/components/ResourcePage";
import { offGridBattery } from "@/data/solar-content";

export const metadata = {
  title: `$offGridBattery.tag — Aussieenergreen`,
  description: offGridBattery.description,
};

export default function Page() {
  return <ResourcePage {...offGridBattery} />;
}
