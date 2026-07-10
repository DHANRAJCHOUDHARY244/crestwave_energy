import ResourcePage from "@/components/ResourcePage";
import { carbonReduction } from "@/data/solar-content";

export const metadata = {
  title: `Reduction — CrestWave Energy`,
  description: carbonReduction.description,
};

export default function Page() {
  return <ResourcePage {...carbonReduction} />;
}
