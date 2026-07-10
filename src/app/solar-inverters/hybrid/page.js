import ResourcePage from "@/components/ResourcePage";
import { hybridInverters } from "@/data/solar-content";

export const metadata = {
  title: `$hybridInverters.tag — CrestWave Energy`,
  description: hybridInverters.description,
};

export default function Page() {
  return <ResourcePage {...hybridInverters} />;
}
