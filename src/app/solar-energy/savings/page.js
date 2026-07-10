import ResourcePage from "@/components/ResourcePage";
import { energySavings } from "@/data/solar-content";

export const metadata = {
  title: `Savings — CrestWave Energy`,
  description: energySavings.description,
};

export default function Page() {
  return <ResourcePage {...energySavings} />;
}
