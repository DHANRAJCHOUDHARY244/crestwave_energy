import ResourcePage from "@/components/ResourcePage";
import { microInverters } from "@/data/solar-content";

export const metadata = {
  title: `$microInverters.tag — Aussieenergreen`,
  description: microInverters.description,
};

export default function Page() {
  return <ResourcePage {...microInverters} />;
}
