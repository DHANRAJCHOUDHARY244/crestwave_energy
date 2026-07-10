import ResourcePage from "@/components/ResourcePage";
import { whatIsSolarPanel } from "@/data/solar-content";

export const metadata = {
  title: `$whatIsSolarPanel.tag — CrestWave Energy`,
  description: whatIsSolarPanel.description,
};

export default function Page() {
  return <ResourcePage {...whatIsSolarPanel} />;
}
