import ResourcePage from "@/components/ResourcePage";
import { solarBuyerGuide } from "@/data/solar-content";

export const metadata = {
  title: `$solarBuyerGuide.tag — CrestWave Energy`,
  description: solarBuyerGuide.description,
};

export default function Page() {
  return <ResourcePage {...solarBuyerGuide} />;
}
