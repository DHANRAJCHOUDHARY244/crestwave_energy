import ResourcePage from "@/components/ResourcePage";
import { microInverters } from "@/data/solar-content";

export const metadata = {
  title: `$microInverters.tag — CrestWave Energy`,
  description: microInverters.description,
};

export default function Page() {
  return <ResourcePage {...microInverters} />;
}
