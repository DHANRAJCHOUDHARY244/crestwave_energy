import ResourcePage from "@/components/ResourcePage";
import { carbonReduction } from "@/data/solar-content";

export const metadata = {
  title: `Reduction — Aussieenergreen`,
  description: carbonReduction.description,
};

export default function Page() {
  return <ResourcePage {...carbonReduction} />;
}
