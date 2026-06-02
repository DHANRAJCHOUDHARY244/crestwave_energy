import ResourcePage from "@/components/ResourcePage";
import { installersResidential } from "@/data/solar-content";

export const metadata = {
  title: `Residential — Aussieenergreen`,
  description: installersResidential.description,
};

export default function Page() {
  return <ResourcePage {...installersResidential} />;
}
