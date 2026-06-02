import ResourcePage from "@/components/ResourcePage";
import { inverterBuyerGuide } from "@/data/solar-content";

export const metadata = {
  title: `$inverterBuyerGuide.tag — Aussieenergreen`,
  description: inverterBuyerGuide.description,
};

export default function Page() {
  return <ResourcePage {...inverterBuyerGuide} />;
}
