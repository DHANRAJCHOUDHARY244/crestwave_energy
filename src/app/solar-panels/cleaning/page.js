import ResourcePage from "@/components/ResourcePage";
import { solarCleaning } from "@/data/solar-content";

export const metadata = {
  title: `$solarCleaning.tag — CrestWave Energy`,
  description: solarCleaning.description,
};

export default function Page() {
  return <ResourcePage {...solarCleaning} />;
}
