import ResourcePage from "@/components/ResourcePage";
import { governmentRebates } from "@/data/solar-content";

export const metadata = {
  title: `Rebates — CrestWave Energy`,
  description: governmentRebates.description,
};

export default function Page() {
  return <ResourcePage {...governmentRebates} />;
}
