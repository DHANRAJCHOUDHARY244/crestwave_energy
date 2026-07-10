import ResourcePage from "@/components/ResourcePage";
import { localInstallers } from "@/data/solar-content";

export const metadata = {
  title: `$localInstallers.tag — CrestWave Energy`,
  description: localInstallers.description,
};

export default function Page() {
  return <ResourcePage {...localInstallers} />;
}
