import ResourcePage from "@/components/ResourcePage";
import { latestSolarTech } from "@/data/solar-content";

export const metadata = {
  title: `$latestSolarTech.tag — CrestWave Energy`,
  description: latestSolarTech.description,
};

export default function Page() {
  return <ResourcePage {...latestSolarTech} />;
}
