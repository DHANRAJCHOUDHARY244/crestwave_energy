import ResourcePage from "@/components/ResourcePage";
import { inverterComparison } from "@/data/solar-content";

export const metadata = {
  title: `$inverterComparison.tag — Aussieenergreen`,
  description: inverterComparison.description,
};

export default function Page() {
  return <ResourcePage {...inverterComparison} />;
}
