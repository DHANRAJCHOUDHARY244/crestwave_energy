import ResourcePage from "@/components/ResourcePage";
import { inverterWarranty } from "@/data/solar-content";

export const metadata = {
  title: `$inverterWarranty.tag — Aussieenergreen`,
  description: inverterWarranty.description,
};

export default function Page() {
  return <ResourcePage {...inverterWarranty} />;
}
