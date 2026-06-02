import ResourcePage from "@/components/ResourcePage";
import { hybridBattery } from "@/data/solar-content";

export const metadata = {
  title: `$hybridBattery.tag — Aussieenergreen`,
  description: hybridBattery.description,
};

export default function Page() {
  return <ResourcePage {...hybridBattery} />;
}
