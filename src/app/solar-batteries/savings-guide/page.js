import ResourcePage from "@/components/ResourcePage";
import { batterySavings } from "@/data/solar-content";

export const metadata = {
  title: `$batterySavings.tag — CrestWave Energy`,
  description: batterySavings.description,
};

export default function Page() {
  return <ResourcePage {...batterySavings} />;
}
