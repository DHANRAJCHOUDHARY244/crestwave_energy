import ResourcePage from "@/components/ResourcePage";
import { solarInspection } from "@/data/solar-content";

export const metadata = {
  title: `Inspection — CrestWave Energy`,
  description: solarInspection.description,
};

export default function Page() {
  return <ResourcePage {...solarInspection} />;
}
