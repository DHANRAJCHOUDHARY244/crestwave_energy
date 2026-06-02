import ResourcePage from "@/components/ResourcePage";
import { stringInverters } from "@/data/solar-content";

export const metadata = {
  title: `$stringInverters.tag — Aussieenergreen`,
  description: stringInverters.description,
};

export default function Page() {
  return <ResourcePage {...stringInverters} />;
}
