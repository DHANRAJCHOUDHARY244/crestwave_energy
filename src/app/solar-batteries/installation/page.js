import ResourcePage from "@/components/ResourcePage";
import { batteryInstallation } from "@/data/solar-content";

export const metadata = {
  title: `$batteryInstallation.tag — Aussieenergreen`,
  description: batteryInstallation.description,
};

export default function Page() {
  return <ResourcePage {...batteryInstallation} />;
}
