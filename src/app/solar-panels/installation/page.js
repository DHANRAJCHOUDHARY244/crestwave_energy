import ResourcePage from "@/components/ResourcePage";
import { solarInstallation } from "@/data/solar-content";

export const metadata = {
  title: `$solarInstallation.tag — CrestWave Energy`,
  description: solarInstallation.description,
};

export default function Page() {
  return <ResourcePage {...solarInstallation} />;
}
