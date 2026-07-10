import ResourcePage from "@/components/ResourcePage";
import { inverterInstallation } from "@/data/solar-content";

export const metadata = {
  title: `$inverterInstallation.tag — CrestWave Energy`,
  description: inverterInstallation.description,
};

export default function Page() {
  return <ResourcePage {...inverterInstallation} />;
}
