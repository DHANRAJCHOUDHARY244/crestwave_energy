import ResourcePage from "@/components/ResourcePage";
import { energySavings } from "@/data/solar-content";

export const metadata = {
  title: `Savings — Aussieenergreen`,
  description: energySavings.description,
};

export default function Page() {
  return <ResourcePage {...energySavings} />;
}
