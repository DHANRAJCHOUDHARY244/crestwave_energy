import ResourcePage from "@/components/ResourcePage";
import { solarCleaning } from "@/data/solar-content";

export const metadata = {
  title: `$solarCleaning.tag — Aussieenergreen`,
  description: solarCleaning.description,
};

export default function Page() {
  return <ResourcePage {...solarCleaning} />;
}
