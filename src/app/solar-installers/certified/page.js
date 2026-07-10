import ResourcePage from "@/components/ResourcePage";
import { certifiedInstallers } from "@/data/solar-content";

export const metadata = {
  title: `$certifiedInstallers.tag — CrestWave Energy`,
  description: certifiedInstallers.description,
};

export default function Page() {
  return <ResourcePage {...certifiedInstallers} />;
}
