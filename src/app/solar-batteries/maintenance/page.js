import ResourcePage from "@/components/ResourcePage";
import { batteryMaintenance } from "@/data/solar-content";

export const metadata = {
  title: `$batteryMaintenance.tag — CrestWave Energy`,
  description: batteryMaintenance.description,
};

export default function Page() {
  return <ResourcePage {...batteryMaintenance} />;
}
