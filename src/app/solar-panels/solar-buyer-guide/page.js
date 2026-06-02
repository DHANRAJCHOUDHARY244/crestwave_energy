import ResourcePage from "@/components/ResourcePage";
import { solarBuyerGuide } from "@/data/solar-content";

export const metadata = {
  title: `$solarBuyerGuide.tag — Aussieenergreen`,
  description: solarBuyerGuide.description,
};

export default function Page() {
  return <ResourcePage {...solarBuyerGuide} />;
}
