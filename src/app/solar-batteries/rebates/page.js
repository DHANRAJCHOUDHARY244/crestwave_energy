import ResourcePage from "@/components/ResourcePage";
import { batteryRebates } from "@/data/solar-content";

export const metadata = {
  title: `$batteryRebates.tag — Aussieenergreen`,
  description: batteryRebates.description,
};

export default function Page() {
  return <ResourcePage {...batteryRebates} />;
}
