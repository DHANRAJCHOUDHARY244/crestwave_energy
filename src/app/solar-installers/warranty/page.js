import ResourcePage from "@/components/ResourcePage";
import { installersWarranty } from "@/data/solar-content";

export const metadata = {
  title: `Warranty — Aussieenergreen`,
  description: installersWarranty.description,
};

export default function Page() {
  return <ResourcePage {...installersWarranty} />;
}
