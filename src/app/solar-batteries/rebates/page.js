import ResourcePage from "@/components/ResourcePage";
import { batteryRebates } from "@/data/solar-content";

export const metadata = {
  title: `$batteryRebates.tag — CrestWave Energy`,
  description: batteryRebates.description,
};

export default function Page() {
  return <ResourcePage {...batteryRebates} />;
}
