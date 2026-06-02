import ResourcePage from "@/components/ResourcePage";
import { certifiedInstallers } from "@/data/solar-content";

export const metadata = {
  title: `$certifiedInstallers.tag — Aussieenergreen`,
  description: certifiedInstallers.description,
};

export default function Page() {
  return <ResourcePage {...certifiedInstallers} />;
}
